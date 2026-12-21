import {overview} from './overview.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import {Script} from 'node:vm';
import {urls} from './collect.mjs';
const fmt=x=>x.toLocaleString('ko-KR',{maximumFractionDigits:4});
const last=d=>Object.keys(d).sort().at(-1);
const prior=t=>String(+t.slice(0,4)-1)+t.slice(4);
const cell=v=>String(v).replace(/[|<>\r\n]/g,' ');
const when=t=>t.replace(/^(\d{4})Q(\d)$/,'$1년 $2분기').replace(/^(\d{4})$/,'$1년');
function summary(d){
 const a=['# 카드 시장','','![신용카드 발급·이용금액 및 휴면카드 추이](overview.svg)','','',d.at?'마지막 수집 시도 **'+d.at+' KST** · 매일 오전 9시 17분 예약':'초기 수록 자료','',
  '| 지표 | 기준 | 수치 | 증감 | 수집 |','|:--|:--|--:|--:|:--|'];
 function row(name,data,unit,label){
   const t=last(data),v=data[t],month=t.length===7&&data[prior(t)]==null;
   const prev=month?new Date(Date.UTC(+t.slice(0,4),+t.slice(5)-2,1)).toISOString().slice(0,7):prior(t);
   const p=data[prev],delta=unit==='%'?v-p:(v/p-1)*100;
   const change=!p?'—':(month?'전월 ':t.length===4?'전년 ':'전년 동기 ')+(delta>0?'+':'')+delta.toFixed(1)+(unit==='%'?'%p':'%');
   a.push('| '+cell(name)+' | '+when(t)+' | **'+fmt(v)+'** '+cell(unit)+' | '+change+' | '+(d.status[label]||'초기 자료')+' |');
 }
 for(const x of Object.values(d.extra))row(x.name,x.data,x.unit,'ECOS '+x.name);
 const series=fn=>Object.fromEntries(d.annual.map(r=>[r[0],fn(r)]));
 row('신용·체크 발급 장수',series(r=>(r[1]+r[2])/10),'만 장','연간 실적');
 row('신용·체크 결제금액',series(r=>(r[4]+r[5]+r[7])/1000),'조 원','연간 실적');
 row('휴면 신용카드 · 전업 8개사',d.quarters.dorm,'만 장','휴면 8개사');
 for(const bank of ['국민','하나']){
   const name=bank==='국민'?'KB국민카드':'하나카드';
   row(name+' 휴면 장수',d.quarters['d_'+bank+'수'],'만 장',name);
   row(name+' 휴면 비중',d.quarters['d_'+bank+'비중'],'%',name);
 }
 a.push('','[상세 대시보드](index.html) · [수집 기록](../../actions/workflows/refresh.yml) · [사용법과 설정](GUIDE.md)','',
 '상세 대시보드는 파일 화면에서 **Download raw file**을 눌러 받은 뒤 브라우저로 여세요. 최신 요약은 이 페이지를 새로고침하면 볼 수 있습니다.','');
 if(d.preview)a.push('> ECOS는 공개 샘플로 최근 10개 기간 안에서 조회합니다. 장기 추이와 안정적인 운영에는 [인증키 등록](GUIDE.md)이 필요합니다.','');
 const stale=Object.entries(d.status).filter(([,v])=>v!=='확인');
 if(stale.length)a.push('**수집 확인 필요**','',...stale.map(([k,v])=>'- '+cell(k)+' · '+v+' · '+(d.success[k]?'마지막 성공 '+d.success[k]:'자동 수집 성공 기록 없음')),'');
 const monthly=['300000','200000','100000'].map(code=>d.extra['e601Y003_M_'+code+'~00']);
 if(monthly.every(Boolean)){
   a.push('<details><summary>월별 신용카드 추이</summary>','','| 기준월 | '+monthly.map(x=>cell(x.name)+' ('+cell(x.unit)+')').join(' | ')+' |','|:--|--:|--:|--:|');
   const months=[...new Set(monthly.flatMap(x=>Object.keys(x.data)))].sort().slice(-12).reverse();
   for(const t of months)a.push('| '+t+' | '+monthly.map(x=>x.data[t]==null?'—':fmt(x.data[t])).join(' | ')+' |');
   a.push('','</details>','');
 }
 a.push('<details><summary>최근 분기별 휴면 신용카드</summary>','','| 분기 | 8개사 합계 | KB국민 | 하나 |','|:--|--:|--:|--:|');
 const q=d.quarters,cols=[q.dorm,q.d_국민수,q.d_하나수];
 const quarters=[...new Set(cols.flatMap(x=>Object.keys(x)))].sort().slice(-8).reverse();
 for(const t of quarters)a.push('| '+when(t)+' | '+cols.map(x=>x[t]==null?'—':fmt(x[t])+'만 장').join(' | ')+' |');
 a.push('','</details>','','월별 신용카드 전체 이용금액과 연간 신용·체크 결제금액은 범위가 다릅니다. 연간 결제금액은 현금서비스를 제외합니다. 휴면 8개사 합계 중 [2026년 3분기](https://dbr.donga.com/kfocus/view/article_no/4086)는 협회 공시를 인용한 보도 기준입니다.','',
 '출처는 '+Object.entries(urls).map(([k,u])=>'['+(k==='ECOS'?'한국은행 ECOS':k==='연간 실적'?'여신금융협회 연간 실적':k)+']('+u+')').join(' · ')+'입니다.','');
 return a.join('\n').replace('../../actions/','https://github.com/yun1yun1/card-market/actions/');
}
export function render(d){
 const json=JSON.stringify(d).replaceAll('<','\\u003c');
 const svg=overview(d);
 const html=readFileSync('scripts/view.tpl','utf8').replace('/*SNAPSHOT*/null',()=>json).replace('<!--OVERVIEW-->',()=>svg);
 if(!html.includes('const central='+json+';')||!html.includes(svg))throw Error('화면 데이터 누락');
 writeFileSync('overview.svg',svg);
 writeFileSync('dashboard.html',html);
 new Script(html.split('<script>')[1].split('</script>')[0]);
 writeFileSync('index.html',html);
 writeFileSync('README.md',summary(d));
 writeFileSync('data/latest.json',JSON.stringify(d,null,2)+'\n');
}
