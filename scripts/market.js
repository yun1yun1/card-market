// Every computed metric uses matching periods and compatible units.
const moneyCode='e601Y003_M_200000~00',countCode='e601Y003_M_100000~00',issuedCode='e601Y003_M_300000~00';
function derive(id,name,unit,numer,denom,factor,note){
 const a=db[numer],b=db[denom];
 if(!a||!b||a.f!==b.f)return;
 const data={};
 for(const t of codes(a)){
   if(Number.isFinite(b.data[t])&&b.data[t]>0)data[t]=round(a.data[t]*factor/b.data[t]);
 }
 if(!empty(data))db[id]={name,unit,data,f:a.f,src:a.src,url:a.url,note};
}
function enrich(){
 derive('meanPay','건당 이용금액','원',moneyCode,countCode,10000,'신용카드 전체 이용금액 ÷ 전체 이용건수');
 derive('debitCards','체크카드 발급 비중','%','id','issue',100,'연말 체크카드 ÷ 신용·체크 발급 장수');
 derive('instRate','신용 결제 중 할부 비중','%','inst','pc',100,'할부 ÷ 신용카드 결제금액');
 derive('cashRate','신용 이용액 중 현금서비스 비중','%','cash','allc',100,'현금서비스 ÷ 신용카드 전체 이용금액');
}
const indicatorGroups=[
 ['월별',[[moneyCode,'이용금액'],[countCode,'이용건수'],['meanPay','건당 이용금액'],[issuedCode,'발급 장수']]],
 ['연간',[['pay','결제금액'],['issue','발급 장수'],['ic','신용 발급'],['id','체크 발급'],['debitCards','체크 발급 비중'],['pc','신용 결제'],['pd','체크 결제'],['share','체크 결제 비중'],['lump','신용 일반'],['inst','신용 할부'],['instRate','신용 할부 비중'],['allc','신용 이용금액'],['cash','현금서비스'],['cashRate','현금서비스 비중'],['half','상반기 이용액']]],
 ['휴면',[['dorm','전업 8개사'],['d_국민수','KB국민 장수'],['d_국민비중','KB국민 비중'],['d_하나수','하나 장수'],['d_하나비중','하나 비중']]]
];
let topic=0;
function openMetric(id){
 if(!db[id])return;
 cur={ids:[id],mode:'raw',years:db[id].f==='M'?1:db[id].f==='Q'?3:5};
 render();
 if(window.innerWidth<910||$('analysis').getBoundingClientRect().top<0)$('analysis').scrollIntoView({block:'start'});
}
function openTopic(i){
 const item=indicatorGroups[i][1].find(([id])=>db[id]);
 if(item)openMetric(item[0]);
}
function mini(s){
 const ts=codes(s).slice(-12),vals=ts.map(t=>s.data[t]);
 if(ts.length<2)return '';
 const low=Math.min(...vals),span=Math.max(...vals)-low||1,first=serial(ts[0]),n=serial(last(ts))-first;
 const pts=ts.map((t,i)=>[3+94*(serial(t)-first)/n,35-29*(vals[i]-low)/span]);
 const path=pts.map(([x,y],i)=>(i&&step(ts[i-1],1)===ts[i]?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ');
 return '<svg class="spark" viewBox="0 0 100 42" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="97" cy="'+last(pts)[1]+'" r="2.8" fill="currentColor"/></svg>'
}
function shortValue(s,t){
 return fmt(s.data[t],s.unit==='원'?0:s.unit==='조 원'?3:2)+' <small>'+esc(s.unit)+'</small>';
}
function indicatorList(){
 const chosen=indicatorGroups.findIndex(([,items])=>items.some(([id])=>id===cur.ids[0]));
 if(chosen>=0)topic=chosen;
 const items=indicatorGroups[topic][1].filter(([id])=>db[id]);
 html('topics',indicatorGroups.map(([name,group],i)=>'<button aria-pressed="'+(i===topic)+'" onclick="openTopic('+i+')" '+(group.some(([id])=>db[id])?'':'disabled')+'>'+name+'</button>').join(''));

 txt('scope',['신용카드 · 한국은행','신용·체크카드 · 연간 실적','휴면 신용카드 · 분기 공시'][topic]);
 html('metrics',items.map(([id,name])=>{
   const s=db[id],date=latest(s);
   return '<button class="pickMetric" aria-pressed="'+cur.ids.includes(id)+'" onclick="openMetric(\''+id+'\')"><span>'+name+'<small>'+label(date)+'</small></span><b>'+shortValue(s,date)+'</b></button>'
 }).join(''));
 const compare=topic===1?[['ic','id','발급 장수 비교'],['pc','pd','결제금액 비교']]:topic===2?[['d_국민수','d_하나수','장수 비교'],['d_국민비중','d_하나비중','비중 비교']]:[];
 html('metricTools',compare.map(([a,b,l])=>'<button onclick="choose([\''+a+'\',\''+b+'\'])">'+l+'</button>').join('')||'<button onclick="findBox()">전체 지표 검색 · '+keys(db).length+'개</button>');
 const curRow=$('metrics').querySelector('[aria-pressed="true"]');
 $('metrics').scrollTop=curRow&&curRow.offsetTop+curRow.offsetHeight>$('metrics').clientHeight?curRow.offsetTop-45:0;
}
function breakdown(){
 const year=latest(db.pay),ids=['lump','inst','pd'],names=['신용 일반','신용 할부','체크'],colors=['#087b70','#6e87b6','#d3984d'];
 const vals=ids.map(id=>db[id].data[year]),total=vals.reduce((a,b)=>a+b,0);
 txt('compositionYear',label(year));
 if(vals.every(Number.isFinite)&&total>0&&Math.abs(total-db.pay.data[year])<0.0001){
   html('mix','<div class="mixBar">'+vals.map((v,i)=>'<span style="width:'+v/total*100+'%;background:'+colors[i]+'"></span>').join('')+'</div>'+
     vals.map((v,i)=>'<button class="mixRow" onclick="openMetric(\''+ids[i]+'\')"><span><i style="background:'+colors[i]+'"></i>'+names[i]+'</span><b>'+fmt(v,3)+' 조 원</b><em>'+fmt(v/total*100,1)+'%</em></button>').join(''));
 }else txt('mix','세부 항목의 기준 연도와 합계를 확인하세요.');
 const banks=[['국민','KB국민'],['하나','하나']];
 const dates=codes(db.d_국민수).filter(t=>banks.every(([name])=>['수','비중'].every(k=>Number.isFinite(db['d_'+name+k].data[t]))));
 const t=last(dates);
 txt('bankDate',t?label(t):'');
 if(!t){txt('bankRows','같은 분기 자료가 없습니다.');return}
 html('bankRows','<div class="bankRow small"><span>카드사</span><span>휴면 장수</span><span>비중</span><span>전분기비</span></div>'+banks.map(([bank,name])=>{
   const n=db['d_'+bank+'수'],p=db['d_'+bank+'비중'],prev=p.data[step(t,-1)];
   return '<button class="bankRow" onclick="openMetric(\'d_'+bank+'비중\')"><span>'+name+'</span><b>'+fmt(n.data[t],2)+' 만 장</b><b>'+fmt(p.data[t],2)+'%</b><span>'+(prev==null?'—':signed(round(p.data[t]-prev),2)+'%p')+'</span></button>'
 }).join('')+'<button class="bankLink" onclick="cur.years=3;choose([\'d_국민비중\',\'d_하나비중\']);$(\'analysis\').scrollIntoView()">분기별 비중 비교 →</button>');
}
function marketPanels(){
 indicatorList();breakdown();
 Array.from($('tiles').children).forEach((el,i)=>{
   el.insertAdjacentHTML('beforeend',mini(db[pins[i]]||db[bases[i]]));
 });
 const s=active[0];
 txt('origin',s.f==='M'&&s.src.includes('한국은행')?'한국은행 ECOS':s.src.split(' · ')[0]);
}
function marketBook(){
 const result={},metadata=[['지표','단위','주기','산출 기준','출처','원문']];
 for(const [title,items] of indicatorGroups){
   const list=items.filter(([id])=>db[id]).map(([id])=>db[id]);
   if(!list.length)continue;
   const dates=[...new Set(list.flatMap(s=>codes(s)))].sort();
   result[title]=[['기준 기간',...list.map(s=>s.name+' ('+s.unit+')')],...dates.map(t=>[t,...list.map(s=>s.data[t]??null)])];
   for(const s of list)metadata.push([s.name,s.unit,cycles[s.f],s.note,s.src,s.url||'']);
 }
 result['출처']=[...metadata,...dormRefs.map(([name,url])=>['휴면카드','','분기','공시 인용',name,url])];
 return book(result);
}
function downloadMarket(){
 download(marketBook(),'카드시장_주요지표_'+central.at.slice(0,10)+'.xlsx');
}
