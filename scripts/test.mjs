import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseIssuer,parseEight,annualOK,parseAnnual} from './parse.mjs';
import {collect,parseEcos,validateConfig,merge} from './collect.mjs';
const data=JSON.parse(readFileSync('data/latest.json'));
const config=JSON.parse(readFileSync('config/series.json'));
test('저장된 연간·분기 자료와 설정',()=>{
 validateConfig(config);
 assert.ok(data.annual.length>=19&&data.annual.every(annualOK));
 for(const s of Object.values(data.quarters)){
   assert.ok(Object.keys(s).length);
   for(const [q,v] of Object.entries(s))assert.ok(/^20\d\dQ[1-4]$/.test(q)&&v>0&&Number.isFinite(v));
 }
 for(const {data:s} of Object.values(data.extra))assert.ok(Object.keys(s).length&&Object.values(s).every(Number.isFinite));
});
const table=rows=>'<table>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table>';
test('연간 합계와 열 구조 검사',()=>{
 const old=data.annual;
 const page='현금서비스 할부 체크'+table(old.map(([y,...v])=>[y+'년 12월',...v]));
 assert.deepEqual(parseAnnual(page,old),old);
 assert.throws(()=>parseAnnual('오류',old));
});
test('개별 공시의 단위와 8개사 누락 검사',()=>{
 const page=(name,n)=>table([['2026년 1/4','2026년 2/4'],['비중'],[name,n,12,n,14]]);
 assert.equal(parseIssuer(page('KB국민','2,310'),true)['2026Q1'][0],231);
 assert.equal(parseIssuer(page('하나','1,850,000'),false)['2026Q2'][0],185);
 const banks=['국민','하나','신한','우리','비씨','현대','롯데','삼성'];
 const all=bs=>'휴면 천매 비중'+table([['비중',...[1,2,3,4].map(q=>'2026년 '+q+'/4')],...bs.map(b=>[b,2000,10,2000,10,2000,10,2000,10])]);
 assert.deepEqual(parseEight(all(banks.slice(1))),{});
 assert.equal(parseEight(all(banks))['2026Q1'][0],1600);
});
test('ECOS 계열·단위·기간 중복 검사',()=>{
 const c={name:'발급',code:'601Y003',it:'300000/00',f:'M',unit:'천장',scale:10,display:'만 장'};
 const r={STAT_CODE:c.code,ITEM_CODE1:'300000',ITEM_CODE2:'00',UNIT_NAME:'천장 ',DATA_VALUE:'123456',TIME:'202609'};
 const parse=(...row)=>parseEcos(c,{StatisticSearch:{row,list_total_count:row.length}});
 assert.equal(parse(r).data['2026-09'],12345.6);
 assert.throws(()=>parse(r,r));
 assert.throws(()=>parse({...r,UNIT_NAME:'원'}));
 assert.throws(()=>parse({...r,ITEM_CODE2:'01'}));
 assert.throws(()=>merge({'2026Q2':10},{'2026Q1':15}));
});
test('접속 실패 시 이전 자료 유지',async()=>{
 const d=structuredClone(data);
 await collect(d,config,'2026-12-21 09:17','',async()=>{throw Error('offline')},()=>{});
 assert.deepEqual(d.annual,data.annual);assert.deepEqual(d.quarters,data.quarters);
 for(const k of Object.keys(d.extra))assert.deepEqual(d.extra[k],data.extra[k]);
 assert.ok(Object.values(d.status).every(v=>v!=='확인'));
});
test('두 HTML 모두 데이터와 정적 차트를 포함함',()=>{
 const html=readFileSync('index.html','utf8');
 assert.equal(readFileSync('dashboard.html','utf8'),html);
 const embedded=JSON.parse(html.match(/const central=(.*);/)[1]);
 assert.ok(embedded.annual.length&&embedded.quarters.dorm);
 assert.ok(html.includes(readFileSync('overview.svg','utf8')));
 assert.ok(!html.includes('/*SNAPSHOT*/null'));
});

import {record} from './history.mjs';
test('수집 성공 시각과 통계 변경 시각을 구분하며 최근 30회만 보존',()=>{
 const updated=structuredClone(data);
 updated.at='2026-12-22 10:00';
 updated.status['휴면 8개사']='확인';
 updated.quarters.dorm['2026Q3']=100;
 const first=record([],data,updated);
 assert.deepEqual(first[0].changed,['휴면 8개사']);
 const next=structuredClone(updated);
 next.at='2026-12-22 11:00';
 next.status['휴면 8개사']='기존 값 유지';
 const rows=record(Array(32).fill(first[0]),updated,next);
 assert.equal(rows.length,30);
 assert.equal(rows[0].changedAt,updated.at);
 assert.equal(rows[0].at,next.at);
 assert.deepEqual(rows[0].changed,[]);
 assert.ok(rows[0].kept.includes('휴면 8개사'));
});

import {runInNewContext} from 'node:vm';
const market=['dimensions.js','market.js','chart.js'].map(f=>readFileSync('scripts/'+f,'utf8')).join('\n');
const payments=JSON.parse(readFileSync('data/payments.json','utf8'));
function checkMarket(body){
 const central=structuredClone({...data,payments});
 runInNewContext(market+'\nrebuild();\n'+body,{assert,central,TextEncoder,TextDecoder,document:{getElementById:()=>({})}});
}
test('ECOS 주기별 45개 항목, 지급수단과 전자지급의 단위 환산',()=>checkMarket(`
 for(const f of ['A','Q','M']){
   assert.equal(keys(central.payments[f]).length,45);
   for(const org of keys(orgNames))for(const [m,n] of [['count',6],['sum',6],['issued',3]]){
     for(let i=0;i<n;i++)assert.equal(db[f+'_'+org+'_'+m+i].f,f);
   }
 }
 assert.equal(db.B_E3000_count.data[2025],central.payments.B['602Y002_E3000_EACH'].data[2025]/1e5);
 assert.equal(db.P_633Y006_sum.data['2025Q1'],central.payments.P['633Y006_M'].data['2025Q1']/1e6);
 assert.equal(db.P_633Y006_count.data['2025Q1'],central.payments.P['633Y006_E'].data['2025Q1']/1e8);
 assert.equal(db.A_00_average0.data[2025],round(db.A_00_sum0.data[2025]*1e4/db.A_00_count0.data[2025]));
`));
test('같은 분류에서만 비교하고 합계·상반기·다른 출처·중복 비중 제외',()=>checkMarket(`
 topic=1;kind='sum';groupName='신용카드 · 개인 / 법인';
 ids=['A_00_sum1','A_00_sum2'];
 assert(validPair(...ids));
 for(const id of ['half','A_00_sum0','pc','A_00_count2','A_10_sum2'])assert(!validPair(ids[0],id));
 assert(!availableModes().includes('prev'));
 db.A_00_sum0.data[2025]=200;db.A_00_sum1.data[2025]=80;db.A_00_sum2.data[2025]=119.99;
 assert.equal(compute(ids.map(k=>db[k]),'2025','share')[0],40);
 kind='mix';groupName='이용금액 · 개인 / 법인';ids=['A_00_sumshare1','A_00_sumshare2'];
 active=ids.map(k=>db[k]);mode='diff';createRows();
 assert.equal(unit,'%p');
 assert(!availableModes().some(m=>['share','ratio','yoy'].includes(m)));
 db[ids[0]].data={1990:0};assert(!validPair(...ids));
`));
test('모든 비교 조합에서 같은 단위와 공통 관측 기간을 확인',()=>checkMarket(`
 for(const section of sections)for(const g of Object.values(section).flat()){
   for(const peers of g.peers)for(const a of peers)for(const b of peers)if(a!==b){
     assert(validPair(a,b,g),a+' vs '+b);
     assert.equal(db[a].group,db[b].group);
     if(db[a].group!=='P')assert.equal(db[a].code,db[b].code);
     if(g.split)assert(!peers.includes(g.rows[0][0]));
   }
 }
`));
test('신용카드 주기를 바꿀 때 비교와 기관 유지, 연간 첫 화면에 신용·체크 표시',()=>checkMarket(`
 render=()=>{};
 pickTopic(0);changeKind('sum');changeOrg('20');toggleCompare();setMode('share');
 changeFrequency(3);
 assert.equal(ids.join(','),'Q_20_sum1,Q_20_sum2');assert.equal(mode,'share');
 changeFrequency(0);assert.equal(ids.join(','),'M_20_sum1,M_20_sum2');
 pickTopic(1);assert.equal(ids.join(','),'B_E1000_sum,B_E3000_sum');
 changeKind('count');assert.equal(ids.join(','),'B_E1000_count,B_E3000_count');
 changeKind('issued');assert.equal(ids.join(','),'ic,id');
 changeKind('mix');assert.equal(ids.join(','),'B_E1000_sumrate,B_E3000_sumrate');
 pickTopic(2);assert.equal(ids.join(','),'d_국민수,d_하나수');
 changeKind('dormRate');assert.equal(ids.join(','),'d_국민비중,d_하나비중');
 changeKind('dormTotal');assert.equal(ids.join(','),'dorm');
`));
test('8개사 합계에 보도·역산·공시를 분기별로 구분',()=>checkMarket(`
 central.dormOfficial=[];
 assert.match(dormBasis('2025Q2'),/역산/);
 assert.equal(references('dorm','2024Q3').length,2);
 assert.match(dormBasis('2026Q3'),/언론/);
 central.dormOfficial=['2026Q3'];
 assert.equal(references('dorm','2026Q3')[0][1],DURL);
 assert.equal(dormBasis('2026Q3'),'협회 공시 직접 합산');
 assert.match(dormBasis('2025Q2'),/역산/);
`));
test('협회 표를 확인한 분기만 공시로 표시하고 재접속 실패 시 근거 유지',async()=>{
 const d=structuredClone(data);delete d.dormOfficial;
 const page='휴면 천매 비중'+table([['비중',...[1,2,3,4].map(q=>'2099년 '+q+'/4')],...['국민','하나','신한','우리','비씨','현대','롯데','삼성'].map(b=>[b,2000,10,2000,10,2000,10,'',''])]);
 const run=html=>collect(d,[],'2026-12-22 15:00','',async()=>html,()=>{});
 await run(page);assert.deepEqual(d.dormOfficial,['2099Q1','2099Q2','2099Q3']);
 await run('');assert.deepEqual(d.dormOfficial,['2099Q1','2099Q2','2099Q3']);
 assert.equal(d.status['휴면 8개사'],'기존 값 유지');
});
test('8개사 합계에서만 해당 기간의 출처 주의사항을 그래프에 표시',()=>checkMarket(`
 central.dormOfficial=[];
 delete db.dorm.data['2026Q1'];
 const rows=['2024Q3','2025Q2','2026Q1','2026Q2'].map(t=>({t,v:[db.dorm.data[t]??null]}));
 ids=['d_국민수'];assert.equal(dormAnnotations(rows).marks.length,0);
 ids=['dorm'];
 const notes=dormAnnotations(rows);
 assert.equal(notes.marks.length,3);
 for(const width of [300,550,1120]){
   const svg=drawDormNotes(notes,rows,width,i=>width*(i+.5)/4,()=>140,96,270);
   for(const label of ['원표 대조 전','1만 장 차이','역산','미수록','#bf202c'])assert(svg.includes(label));
   assert.equal(svg.match(/<circle/g).length,2);
 }
 assert.equal(dormAnnotations(rows.slice(2)).marks.length,1);
 central.dormOfficial=['2024Q3','2025Q2','2026Q2'];
 db.dorm.data['2026Q1']=1;central.dormOfficial.push('2026Q1');
 assert.equal(dormAnnotations(rows).marks.length,0);
 assert.equal(dormAnnotations(rows).heading,'');
`));
