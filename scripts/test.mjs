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
