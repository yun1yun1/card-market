let db={};
const AURL='https://www.crefia.or.kr/portal/infocenter/statistics/creditcardResultUpdateView.xx',DURL='https://gongsi.crefia.or.kr/portal/creditcard/creditcardDisclosureDetail10',EURL='https://ecos.bok.or.kr/api/';
const $=id=>document.getElementById(id),esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]), html=(k,v)=>$(k).innerHTML=v,txt=(k,v)=>$(k).textContent=v,show=(k,v=true)=>$(k).hidden=!v;
const fmt=(v,d=3)=>Number.isFinite(v)?v.toLocaleString('ko-KR',{maximumFractionDigits:v!==0&&Math.abs(v)<10**(-d)?Math.min(9,1-Math.floor(Math.log10(Math.abs(v)))):d}):'—',signed=(v,d=1)=>(v>0?'+':'')+fmt(v,d),last=a=>a[a.length-1],keys=Object.keys,empty=o=>!keys(o).length,round=v=>Math.round(v*1e8)/1e8;
const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>',opts=(arr,val)=>arr.map(([a,b])=>'<option value="'+esc(a)+'" '+(a==val?'selected':'')+'>'+esc(b)+'</option>').join(''),cycles={A:'연간',Q:'분기',M:'월별'},per={A:1,Q:4,M:12},modeNames={raw:'원값',yoy:'전년 동기비',prev:'전기비',delta:'전기 차이',diff:'두 값의 차이',ratio:'비율 A/B',share:'A의 전체 비중'};
let timer;function toast(t){txt('toast',t);show('toast');clearTimeout(timer);timer=setTimeout(()=>show('toast',false),3800)}
const dormRefs=[['동아일보 · 2026년 3분기','https://dbr.donga.com/kfocus/view/article_no/4086'],['대한경제 · 2025년 3분기','https://www.dnews.co.kr/uhtml/view.jsp?idxno=202602111027307160579&section=S1N2'],['녹색경제신문 · 2023·24년 말','https://greened.kr/news/articleView.html?idxno=322914'],['대한경제 · 2024년 1·3분기','https://www.dnews.co.kr/uhtml/view.jsp?idxno=202504161510489620682'],['CEO스코어데일리 · 2024년 2분기','https://ceoscoredaily.com/page/view/2024080113502869533'],['대한경제 · 2025년 1·4분기','https://www.dnews.co.kr/m_home/view.jsp?idxno=202604161500426080567'],['더팩트 · 2025·26년 2분기','https://m.tf.co.kr/amp/ogmeta/2357604.htm']];
const blocks=[['issue','신용·체크 발급 장수','신용·체크 합계','만 장',r=>(r[1]+r[2])/10],['ic','신용카드 발급 장수','연말 잔량','만 장',r=>r[1]/10],['id','체크카드 발급 장수','연말 잔량','만 장',r=>r[2]/10],['pay','신용·체크 결제금액','신용 일반·할부 + 체크','조 원',r=>(r[4]+r[5]+r[7])/1000],['pc','신용카드 결제금액','일반 + 할부','조 원',r=>(r[4]+r[5])/1000],['pd','체크카드 결제금액','연간 이용액','조 원',r=>r[7]/1000],['lump','신용카드 일반 결제','일반','조 원',r=>r[4]/1000],['inst','신용카드 할부 결제','할부','조 원',r=>r[5]/1000],['cash','현금서비스','결제액 합산 제외','조 원',r=>r[6]/1000],['allc','신용카드 이용금액','현금서비스 포함','조 원',r=>r[3]/1000],['share','체크카드 결제 비중','체크 ÷ 전체 결제액','%',r=>100*r[7]/(r[4]+r[5]+r[7])]];
function rebuild(){
 db={};for(let [id,name,note,u,fn] of blocks){let data={};for(let r of central.annual)data[r[0]]=round(fn(r));db[id]={name,note,unit:u,f:'A',data,src:'여신금융협회 연도별 신용카드 이용실적 · 카드사 및 겸영은행',url:AURL}}
 db.dorm={name:'전업 8개사 휴면 신용카드',note:'전업 8개사 · 일부 분기 미수록',unit:'만 장',f:'Q',data:{...central.quarters.dorm},src:'전업 8개사(BC 포함) · 분기별 자료 출처 참조',url:DURL};

 for(let [bank,name,url] of [
 ['국민','KB국민카드','https://card.kbcard.com/SVC/DVIEW/HSHMCXCRSZZC0010'],
 ['하나','하나카드','https://www.hanacard.co.kr/OKP00102500N.web?mID=OKP00102500N&schID=kcd']]){
  for(let [type,u] of [['수','만 장'],['비중','%']]){
    let id='d_'+bank+type;
    db[id]={name:name+' 휴면 '+(type==='수'?'장수':type),unit:u,f:'Q',data:{...central.quarters[id]},src:name+' 휴면 신용카드 공시',url,note:'개별 카드사 공시'};
  }
 }
 db.half={name:'상반기 신용·체크카드 이용액',f:'A',unit:'조 원',data:{2025:595.7,2026:635.3},src:'아시아경제 · 금융감독원 상반기 실적 인용',url:'https://view.asiae.co.kr/article/2026082616292002689',note:'매년 1~6월 · 2026년 잠정'};
 Object.assign(db,central.extra);enrich();catalog()
}
const codes=s=>keys(s.data).sort(),latest=s=>last(codes(s)),freq=t=>t.includes('Q')?'Q':t.length===7?'M':'A';
function serial(t){let f=freq(t);return +t.slice(0,4)*per[f]+(f==='A'?0:+t.slice(5)-1)}
function from(n,f){let p=per[f],y=Math.floor(n/p);return String(y)+(f==='A'?'':f==='Q'?'Q'+(n%4+1):'-'+String(n%12+1).padStart(2,'0'))}
function step(t,n){return from(serial(t)+n,freq(t))}
function label(t){return t.includes('Q')?t.replace('Q','년 ')+'분기':t.length===4?t+'년':t.replace('-','.')}
function when(s,t){let f=s.f;return f==='Q'?t.replace('Q','.')+'Q':label(t)}
function rate(v,b){return Number.isFinite(v)&&Number.isFinite(b)&&b!==0?round((v/b-1)*100):null}
function compute(a,t,m){
 const x=a[0].data[t],y=a[1]&&a[1].data[t];
 if(m==='share'){
   const total=db[currentGroup().rows[0][0]].data[t];
   return [!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(total)||total<=0?null:round(x*100/total)];
 }
 if(['diff','ratio'].includes(m))return [!Number.isFinite(x)||!Number.isFinite(y)?null:m==='diff'?round(x-y):y===0?null:round(100*x/y)];
 return a.map(s=>{let v=s.data[t],b=s.data[step(t,m==='yoy'||m==='yoyPoints'?-per[s.f]:-1)];return m==='raw'?(v==null?null:v):m==='delta'||m==='yoyPoints'?(v==null||b==null?null:round(v-b)):rate(v,b)})
}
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
const refsByQuarter={'2023Q4':2,'2024Q1':3,'2024Q2':4,'2024Q3':3,'2024Q4':2,'2025Q1':5,'2025Q2':6,'2025Q3':1,'2025Q4':5,'2026Q2':6,'2026Q3':0};
function dormBasis(t){
 if(!Number.isFinite(db.dorm.data[t]))return '미수록';
 if(central.dormOfficial?.includes(t))return '협회 공시 직접 합산';
 if(t==='2025Q2')return '보도 수치로 역산';
 if(t==='2024Q3')return '보도별 차이 · 대한경제 1,535만 장, 동아일보 1,536만 장';
 return refsByQuarter[t]!=null?'언론 보도 인용':'출처 확인 필요';
}
function dormDetails(){
 const dates=codes(db.dorm),n=dates.filter(t=>central.dormOfficial?.includes(t)).length;
 const details=[];
 if(n<dates.length)details.push(n?'협회 공시와 보도 인용이 섞인 참고 자료입니다.':'여신금융협회 자료를 인용한 보도입니다. 협회 원표와 대조하지 못했습니다.');
 else details.push('여신금융협회 공시에서 전업 8개사의 휴면 장수를 합산했습니다.');
 if(dormBasis('2024Q3').startsWith('보도별'))details.push('2024년 3분기는 보도별로 1만 장 차이가 있습니다.');
 if(dormBasis('2025Q2').includes('역산'))details.push('2025년 2분기는 전년 대비 증가분으로 역산했습니다.');
 if(!Number.isFinite(db.dorm.data['2026Q1']))details.push('2026년 1분기는 미수록입니다.');
 return details;
}
function dormSummary(){
 return dormDetails().join(' ');
}
function references(id,t){
 const s=db[id];
 if(!Number.isFinite(s.data[t]))return [];
 if(id==='dorm'){
   if(central.dormOfficial?.includes(t))return [['여신금융협회 8개사 직접 합산',DURL]];
   const ref=dormRefs[refsByQuarter[t]];
   if(!ref)return [];
   const list=[[ref[0]+(t==='2025Q2'?' (역산)':''),ref[1]]];
   if(t==='2024Q3')list.push(['동아일보 · 비교 보도',dormRefs[0][1]]);
   return list;
 }
 if(id==='meanPay')return [moneyCode,countCode].flatMap(k=>references(k,t));
 return [[s.src,s.url]];
}
function sourceNote(id){
 const s=db[id];
 if(s.code){
   const group=s.group==='P'?'전자지급서비스':s.group==='B'?'지급수단별 통계':'신용카드';
   return ['한국은행 ECOS · '+group,EURL,'통계표 '+s.code+' · 항목 '+s.item+' · '+s.note,central.status[datasetLabels[s.group]]!=='확인'];
 }
 if(s.f==='M'){
   const rows=id==='meanPay'?[db[moneyCode],db[countCode]]:[s];
   const code=rows.map(o=>o.src.split(' · ').pop()).join(', ');
   const kept=rows.some(o=>central.status['ECOS '+o.name]!=='확인');
   return ['한국은행 ECOS · 신용카드',EURL,'통계표 601Y003 · 항목 '+code+' · '+(id==='meanPay'?s.note:s.note.split(' · ').slice(1).join(' · ')),kept];
 }
 if(id==='dorm'){
   const dates=codes(s),n=dates.filter(t=>central.dormOfficial?.includes(t)).length;
   const title=n===dates.length?'여신금융협회 공시 · 8개사 합산':n?'협회 공시 및 보도 인용 · 참고용':'언론 보도 인용 · 참고용';
   return [title,n?DURL:references('dorm',last(dates))[0]?.[1]||DURL,'BC 포함 전업 8개사 · 분기별 수치와 근거는 아래 표 참조',central.status['휴면 8개사']!=='확인'];
 }
 if(s.f==='Q'){
   const name=id.includes('국민')?'KB국민카드':'하나카드';
   return [name+' · 휴면 신용카드 수 및 비중',s.url,'분기 말 기준 · '+(s.unit==='%'?'전체 신용카드 중 휴면 비중':name==='하나카드'?'장 → 만 장':'천 장 → 만 장'),central.status[name]!=='확인'];
 }
 if(id==='half')return [s.src,s.url,s.note+' · 고정 참고 자료',false];
 return ['여신금융협회 · 연도별 신용카드 이용실적',AURL,'카드사 및 겸영은행 · '+s.note,central.status['연간 실적']!=='확인'];
}
const modesInfo={yoyPoints:'현재 비중 − 전년 같은 기간 비중',raw:'발표값 또는 산출값',yoy:'(현재 값 ÷ 전년 같은 기간 값 − 1) × 100',prev:'(현재 값 ÷ 바로 전 기간 값 − 1) × 100',delta:'현재 값 − 바로 전 기간 값',diff:'A − B',ratio:'A ÷ B × 100',share:'A ÷ 같은 기간 공표 합계 × 100'};
const modeLabels={yoyPoints:'전년 동기 차이',raw:'원값',yoy:'전년 동기비',prev:'전기비',delta:'전기 차이',diff:'차이 A−B',ratio:'비율 A/B',share:'A의 전체 비중'};
let topic=0,kind='overview',groupName='주요 지표',org='00';
let ids=[moneyCode],comparing=false,mode='raw',years=1,begin='',end='',active=[],unit='',chartRows=[],title='';
const groupList=()=>sections[topic][kind]?.filter(g=>!g.org||g.org===org)||[];
const currentGroup=()=>groupList().find(g=>g.name===groupName)||groupList()[0];
const items=()=>currentGroup()?.rows||[];
const kinds=()=>['overview','sum','count','average','issued','mix','half','dorm','dormRate','dormTotal'].filter(k=>sections[topic][k]?.length);
let creditTopic=0;
function resetGroup(wanted){
 groupName=wanted;
 const g=currentGroup();
 if(!g)return;
 groupName=g.name;mode='raw';comparing=false;begin=end='';
 const match=topic===1&&(/^(카드 종류별|협회 · 신용 \/ 체크|협회 · (발급 장수|결제금액) 구성)/.test(g.name))||topic===2;
 ids=match&&g.peers.length?g.peers[0].slice(0,2):[g.rows[0][0]];
 if(!years)years=-1;
 render();
}
function pickTopic(i){
 if(!Object.keys(sections[i]).length)return;
 if(i===0||i===3)creditTopic=i;
 topic=i;org='00';kind=kinds()[0];years=[1,5,3,3,3][i];
 resetGroup(i===1?'카드 종류별':'');
}
function changeFrequency(next){
 if(next===topic||![0,3].includes(next)||![0,3].includes(topic)||!sections[next][kind])return;
 topic=creditTopic=next;
 ids=ids.map(id=>id.replace(/^[MQ]_/,next===0?'M_':'Q_'));
 if(years===0)years=next===0?1:3;
 begin=end='';comparing=false;
 render();
}
function changeKind(k){
 if(kind===k)return;
 const wanted=currentGroup()?.name||'';
 kind=k;
 const choices=groupList();
 if(topic===1&&k==='half')return resetGroup('');
 if(topic===1&&k==='issued'&&!choices.some(g=>g.name===wanted))return resetGroup('협회 · 신용 / 체크');
 if(topic===1&&(wanted.startsWith('카드 종류별')||wanted==='협회 · 신용 / 체크'||wanted==='금감원 · 상반기 참고 자료')){
   return resetGroup(k==='mix'?'카드 종류별 · 이용금액':'카드 종류별');
 }
 resetGroup(choices.find(g=>g.name===wanted)?.name||(topic===1&&k==='mix'?'카드 종류별 · 이용금액':''));
}
function changeGroup(n){resetGroup(groupList()[n].name)}
function changeOrg(o){
 const old=ids.slice();
 org=o;
 const g=currentGroup();
 const changed=old.map(id=>id.replace(/^([AMQ])_\d\d_/,'$1_'+o+'_'));
 if(g&&changed.every(id=>g.rows.some(r=>r[0]===id))){ids=changed;comparing=false;render()}
 else resetGroup('');
}
function selectMetric(id){
 if(!items().some(row=>row[0]===id))return;
 if(comparing){
   if(!validPair(ids[0],id))return;
   ids=[ids[0],id];comparing=false;
 }else ids=[id];
 mode='raw';render();
}
function toggleCompare(){
 if(ids.length===2){ids=ids.slice(0,1);mode='raw'}
 else if(comparing)comparing=false;
 else{
   const peers=currentGroup().peers.find(x=>x.includes(ids[0]))||currentGroup().peers[0];
   if(!peers)return;
   if(!peers.includes(ids[0]))ids=[peers[0]];
   if(peers.length===2&&validPair(...peers))ids=[ids[0],peers.find(k=>k!==ids[0])];
   else comparing=true;
   mode='raw';
 }
 render();
}
function setMode(value){if(availableModes().includes(value)){mode=value;render()}}
function setPeriod(value){years=value;if(value===0){begin=chartRows[0].t;end=last(chartRows).t}render()}
function setBounds(which,v){if(which==='begin'){begin=v;if(begin>end)end=begin}else{end=v;if(end<begin)begin=end}render()}
function button(action,name,on,disable=false){
 return '<button onclick="'+action+'" aria-pressed="'+on+'" '+(disable?'disabled':'')+'>'+esc(name)+'</button>';
}
function choosePanel(){
 const credit=topic===0||topic===3,scope=currentGroup();
 const tabs=[[creditTopic,'신용카드'],[1,'연간 실적'],[4,'전자지급서비스'],[2,'휴면카드']];
 html('topics',tabs.map(([i,n])=>button('pickTopic('+i+')',n,i===topic,!indicatorGroups[i][1].length)).join(''));
 const caption=name=>'<span>'+esc(name)+'</span>';
 show('frequency',credit);
 html('frequency',credit?caption('조회 주기')+[[0,'월별'],[3,'분기별']].map(([i,n])=>button('changeFrequency('+i+')',n,i===topic,!sections[i][kind])).join('')+'<button class="shortcut" onclick="pickTopic(1)">신용·체크 연간 비교 ↗</button>':'');
 html('categories',caption('지표')+kinds().map(k=>button("changeKind('"+k+"')",k==='dormTotal'&&!central.dormOfficial?.includes(latest(db.dorm))?'8개사 합계 · 참고용':measureNames[k]||'주요 지표',k===kind)).join(''));
 const lanes=new Map();
 groupList().forEach((g,i)=>{
   const name=g.name.startsWith('협회 · ')?'여신금융협회':topic===1?'한국은행':'세부 분류';
   if(!lanes.has(name))lanes.set(name,[]);
   const label=g.name.replace(/^협회 · /,'').replace(/^신용카드 · /,'').replace('개인 · 이용 유형','개인 이용 유형').replace('신용 / 체크','신용·체크');
   lanes.get(name).push(button('changeGroup('+i+')',label,g===scope));
 });
 show('breakdown',groupList().length>1);
 html('breakdown',Array.from(lanes,([name,rows])=>'<div class="choices" role="group" aria-label="'+name+'">'+caption(name)+rows.join('')+'</div>').join(''));
 show('institution',!!scope.org);
 html('institution',scope.org?caption('금융기관')+['00','10','20'].map(k=>button("changeOrg('"+k+"')",orgNames[k],org===k)).join(''):'');
 show('basis',topic===2);
 $('basis').className=kind==='dormTotal'&&(dormDetails().length>1||codes(db.dorm).some(t=>!central.dormOfficial?.includes(t)))?'report':'';
 if(topic===2)txt('basis',kind==='dormTotal'?dormSummary(): '카드사 공식 공시 · 분기 말 기준 1년 이상 사용하지 않은 신용카드입니다.');
 const candidates=scope.peers.find(p=>p.includes(ids[0]))||scope.peers[0]||[];
 show('compare',candidates.length>=2);
 const names=candidates.map(id=>items().find(row=>row[0]===id)?.[1]);
 txt('compare',comparing?'선택 취소':ids.length===2?'비교 해제':candidates.length===2?names.join(' · ')+' 비교':'＋ 지표 비교');
 show('pickHelp',comparing);
 txt('pickHelp',db[ids[0]].name+'와 비교할 지표를 선택하세요. 합계는 제외됩니다.');
 const area=$('metrics');
 const cols=items().length===6?3:Math.min(5,items().length);
 area.dataset.topic=topic;area.style.setProperty('--cols',cols);
 html('metrics',items().map(([id,name])=>{
   const s=db[id],t=latest(s),v=s.data[t],p=s.data[step(t,-per[s.f])];
   const pct=s.unit==='%',change=pct&&p!=null?round(v-p):rate(v,p);
   const comparison=change==null?'비교 자료 없음':(s.f==='A'?'전년 대비 ':'전년 동기비 ')+'<b class="'+(change<0?'loss':'gain')+'">'+signed(change,pct?2:1)+(pct?'%p':'%')+'</b>';
   const rank=ids.indexOf(id),tag=rank===-1||ids.length===1?'':rank===0?'A · ':'B · ';
   return '<button aria-pressed="'+(rank>=0)+'" class="'+(topic===1&&items().length>4?'annual ':'')+(rank===1?'second':'')+'" onclick="selectMetric(\''+id+'\')" '+(comparing&&!validPair(ids[0],id)?'disabled':'')+'><span class="bar"><span class="metric">'+tag+esc(name)+'</span><small>'+label(t)+'</small></span><strong>'+fmt(v,s.unit==='원'?0:s.unit==='조 원'?3:2)+' <small>'+esc(s.unit)+'</small></strong>'+(!(topic===1&&items().length>4)?'<small>'+comparison+'</small>':'')+'</button>';
 }).join(''));
}
function createRows(){
 const f=active[0].f;
 const common=codes(active[0]).filter(t=>active.every(s=>Number.isFinite(s.data[t])));
 const first=common[0],final=last(common);
 const modes=availableModes();
 if(!modes.includes(mode))mode='raw';
 modeLabels.yoy=f==='A'?'전년비':'전년 동기비';
 modeLabels.delta=f==='A'?'전년 차이':f==='Q'?'전분기 차이':'전월 차이';
 modeLabels.prev=f==='Q'?'전분기비':'전월비';
 const options=[];
 for(let k=serial(first);k<=serial(final);k++){const t=from(k,f);options.push([t,label(t)])}
 if(years===0){
   if(!begin||begin<first||begin>final)begin=first;
   if(!end||end>final||end<begin)end=final;
 }else{
   begin=years<0?first:from(Math.max(serial(first),serial(final)-years*per[f]+1),f);
   end=final;
 }
 const combined=['diff','ratio','share'].includes(mode);
 unit=['yoy','prev','share','ratio'].includes(mode)?'%':['delta','diff','yoyPoints'].includes(mode)&&active[0].unit==='%'?'%p':active[0].unit;
 chartRows=options.filter(([t])=>t>=begin&&t<=end).map(([t])=>{
   const raw=active.map(s=>s.data[t]??null);
   let v=compute(active,t,mode);
   if(active.length===2&&(raw.includes(null)||v.includes(null)))v=v.map(()=>null);
   return {t,v,raw};
 });

 html('mode',modes.map(m=>button("setMode('"+m+"')",modeLabels[m],m===mode)).join(''));
 html('period',(f==='A'?[3,5,10,-1,0]:[1,3,5,-1,0]).map(n=>button('setPeriod('+n+')',n===-1?'전체':n===0?'직접 설정':n+'년',years===n)).join(''));
 show('range',years===0);
 if(!years)html('range','<select aria-label="시작 기간" onchange="setBounds(\'begin\',this.value)">'+opts(options,begin)+'</select> ~ <select aria-label="종료 기간" onchange="setBounds(\'end\',this.value)">'+opts(options,end)+'</select>');
 const cardTypes=topic===1&&currentGroup().name.startsWith('카드 종류별');
 const displayName=s=>cardTypes?s.name.replace(/^지급수단별 · /,''):s.name;
 title=active.map(displayName).join(' · ')+(ids.length===2?' 비교':' 추이');
 if(cardTypes&&ids.length===2){
   const metric=kind==='mix'?currentGroup().name.split(' · ')[1]+' 비중':measureNames[kind];
   title=ids.map(id=>items().find(row=>row[0]===id)[1]).join('·')+' '+metric+' 비교';
 }
 txt('title',title);
 txt('span',label(begin)+' – '+label(end)+'　·　'+cycles[f]+'　·　단위 '+unit+(ids.length===2?'　·　공통 기간 기준':''));
 const r=last(chartRows.filter(row=>row.v.every(Number.isFinite)));
 const mark=(i,name)=>'<span><i style="background:'+colors[i]+'"></i>'+esc(name)+'</span>';
 const format=(n)=>Number.isFinite(n)?fmt(n,unit==='원'?0:3)+' '+unit:'—';
 let line=r?'<small>'+label(r.t)+'</small>':'<small>이 기간에는 계산할 수 있는 값이 없습니다.</small>';
 if(r)line+=combined?mark(0,modeLabels[mode]+'　'+format(r.v[0])):active.map((s,i)=>mark(i,(ids.length===2?(i?'B · ':'A · '):'')+displayName(s)+'　'+format(r.v[i]))).join('');
 html('legends',line);
 $('png').disabled=!r;
}
function fillSources(){
 html('sources',ids.map((id,i)=>{
   const [name,url,note,stale]=sourceNote(id);
   const recent=id==='dorm'?' · '+link(DURL,'협회 공시 조회 ↗'):'';
   return '<p><b>'+(ids.length===2?(i?'B ':'A '):'')+'출처　</b>'+link(url,name+' ↗')+'　'+esc(note)+recent+(stale?'　<span style="color:#915515">수집 실패 · 기존 값 유지</span>':'')+'</p>'
 }).join('')+(mode==='raw'?'':'<p>계산　'+esc(modesInfo[mode])+(mode==='share'?' · 합계 출처 '+esc(db[currentGroup().rows[0][0]].src):'')+'</p>'));
 const head=['기준 기간',...active.map(s=>s.name+' ('+s.unit+')')];
 if(mode!=='raw')head.push(...chartRows[0].v.map((v,i)=>(chartRows[0].v.length===2?(i?'B ':'A '):'')+modeLabels[mode]+' ('+unit+')'));
 const values=chartRows.map(r=>[label(r.t),...r.raw,...(mode==='raw'?[]:r.v)]);
 if(ids[0]==='dorm'){
   head.push('자료 근거');
   chartRows.forEach((r,i)=>values[i].push(dormBasis(r.t)));
 }
 const rowRefs=chartRows.map(r=>[...new Map(ids.flatMap(id=>references(id,r.t)).map(([name,url])=>[url,name])).entries()]);
 html('table','<table><thead><tr>'+[...head,'원문'].map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+values.map((cells,i)=>'<tr>'+cells.map(x=>'<td>'+(typeof x==='string'?esc(x):fmt(x,5))+'</td>').join('')+'<td>'+(rowRefs[i].map(([url,name])=>link(url,name)).join(' · ')||'—')+'</td></tr>').reverse().join('')+'</tbody></table>');
 return [head,...values];
}
function showIssuers(){
 show('issuers',topic===2);
 if(topic!==2)return;
 const date=last(codes(db.d_국민수).filter(t=>['d_국민비중','d_하나수','d_하나비중'].every(id=>Number.isFinite(db[id].data[t]))));
 if(!date){show('issuers',false);return}
 html('issuers','<h2>카드사별 휴면 현황 <small>'+label(date)+'</small></h2><p>개별 공시를 수집 중인 두 회사입니다. 전업 8개사 합계에는 나머지 6개사도 포함됩니다.</p><div class="scroll"><table><thead><tr><th>카드사 · 원문</th><th>휴면 장수</th><th>비중</th><th>비중 전분기 차이</th></tr></thead><tbody>'+['국민','하나'].map(bank=>{
   const n=db['d_'+bank+'수'],s=db['d_'+bank+'비중'],p=s.data[step(date,-1)];
   return '<tr><td>'+link(s.url,bank==='국민'?'KB국민카드 ↗':'하나카드 ↗')+'</td><td>'+fmt(n.data[date],4)+' 만 장</td><td>'+fmt(s.data[date],2)+'%</td><td>'+(p==null?'—':signed(round(s.data[date]-p),2)+'%p')+'</td></tr>'
 }).join('')+'</tbody></table></div>');
}
function render(){
 if(!items().length||!ids.every(id=>items().some(([key])=>key===id))){
   if(!items().length){topic=sections.findIndex(s=>keys(s).length);kind=kinds()[0];org='00';groupName=''}
   ids=[items()[0][0]];mode='raw';comparing=false;
 }
 if(ids.length===2&&!validPair(...ids)){ids=ids.slice(0,1);mode='raw'}
 active=ids.map(id=>db[id]);
 choosePanel();createRows();fillSources();showIssuers();plot();status();
}
