// Each group identifies peers, their common basis and any disjoint two-part split.
const measureNames={sum:'이용금액',count:'이용건수',average:'건당 금액',issued:'발급 장수',mix:'비중',half:'상반기',dorm:'휴면 장수',dormRate:'휴면 비중',dormTotal:'전업 8개사 합계'};
const topicNames=['월별 신용카드','연간 실적','휴면카드','분기별 신용카드','전자지급서비스'];
const orgNames={'00':'전체','10':'은행계','20':'비은행계'};
const datasetLabels={A:'ECOS 신용카드 연간',M:'ECOS 신용카드 월별 상세',Q:'ECOS 신용카드 분기별',B:'ECOS 지급수단별 연간',P:'ECOS 전자지급서비스'};
let sections=[],indicatorGroups=[];
function register(i,type,name,entries,peers=[],split=false,org=''){
 const rows=entries.filter(([id])=>db[id]);
 if(!rows.length)return;
 const ids=rows.map(([id])=>id);
 const groups=sections[i][type]||(sections[i][type]=[]);
 groups.push({name,rows,peers:peers.map(g=>g.filter(id=>ids.includes(id))).filter(x=>x.length>1),split,org});
}
function ecoSeries(id,name,f,unit,data,code,item,group,note){
 if(!Object.keys(data).length)return;
 const src='한국은행 ECOS '+code+' · '+item;
 db[id]={name,f,unit,data,code,item,group,note,src,url:EURL};
}
function derived(id,name,unit,a,b,factor,summary){
 const x=db[a],y=db[b];if(!x||!y||x.f!==y.f||x.code!==y.code)return;
 const data={};
 for(const [t,v] of Object.entries(x.data))if(y.data[t]>0)data[t]=round(factor*v/y.data[t]);
 if(!Object.keys(data).length)return;
 db[id]={...x,name,unit,data,note:summary};
 if(x.code){
   db[id].item=x.item+' ÷ '+y.item;
   db[id].src='한국은행 ECOS '+x.code+' · '+db[id].item;
 }
}
function credit(i,f,org){
 const source=central.payments?.[f];if(!source)return;
 const root=f+'_'+org+'_',names=['전체','개인','법인','개인 일반구매','개인 할부구매','개인 현금서비스'];
 const stems=['00000','01000','02000','01010','01020','01030'];
 const key=(measure,j)=>root+measure+j;
 const amount=['sum','count','issued'];
 for(const [num,measure,scale,unit] of [['1','count',1e5,'억 건'],['2','sum',1e6,'조 원'],['3','issued',10,'만 장']]){
   stems.forEach((stem,j)=>{
     const code=num+stem,vals=source[code+'_'+org];if(!vals)return;
     const converted=Object.fromEntries(Object.entries(vals).map(([t,v])=>[t,v/scale]));
     const desc=measure==='issued'?'기말 발급 잔량':j<2?'현금서비스 포함':'신용카드 '+names[j];
     ecoSeries(key(measure,j),'신용카드 '+names[j]+' '+measureNames[measure],f,unit,converted,'601Y003',code+'/'+org,f,orgNames[org]+' · '+desc);
   });
 }
 names.forEach((name,j)=>derived(key('average',j),'신용카드 '+name+' 건당 금액','원',key('sum',j),key('count',j),1e4,orgNames[org]+' · '+name+' 이용금액 ÷ 이용건수'));
 for(const m of ['sum','count','average','issued']){
   const entries=names.map((name,j)=>[key(m,j),name]);
   register(i,m,'신용카드 · 개인 / 법인',entries.slice(0,3),[[key(m,1),key(m,2)]],m!=='average',org);
   if(m!=='issued')register(i,m,'개인 · 이용 유형',[entries[1],...entries.slice(3)],[[3,4,5].map(j=>key(m,j))],false,org);
 }
 for(const m of amount){
   const mix=j=>key(m+'share',j);
   for(const j of (m==='issued'?[1,2]:[1,2,3,4,5])){
     const parent=j<3?0:1;
     derived(mix(j),'신용카드 '+names[j]+' '+measureNames[m]+' 비중','%',key(m,j),key(m,parent),100,orgNames[org]+' · '+names[j]+' ÷ '+names[parent]+' '+measureNames[m]);
   }
   register(i,'mix',measureNames[m]+' · 개인 / 법인',[1,2].map(j=>[mix(j),names[j]+' 비중']),[[mix(1),mix(2)]],false,org);
   if(m!=='issued')register(i,'mix','개인 '+measureNames[m]+' · 이용 유형',[3,4,5].map(j=>[mix(j),names[j].slice(3)+' 비중']),[[3,4,5].map(j=>mix(j))],false,org);
 }
}
function bankGroup(i,f){
 for(const m of ['sum','count','average','issued']){
   const entries=['00','10','20'].map(o=>[f+'_'+o+'_'+m+'0',orgNames[o]]);
   register(i,m,'신용카드 · 은행계 / 비은행계',entries,[entries.slice(1).map(e=>e[0])],m!=='average');
   if(m==='average')continue;
   for(const [id,label] of entries.slice(1))derived(id+'rate',label+' 신용카드 '+measureNames[m]+' 비중','%',id,entries[0][0],100,label+' ÷ 전체 '+measureNames[m]);
   const rates=entries.slice(1).map(([id,label])=>[id+'rate',label+' 비중']);
   register(i,'mix',measureNames[m]+' · 은행계 / 비은행계',rates,[rates.map(r=>r[0])]);
 }
}
function association(){
 const add=(type,label,items,a,b)=>register(1,type,label,items,[[a,b]],true);
 add('sum','협회 · 신용 / 체크 결제',[['pay','신용·체크 합계'],['pc','신용 결제'],['pd','체크 결제']],'pc','pd');
 add('sum','협회 · 신용 결제 방식',[['pc','신용 결제 합계'],['lump','일반 결제'],['inst','할부 결제']],'lump','inst');
 add('sum','협회 · 신용 이용 내역',[['allc','신용 이용 합계'],['pc','일반·할부'],['cash','현금서비스']],'pc','cash');
 add('issued','협회 · 신용 / 체크',[['issue','신용·체크 합계'],['ic','신용 발급'],['id','체크 발급']],'ic','id');
 for(const [name,left,right,total,lid,rid,ln,rn] of [
 ['결제금액','pc','pd','pay','creditShare','share','신용','체크'],
 ['발급 장수','ic','id','issue','creditCards','debitCards','신용','체크'],
 ['신용 결제','lump','inst','pc','lumpRate','instRate','일반','할부'],
 ['신용 이용','pc','cash','allc','paymentRate','cashRate','일반·할부','현금서비스']
 ]){
  for(const [id,num,label] of [[lid,left,ln],[rid,right,rn]])derived(id,label+' 비중 · '+name,'%',num,total,100,db[num].name+' ÷ '+db[total].name);
  register(1,'mix','협회 · '+name+' 구성',[[lid,ln+' 비중'],[rid,rn+' 비중']],[[lid,rid]]);
 }
 register(1,'half','금감원 · 상반기 참고 자료',[['half','1~6월 신용·체크 이용액']]);
}
function paymentGroups(key){
 const bis=key==='B',topic=bis?1:4,rows=central.payments?.[key]||{};
 const labels={E0000:'카드 전체',E1000:'신용카드',E1100:'물품·용역 구매',E1300:'현금서비스',E2000:'직불카드',E3000:'체크카드',E4000:'선불카드',E5000:'현금IC카드',
  '633Y002':'전자지급결제대행(PG)','633Y003':'결제대금예치','633Y004':'선불전자지급수단','633Y005':'전자고지결제','633Y006':'직불전자지급수단',
  '1100':'신용카드','1200':'계좌이체','1300':'가상계좌','1400':'기타'};
 const scales={'천건':1e5,'건':1e8,'십억원':1e3,'억원':1e4,'백만원':1e6};
 const idx=(method,m)=>key+'_'+method+'_'+m;
 for(const [id,r] of Object.entries(rows)){
   const code=id.split('_')[0],method=bis?r.codes[0]:(r.codes[1]&&r.codes[1]!=='1500'?r.codes[1]:code);
   const m=['천건','건'].includes(r.unit)?'count':'sum';
   if(!labels[method]||!scales[r.unit])continue;
   const data=Object.fromEntries(Object.entries(r.data).map(([t,n])=>[t,n/scales[r.unit]]));
   const category=bis?'지급수단별 통계':labels[code];
   const name=(bis?(['E1100','E1300'].includes(method)?'신용카드 ':''):method.length===4?'PG ':'')+labels[method];
   ecoSeries(idx(method,m),name+' '+measureNames[m],bis?'A':'Q',m==='count'?'억 건':'조 원',data,code,r.codes.join('/'),key,category+' · 원단위 '+r.unit);
 }
 for(const method of keys(labels)){
   const amount=idx(method,'sum'),n=idx(method,'count'),avg=idx(method,'average');
   if(!db[n]||!db[amount])continue;
   derived(avg,db[n].name.replace('이용건수','건당 금액'),'원',amount,n,1e4,'이용금액 ÷ 이용건수 · 원자료 반올림으로 금액이 0인 기간은 제외');
   if(db[avg]){
     for(const t of codes(db[avg]))if(db[amount].data[t]===0)delete db[avg].data[t];
     if(empty(db[avg].data))delete db[avg];
   }
 }
 const group=(name,methods,total,split=false)=>{
   for(const m of ['sum','count','average']){
     const pairs=methods.map(x=>idx(x,m)),all=total?[total,...methods]:methods;
     register(topic,m,name,all.map(t=>[idx(t,m),labels[t]]),[pairs],split&&m!=='average');
     if(!total||m==='average')continue;
     const rates=[];
     for(const t of methods){
       const id=idx(t,m)+'rate';
       derived(id,labels[t]+' '+measureNames[m]+' 비중','%',idx(t,m),idx(total,m),100,labels[t]+' ÷ '+labels[total]+' '+measureNames[m]);
       rates.push([id,labels[t]]);
     }
     register(topic,'mix',name+' · '+measureNames[m],rates,[rates.map(r=>r[0])]);
   }
 };
 if(bis){
   group('카드 종류별',['E1000','E3000','E4000','E2000','E5000'],'E0000');
   group('신용카드 · 구매 / 현금서비스',['E1100','E1300'],'E1000',true);
 }else{
   group('서비스별',['633Y002','633Y003','633Y004','633Y005','633Y006']);
   group('PG 결제수단별',['1100','1200','1300','1400'],'633Y002');
 }
}
function catalog(){
 sections=topicNames.map(()=>({}));
 for(const [i,f] of [[0,'M'],[1,'A'],[3,'Q']]){
   for(const org of ['00','10','20'])credit(i,f,org);
   bankGroup(i,f);
 }
 paymentGroups('B');paymentGroups('P');association();
 for(const [type,suffix] of [['dorm','수'],['dormRate','비중']]){
   const pairs=[['d_국민'+suffix,'KB국민카드'],['d_하나'+suffix,'하나카드']];
   register(2,type,'카드사 공시',pairs,[pairs.map(row=>row[0])]);
 }
 register(2,'dormTotal','전업 8개사',[['dorm','전업 8개사 합계']]);
 const main=[[moneyCode,'이용금액'],[countCode,'이용건수'],['meanPay','건당 이용금액'],[issuedCode,'발급 장수']];
 register(0,'overview','주요 지표',db.M_00_sum0?['sum','count','average','issued'].map(m=>['M_00_'+m+'0',measureNames[m]]):main);
 register(3,'overview','주요 지표',['sum','count','average','issued'].map(m=>['Q_00_'+m+'0',measureNames[m]]));
 for(const [id,s] of Object.entries(db)){
   if(/^([AMQ])_(10|20)_/.test(id)&&!s.name.includes('은행계'))s.name=orgNames[id.slice(2,4)]+' '+s.name;
   if(s.group==='B')s.name='지급수단별 · '+s.name;
   if(s.group==='P'&&s.item.includes('1')&&!s.name.includes('PG'))s.name='PG '+s.name;
 }
 indicatorGroups=sections.map((section,i)=>[topicNames[i],Array.from(new Map(Object.values(section).flat().flatMap(group=>group.rows)))]);
}
function validPair(a,b,scope=currentGroup()){
 return !!scope&&a!==b&&scope.peers.some(set=>set.includes(a)&&set.includes(b))&&
  db[a].f===db[b].f&&db[a].unit===db[b].unit&&codes(db[a]).some(t=>Number.isFinite(db[b].data[t]));
}
function availableModes(){
 const s=db[ids[0]],pct=s.unit==='%',compare=ids.length===2&&validPair(...ids);
 const result=['raw'];
 if(!pct)result.push('yoy');
 if(s.f!=='A'&&!pct)result.push('prev');
 if(s.f!=='A'&&pct)result.push('yoyPoints');
 result.push('delta');
 if(compare){
   result.push('diff');
   if(!pct)result.push('ratio');
   if(currentGroup().split&&!pct&&currentGroup().rows.length===3)result.push('share');
 }
 return result;
}
