<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'; img-src data:; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>카드 시장 · 앳원스</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f7f9fb;color:#172638;font:14px/1.55 "Pretendard","Apple SD Gothic Neo","Malgun Gothic","Noto Sans CJK KR",sans-serif;letter-spacing:-.025em;--teal:#00776b;--line:#e2e8ed;--sub:#5d7081;font-variant-numeric:tabular-nums;-webkit-print-color-adjust:exact}button,input,select,textarea{font:inherit;color:inherit;letter-spacing:inherit}button,select,input,textarea{border-radius:8px;background:white;border:1px solid #d7e0e6;padding:9px 13px;min-width:0}select,button,summary{cursor:pointer}button{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;gap:6px;font-weight:600}button:hover,summary:hover,.plain:hover{background:#eef4f5;color:#00685e}button:disabled{opacity:.5;cursor:default}button:focus-visible,a:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #79d3c6;outline-offset:2px}.primary{background:var(--teal);color:white;border-color:var(--teal)}.primary:hover{background:#006056;color:white}.plain{color:var(--sub);background:transparent;border-color:transparent}.small,small{font-size:12px;color:var(--sub)}a{color:var(--teal);text-underline-offset:3px}h1,h2,h3,p{margin:0}h1{font-size:26px;letter-spacing:-.06em}h2{font-size:20px;letter-spacing:-.04em}h3{font-size:15px;margin:15px 0 8px}svg{vertical-align:middle}.row,.bar,header,.group,nav{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.bar,header{justify-content:space-between}main{max-width:1140px;margin:auto;padding:30px 32px 48px}header{margin-bottom:26px}.brand{display:flex;align-items:center;gap:13px}.brand svg{width:32px;height:32px}.brand b{font-size:14px;letter-spacing:-.04em;border-left:1px solid #ccd6df;padding-left:13px;color:#586e7f}.panel,#tiles{border-radius:15px;border:1px solid var(--line);background:white}#tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));overflow:hidden}#tiles button{border:0;border-radius:0;display:block;text-align:left;padding:22px 26px 20px;white-space:normal;position:relative;font-weight:500}#tiles button+button{border-left:1px solid var(--line)}#tiles button.active{box-shadow:inset 0 -3px var(--teal);background:#f1faf8}#tiles .active .metric{color:var(--teal)}.metric{font-size:15px;font-weight:700}.value{font-size:clamp(22px,2.5vw,32px);font-weight:700;letter-spacing:-.045em;line-height:1.35;margin:9px 0 7px}.value span{font-size:16px;margin-left:4px}#tiles small{font-weight:500}.gain{color:var(--teal);font-weight:650}.loss{color:#a5492d;font-weight:650}.panel{margin-top:16px;padding:24px 26px 0}#chart{position:relative;margin:9px 0 2px}#plot{width:100%;display:block;overflow:visible}#tip{position:absolute;pointer-events:none;background:#172c3e;color:#fff;box-shadow:0 4px 18px #05192820;border-radius:9px;padding:10px 14px;font-size:13px;max-width:85%;z-index:3}.swatch{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px}.group{gap:2px;padding:3px;border-radius:9px;background:#f1f4f7}.group button{padding:5px 11px;font-size:13px;background:transparent;border:1px solid transparent;border-radius:6px;color:var(--sub)}.group .on{background:white;color:#162d3f;box-shadow:0 1px 4px #031f3615}.tools select,.tools button{font-size:13px;padding:7px 10px}.meta{font-size:13px;color:var(--sub);margin:7px 0 0;min-height:20px}.bottom{border-top:1px solid var(--line);padding:14px 0}.bottom button{font-size:13px;padding:7px 12px}#status{color:var(--sub);font-size:12px;margin-top:14px}#status button{font-size:12px;padding:4px 7px}.stack{display:grid;gap:12px}.stack>*{min-width:0}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.grid label{display:grid;gap:5px}#details{padding-bottom:18px}.scroll{overflow:auto;max-height:340px;border-radius:8px;border:1px solid var(--line)}table{border-collapse:collapse;width:100%;font-size:13px}td,th{text-align:right;padding:10px 13px;border-bottom:1px solid var(--line);white-space:nowrap}th{background:#f3f6f8;position:sticky;top:0;z-index:1}td:first-child,th:first-child{text-align:left}.help{font-size:13px;color:var(--sub);line-height:1.75;overflow-wrap:anywhere}.msg{border-radius:8px;background:#f0f6f6;padding:11px 13px;color:#215955;font-size:13px;overflow-wrap:anywhere}.warn{color:#924314!important;background:#fff4e9}#overlay{position:fixed;inset:0;top:0;right:0;bottom:0;left:0;background:#12243653;display:flex;align-items:center;justify-content:center;z-index:5;padding:16px}#modal{max-height:91vh;width:min(600px,100%);overflow:auto;background:white;border-radius:16px;padding:22px 25px 25px;box-shadow:0 16px 80px #05192826}#modal nav{border-bottom:1px solid var(--line);margin:8px 0 15px;gap:1px}#modal nav button{border:0;border-radius:0;background:none;color:var(--sub);font-size:13px;padding:9px 10px}#modal nav .on{color:var(--teal);box-shadow:inset 0 -2px var(--teal)}#modal .stack{margin-top:14px}#modal p{font-size:13px;color:var(--sub)}.choice{display:flex;justify-content:space-between;text-align:left;white-space:normal;width:100%;border:none;border-radius:0;border-bottom:1px solid var(--line);padding:10px;gap:8px;line-height:1.5}.choice small{display:block;font-weight:400}.choice span{overflow-wrap:anywhere}.choice:last-child{border-bottom:none}.choice.on{background:#ecf7f5;color:var(--teal)}.choice em{font-style:normal;font-size:12px;white-space:nowrap}#result{max-height:310px;overflow:auto}.full{width:100%}.row>.grow{flex:1;min-width:100px}#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);max-width:95%;background:#18354a;color:white;padding:11px 17px;border-radius:9px;z-index:8;box-shadow:0 3px 16px #1232}textarea{width:100%;height:110px}summary{color:var(--teal);padding:7px 0;font-weight:600}details{font-size:13px}#control{margin-top:13px}#control:empty{display:none}#custom{margin-top:10px}#range input{width:122px}#alert{margin:10px 0}#legend{gap:18px}#legend span{overflow-wrap:anywhere}#statsTitle{overflow-wrap:anywhere}#readout{font-size:13px;color:var(--sub)}[hidden]{display:none!important}
@media(max-width:800px){main{padding:18px 14px}#tiles button{padding:16px 12px}.panel{padding:18px 15px 0}header{margin-bottom:16px}.brand b{display:none}.brand{gap:7px}h1{font-size:22px}.bar{gap:12px}.value span{font-size:13px}.group button{padding:5px 8px}#tiles small{display:block}.metric{font-size:13px}.row,.bar{gap:7px}}
@media(max-width:590px){#tiles{grid-template-columns:1fr}#tiles button{display:grid;grid-template-columns:1fr 1.2fr;align-items:center;padding:10px 13px;gap:0}#tiles button+button{border:0;border-top:1px solid var(--line)}#tiles button.active{box-shadow:inset 3px 0 var(--teal)}#tiles .value{grid-column:2;grid-row:1/3;text-align:right;margin:0;font-size:20px}#tiles .bar{display:block}#tiles .bar small{display:inline-block;margin-left:6px;font-size:10px}#tiles small{font-size:11px}.brand svg{width:23px}.brand h1{font-size:18px}header button{font-size:12px;padding:8px}.tools{width:100%}#modal{padding:15px}.grid{grid-template-columns:1fr}.bottom button{padding:7px;font-size:12px}#status{display:block}#status div{margin-top:6px}h2{font-size:17px}.group button{font-size:12px;padding:5px 7px}.mobileHide{display:none}}
#staticView svg{width:100%;height:auto}#staticView:not([hidden]) + #appView{position:absolute;visibility:hidden;left:-200vw;width:90vw}</style></head>
<body><main id="staticView">
<h1>카드 시장</h1>
<div style="margin:22px 0"><!--OVERVIEW--></div>
<p>기본 차트를 표시했습니다. 상세 기능이 열리지 않으면 파일을 Chrome이나 Edge에서 열어 주세요.</p>
<a href="https://github.com/yun1yun1/card-market#readme" target="_blank" rel="noopener noreferrer">GitHub에서 최신 자료 보기 ↗</a>
</main><main id="appView">
<header><div class="brand"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="2" width="30" height="28" rx="8" fill="#00776b"/><path d="M8 21v-5m8 5V9m8 12v-8" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/></svg><h1>카드 시장</h1><b>앳원스</b></div>
<div class="row"><button onclick="dataBox()">자료 관리</button><button class="primary" onclick="findBox()"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg>통계 찾기</button></div></header>
<div id="tiles"></div>
<div id="alert" class="msg warn" hidden></div>
<section class="panel">
<div class="bar"><h2 id="statsTitle"></h2><div class="row tools"><div id="type" class="group"></div><select id="mode" aria-label="계산 방식" onchange="changeMode(this.value)"></select></div></div>
<div class="bar" id="control"><div class="row meta" id="legend"></div><div class="group" id="period"></div></div>
<div id="range" hidden class="row"></div><div id="readout" class="meta"></div>
<div id="chart"><svg id="plot" role="img"></svg><div id="tip" hidden></div></div>
<div class="bar bottom"><button class="plain" onclick="toggleDetails()" id="toggle">표·출처 보기 ＋</button><div class="row"><button onclick="saveBox()">조회 저장</button><button onclick="exportBook()"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 2v11m-5-5 5 5 5-5M3 13v4h14v-4"/></svg>엑셀 저장</button></div></div>
<div id="details" hidden></div>
</section>
<div id="status" class="bar"><span id="state" role="status"></span><div><button class="plain" onclick="refresh(true)" id="sync">GitHub 최신 요약 ↗</button><button class="plain" onclick="savedBox()">저장한 조회</button><button class="plain" onclick="guide()">사용법</button></div></div>
</main>
<div id="overlay" hidden onclick="if(event.target===this)closeBox()"><section id="modal" aria-modal="true" role="dialog" aria-labelledby="dialogTitle"><div class="bar"><h2 id="dialogTitle"></h2><button aria-label="닫기" class="plain" onclick="closeBox()">✕</button></div><div id="box"></div></section></div><div id="toast" hidden role="status"></div>
<script>
'use strict';
const central=/*SNAPSHOT*/null;
const AURL='https://www.crefia.or.kr/portal/infocenter/statistics/creditcardResultUpdateView.xx',DURL='https://gongsi.crefia.or.kr/portal/creditcard/creditcardDisclosureDetail10',EURL='https://ecos.bok.or.kr/api/';
const $=id=>document.getElementById(id),esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]), html=(k,v)=>$(k).innerHTML=v,txt=(k,v)=>$(k).textContent=v,show=(k,v=true)=>$(k).hidden=!v;
const fmt=(v,d=3)=>Number.isFinite(v)?v.toLocaleString('ko-KR',{maximumFractionDigits:d}):'—',signed=(v,d=1)=>(v>0?'+':'')+fmt(v,d),last=a=>a[a.length-1],keys=Object.keys,empty=o=>!keys(o).length,round=v=>Math.round(v*1e8)/1e8;
const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>',opts=(arr,val)=>arr.map(([a,b])=>'<option value="'+esc(a)+'" '+(a==val?'selected':'')+'>'+esc(b)+'</option>').join(''),cycles={A:'연간',Q:'분기',M:'월별'},per={A:1,Q:4,M:12},modeNames={raw:'원값',yoy:'전년 동기비',prev:'전기비',delta:'전기 차이',diff:'두 값의 차이',ratio:'비율 A/B',share:'구성비 A/(A+B)'};
let timer;function toast(t){txt('toast',t);show('toast');clearTimeout(timer);timer=setTimeout(()=>show('toast',false),3800)}
let storeOK=true;function get(k,d){try{return JSON.parse(localStorage.getItem('atonceGh1.'+k))||d}catch(e){storeOK=false;return d}}
function put(k,d){try{localStorage.setItem('atonceGh1.'+k,JSON.stringify(d));return true}catch(e){storeOK=false;txt('alert','브라우저 저장이 차단되었거나 용량이 부족합니다. 자료 관리에서 백업을 받으세요.');show('alert');return false}}
let db={},custom=get('custom',{}),saved=get('saved',[]),over=get('over',{}),pins=get('pins',{}),cache=central.annual.slice(),hist=get('hist',{}),sources=[],cur={ids:['pay'],mode:'raw',years:5},chartRows=[],unit='',active=[],slot='',pick=[],visibleIds=[],busy=false;
const dorm=central.quarters.dorm;
const dormRefs=[['동아일보 · 2026년 3분기','https://dbr.donga.com/kfocus/view/article_no/4086'],['대한경제 · 2025년 3분기','https://www.dnews.co.kr/uhtml/view.jsp?idxno=202602111027307160579&section=S1N2'],['녹색경제신문 · 2023·24년 말','https://greened.kr/news/articleView.html?idxno=322914'],['대한경제 · 2024년 1·3분기','https://www.dnews.co.kr/uhtml/view.jsp?idxno=202504161510489620682'],['CEO스코어데일리 · 2024년 2분기','https://ceoscoredaily.com/page/view/2024080113502869533'],['대한경제 · 2025년 1·4분기','https://www.dnews.co.kr/m_home/view.jsp?idxno=202604161500426080567'],['더팩트 · 2025·26년 2분기','https://m.tf.co.kr/amp/ogmeta/2357604.htm']];
const blocks=[['issue','발급 장수','신용·체크 합계','만 장',r=>(r[1]+r[2])/10],['ic','신용카드 발급 장수','연말 잔량','만 장',r=>r[1]/10],['id','체크카드 발급 장수','연말 잔량','만 장',r=>r[2]/10],['pay','결제금액','신용 일반·할부 + 체크','조 원',r=>(r[4]+r[5]+r[7])/1000],['pc','신용카드 결제금액','일반 + 할부','조 원',r=>(r[4]+r[5])/1000],['pd','체크카드 결제금액','연간 이용액','조 원',r=>r[7]/1000],['lump','신용카드 일반 결제','일반','조 원',r=>r[4]/1000],['inst','신용카드 할부 결제','할부','조 원',r=>r[5]/1000],['cash','현금서비스','결제액 합산 제외','조 원',r=>r[6]/1000],['allc','신용카드 이용금액','현금서비스 포함','조 원',r=>r[3]/1000],['share','체크카드 결제 비중','체크 ÷ 전체 결제액','%',r=>100*r[7]/(r[4]+r[5]+r[7])]];
function rebuild(){
 db={};for(let [id,name,note,u,fn] of blocks){let data={};for(let r of cache)data[r[0]]=round(fn(r));db[id]={name,note,unit:u,f:'A',data,src:'여신금융협회 연도별 신용카드 이용실적 · 카드사 및 겸영은행',url:AURL}}
 db.dorm={name:'휴면 신용카드',note:'전업 8개사 · 일부 분기 미수록',unit:'만 장',f:'Q',data:{...dorm},src:'여신금융협회 공시 및 인용 보도 · 8개 전업사(BC 포함) · 2025년 2분기는 2026년 2분기 수와 전년 대비 증가분의 차이',url:DURL};

 for(let [bank,name,url] of [
 ['국민','KB국민카드','https://card.kbcard.com/SVC/DVIEW/HSHMCXCRSZZC0010'],
 ['하나','하나카드','https://www.hanacard.co.kr/OKP00102500N.web?mID=OKP00102500N&schID=kcd']]){
  for(let [type,u] of [['수','만 장'],['비중','%']]){
    let id='d_'+bank+type;
    db[id]={name:name+' 휴면 '+type,unit:u,f:'Q',data:{...central.quarters[id]},src:name+' 휴면 신용카드 공시',url,note:'개별 카드사 공시'};
  }
 }
 db.half={name:'상반기 신용·체크카드 이용액',f:'A',unit:'조 원',data:{2025:595.7,2026:635.3},src:'아시아경제 · 금융감독원 상반기 실적 인용',url:'https://view.asiae.co.kr/article/2026082616292002689',note:'매년 1~6월 · 2026년 잠정'};
 for(let id in over)if(db[id]){Object.assign(db[id].data,over[id]);db[id].note+=' · 직접 입력 포함'}
 Object.assign(db,custom,central.extra)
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
 if(['diff','ratio','share'].includes(m))return [!Number.isFinite(x)||!Number.isFinite(y)?null:m==='diff'?round(x-y):m==='ratio'?y===0?null:round(100*x/y):x+y===0?null:round(100*x/(x+y))];
 return a.map(s=>{let v=s.data[t],b=s.data[step(t,m==='yoy'?-per[s.f]:-1)];return m==='raw'?(v==null?null:v):m==='delta'?(v==null||b==null?null:round(v-b)):rate(v,b)})
}
const monthly=['e601Y003_M_300000~00','e601Y003_M_200000~00'];
const bases=monthly.every(k=>central.extra[k])?[...monthly,'dorm']:['issue','pay','dorm'],families=[['issue','ic','id'],['pay','pc','pd'],['dorm','d_국민비중','d_하나비중']];
function home(k){cur={ids:[pins[k]||bases[k]],mode:'raw',years:k===2?3:5};render()}
function choose(ids){cur={ids,mode:'raw',years:cur.years||5};render()}
function changeMode(m){cur.mode=m;render()}
function period(n){cur.years=n;render()}
function render(){
 if(!cur.ids.every(id=>db[id]))cur={ids:['pay'],years:5,mode:'raw'};
 active=cur.ids.map(id=>db[id]);let s=active[0],f=s.f,main=cur.ids[0],dual=active.length===2;
 let k=families.findIndex((arr,i)=>arr.includes(main)||pins[i]===main||bases[i]===main);
 html('tiles',bases.map((b,i)=>{let q=db[pins[i]]||db[b],t=latest(q),v=q.data[t],month=q.f==='M'&&q.data[step(t,-12)]==null,before=q.data[step(t,month?-1:-per[q.f])],r=rate(v,before),chg=q.unit==='%'&&before!=null?v-before:r;
 return '<button onclick="home('+i+')" class="'+(k===i&&(q===active[0]||!pins[i]&&b===families[i][0])?'active':'')+'"><div class="bar"><span class="metric">'+esc(q.name)+'</span><small>'+label(t)+'</small></div><div class="value">'+fmt(v,q.unit==='조 원'?3:2)+'<span>'+esc(q.unit)+'</span></div><small>'+(q===db.dorm?'전업 8개사 · ':'')+(chg==null?'비교 자료 없음':(month?'전월 대비':'전년 '+(q.f==='A'?'대비':'동기비'))+' <b class="'+(chg>=0?'gain':'loss')+'">'+signed(chg)+(q.unit==='%'?'%p':'%')+'</b>')+'</small></button>'}).join(''));
 let modes=keys(modeNames).slice(0,dual?7:4);if(!modes.includes(cur.mode))cur.mode='raw';
 html('mode',opts(modes.map(x=>[x,modeNames[x]]),cur.mode));
 let fn=k>=0?families[k]:[];
 let group=k>=0&&fn.includes(main)&&(!dual||cur.ids.join()==fn.slice(1).join());
 show('type',group);html('type',group?(k===2?['8사 합계','KB 비중','하나 비중','비중 비교']:['전체','신용','체크','비교']).map((l,i)=>{let ids=i===3?fn.slice(1):[fn[i]];return '<button class="'+(ids.join()===cur.ids.join()?'on':'')+'" onclick="choose(\''+ids.join(',')+'\'.split(\',\'))">'+l+'</button>'}).join(''):'');
 let combined=['ratio','diff','share'].includes(cur.mode);
 txt('statsTitle',dual?(combined?modeNames[cur.mode]:group?(k===2?'휴면카드 비중 비교':db[fn[0]].name+' 비교'):'지표 비교'):s.name+' 추이');
 unit=['ratio','share','yoy','prev'].includes(cur.mode)?'%':['diff','delta'].includes(cur.mode)&&s.unit==='%'?'%p':s.unit;
 let nums=active.map(x=>codes(x)),start=nums.map(x=>x[0]).sort()[0],end=last(nums.map(last).sort());
 let options=[];for(let j=serial(start);j<=serial(end);j++){let t=from(j,f);options.push([t,label(t)])}
 if(cur.years===0){if(!cur.start||cur.start<start||cur.start>end)cur.start=start;if(!cur.end||cur.end>end||cur.end<cur.start)cur.end=end;start=cur.start;end=cur.end}
 else if(cur.years>0){let t=step(end,1-per[f]*cur.years);if(t>start)start=t}
 chartRows=options.filter(([t])=>t>=start&&t<=end).map(([t])=>({t,v:compute(active,t,cur.mode),raw:active.map(s=>s.data[t]==null?null:s.data[t])}));
 html('period',(f==='A'?[3,5,10,-1,0]:[1,3,5,-1,0]).map(x=>'<button class="'+(cur.years===x?'on':'')+'" onclick="period('+x+')">'+(x===-1?'전체':x===0?'직접':x+'년')+'</button>').join(''));
 show('range',cur.years===0);if(cur.years===0)html('range','<select aria-label="시작" onchange="cur.start=this.value;render()">'+opts(options,start)+'</select> – <select aria-label="종료" onchange="cur.end=this.value;render()">'+opts(options.filter(o=>o[0]>=start),end)+'</select>');
 html('legend',active.map((q,i)=>'<span><i class="swatch" style="background:'+colors[i]+'"></i>'+esc(dual?(combined?(i?'B · ':'A · '):'')+q.name:q.note||q.name)+'</span>').join('')+'<span>'+cycles[f]+' · '+esc(unit)+'</span>');
 let vr=last(chartRows.filter(r=>r.v.some(Number.isFinite)));
 txt('readout',vr?label(vr.t)+'　'+vr.v.map(v=>fmt(v,3)+(v==null?'':' '+unit)).join('  /  ')+(cur.mode!=='raw'?'　'+modeNames[cur.mode]:''):'해당 기간에 비교 가능한 값이 없습니다.');
 plot();details()
}
const colors=['#007d70','#5266be'];
function plot(){
 let sv=$('plot'),w=Math.max(265,$('chart').clientWidth),h=w<550?244:284,rows=chartRows,values=rows.flatMap(r=>r.v.filter(Number.isFinite));show('tip',false);
 sv.setAttribute('viewBox','0 0 '+w+' '+h);sv.setAttribute('height',h);sv.setAttribute('aria-label',$('statsTitle').textContent+' · '+unit);sv.onmousemove=null;sv.onclick=null;
 if(!values.length){sv.innerHTML='<text x="50%" y="45%" text-anchor="middle" fill="#738598">기간 또는 계산 방식을 변경하세요.</text>';return}
 let low=Math.min(...values),high=Math.max(...values),span=high-low||Math.abs(high)*.1||2;
 let base=Math.pow(10,Math.floor(Math.log10(span/4))),tick=[1,1.5,2,2.5,3,4,5,6,8,10].map(x=>x*base).find(x=>x>=span/4)||base*10;
 let min=Math.floor((low-span*.08)/tick)*tick,max=Math.ceil((high+span*.08)/tick)*tick;
 let left=Math.max(46,Math.max(fmt(min).length,fmt(max).length)*7.2+15),right=w-24,top=20,bottom=h-33;
 const xx=i=>rows.length===1?(left+right)/2:left+(right-left)*i/(rows.length-1),yy=v=>top+(max-v)/(max-min)*(bottom-top);
 let out='<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#009884" stop-opacity=".14"/><stop offset="100%" stop-color="#009884" stop-opacity=".01"/></linearGradient></defs><g font-size="12" fill="#657788">';
 for(let n=0;n<12;n++){let v=min+tick*n;if(v>max+tick*.01)break;let y=yy(v);out+='<path d="M'+left+' '+y+' H'+right+'" stroke="'+(Math.abs(v)<tick*.01?'#bbcbd4':'#e7edf1')+'"/><text x="'+(left-11)+'" y="'+(y+4)+'" text-anchor="end">'+fmt(round(v),6)+'</text>'}
 let count=Math.min(rows.length,Math.max(2,Math.floor((right-left)/72)+1));for(let i=0;i<count;i++){let j=Math.round(i*(rows.length-1)/(count-1||1));out+='<text x="'+xx(j)+'" y="'+(h-7)+'" text-anchor="middle">'+rows[j].t.replace('-','.').replace('Q',' Q')+'</text>'}
 rows[0].v.forEach((_,idx)=>{let seg=[];function draw(){
 if(!seg.length)return;let path='M'+seg.map(p=>p.join(' ')).join(' L');
 if(rows[0].v.length===1&&seg.length>1)out+='<path fill="url(#fade)" d="'+path+' L'+last(seg)[0]+' '+bottom+' H'+seg[0][0]+'Z"/>';
 out+='<path d="'+path+'" stroke="'+colors[idx]+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
 seg.forEach(([x,y],i)=>{if(rows.length<24||i===seg.length-1||i===0)out+='<circle cx="'+x+'" cy="'+y+'" r="4.4" stroke="white" stroke-width="1.8" fill="'+colors[idx]+'"/>'});seg=[]}
 rows.forEach((r,i)=>{let v=r.v[idx];if(v==null)draw();else seg.push([xx(i),yy(v)])});draw()});
 sv.innerHTML=out+'</g><path id="pointer" stroke="#8296aa" stroke-dasharray="3 3"/>';
 function hover(ev){let x=ev.clientX-sv.getBoundingClientRect().left,i=Math.max(0,Math.min(rows.length-1,Math.round((x-left)/(right-left)*(rows.length-1)))),r=rows[i];
 $('pointer').setAttribute('d','M'+xx(i)+' '+top+' V'+bottom);html('tip','<b>'+label(r.t)+'</b>'+r.v.map((v,k)=>'<div>'+esc(r.v.length===1&&active.length===2?modeNames[cur.mode]:active[k].name)+'　'+fmt(v,5)+' '+esc(v==null?'':unit)+'</div>').join(''));show('tip');$('tip').style.left=Math.max(0,xx(i)+15+$('tip').offsetWidth>w?xx(i)-15-$('tip').offsetWidth:xx(i)+15)+'px';$('tip').style.top='30px'}
 sv.onmousemove=sv.onclick=hover;sv.onmouseleave=()=>{show('tip',false);if($('pointer'))$('pointer').setAttribute('d','')}
}
function sheet(){
 let derived=cur.mode!=='raw',names=active.map(s=>s.name+' ('+s.unit+')');
 let hs=['기준 기간',...names,...(derived?chartRows[0].v.map((_,i)=>(chartRows[0].v.length===2?active[i].name+' ':'')+modeNames[cur.mode]+' ('+unit+')'):[])];
 return [hs,...chartRows.map(r=>[r.t,...r.raw,...(derived?r.v:[])])]
}
function grid(t){return '<div class="scroll"><table><thead><tr>'+t[0].map(v=>'<th>'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+t.slice(1).map(r=>'<tr>'+r.map(x=>'<td>'+(x==null?'—':typeof x==='number'?fmt(x,6):esc(x))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function details(){if($('details').hidden)return;let [head,...r]=sheet();html('details',grid([head,...r.reverse()])+'<div class="help"><h3>자료 기준</h3>'+active.map((s,i)=>'<p><b>'+esc(s.name)+'</b> · '+(s.url?link(s.url,s.src):esc(s.src))+' · '+esc(s.note)+' '+(over[cur.ids[i]]?'직접 입력한 기간 '+esc(keys(over[cur.ids[i]]).join(', ')):'')+'</p>').join('')+
 (cur.ids.includes('dorm')?'<p>보도별 반올림 자릿수가 다릅니다. 자료가 없는 분기는 빈칸입니다.</p>'+dormRefs.map(([t,u])=>link(u,t)).join(' · '):'')+
 '<p>전년 동기비·전기비는 (현재 ÷ 비교값 − 1) × 100입니다. 비율은 A ÷ B, 구성비는 A ÷ (A + B)를 백분율로 표시합니다. 두 값의 차이는 A − B입니다. 비교값이 없거나 분모가 0이면 비웁니다.</p></div>')}
function toggleDetails(){show('details',$('details').hidden);txt('toggle',$('details').hidden?'표·출처 보기 ＋':'표·출처 닫기 −');details()}
function box(title,body){pending=null;txt('dialogTitle',title);html('box',body);show('overlay');$('modal').scrollTop=0;document.body.style.overflow='hidden'}
function closeBox(){show('overlay',false);document.body.style.overflow='';html('box','')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBox()});
function findBox(){pick=[];box('통계 찾기','<div class="stack"><div class="row"><input class="grow" type="search" id="search" placeholder="발급, 할부, 휴면, 결제금액…" oninput="results()"><button onclick="ecoBox()">수집 현황</button></div><p>한 지표를 선택하거나 같은 주기·단위의 두 지표를 선택하세요.</p><div id="result" class="scroll"></div><div id="picked" class="help"></div><div class="bar"><button onclick="savedBox()">저장한 조회</button><button id="apply" class="primary" onclick="choose(pick.slice());closeBox()">조회하기</button></div></div>');results();$('search').focus()}
function results(){let q=$('search').value.trim().toLowerCase().replace(/거래액/g,'결제금액').replace(/이용액/g,'결제').split(/\s+/);
 visibleIds=keys(db).filter(k=>q.every(t=>(db[k].name+db[k].note+db[k].src+db[k].unit).toLowerCase().replace(/\s/g,'').includes(t)));
 html('result',visibleIds.map((id,i)=>{let s=db[id],a=pick.indexOf(id);return '<button class="choice '+(a>=0?'on':'')+'" onclick="selectId('+i+')"><span>'+esc(s.name)+'<small>'+esc(s.note)+' · '+esc(s.unit)+' · '+cycles[s.f]+' · '+codes(s)[0]+' ~ '+latest(s)+'</small></span><em>'+(a>=0?'선택 '+(a?'B':'A'):'＋')+'</em></button>'}).join('')||'<div class="msg">일치하는 지표가 없습니다. 수집 현황 또는 자료 관리에서 추가하세요.</div>');
 txt('picked',pick.map((k,i)=>(i?'B. ':'A. ')+db[k].name).join('　'));$('apply').disabled=!pick.length}
function selectId(i){let k=visibleIds[i],s=db[k],a=db[pick[0]];if(pick.includes(k))pick=pick.filter(x=>x!==k);else if(pick.length===2)return toast('먼저 선택한 지표 하나를 해제하세요.');else if(a&&(a.unit!==s.unit||a.f!==s.f))return toast('주기와 단위가 같은 지표만 비교할 수 있습니다.');else pick.push(k);results()}
function saveBox(){box('조회 저장','<div class="stack"><input id="sn" maxlength="65" placeholder="조회 이름"><p>지표, 계산 방식과 기간을 이 브라우저에 저장합니다. 최근 기간을 선택하면 새 자료가 들어올 때 함께 이동합니다.</p><button class="primary" onclick="saveQuery()">저장</button></div>');$('sn').value=active.map(x=>x.name).join(' · ')+' '+modeNames[cur.mode];$('sn').select()}
function saveQuery(){let name=$('sn').value.trim();if(!name)return toast('이름을 입력하세요.');saved=saved.filter(x=>x.name!==name);saved.unshift({name,cur:JSON.parse(JSON.stringify(cur))});let ok=put('saved',saved);closeBox();toast(ok?'조회 조건을 저장했습니다.':'현재 화면에서만 유지됩니다.')}
function savedBox(){box('저장한 조회','<div class="stack">'+(saved.map((x,i)=>'<div class="row"><button class="choice grow" onclick="loadQuery('+i+')"><span>'+esc(x.name)+'<small>'+esc(modeNames[x.cur.mode])+' · '+(x.cur.years===0?esc(x.cur.start+' ~ '+x.cur.end):x.cur.years>0?'최근 '+x.cur.years+'년':'전체 기간')+'</small></span></button><button class="plain" onclick="saved.splice('+i+',1);put(\'saved\',saved);savedBox()">삭제</button></div>').join('')||'<p>조회 화면의 ‘조회 저장’으로 자주 쓰는 조건을 보관하세요.</p>')+'<button onclick="findBox()">통계 찾기</button></div>')}
function loadQuery(i){if(!saved[i].cur.ids.every(id=>db[id]))return toast('저장한 지표가 없습니다. 자료를 다시 추가하세요.');cur=JSON.parse(JSON.stringify(saved[i].cur));closeBox();render()}
const enc=new TextEncoder(),dec=new TextDecoder();
function download(blob,name){let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function crc(bytes){let v=-1;for(let b of bytes){v^=b;for(let j=0;j<8;j++)v=(v>>>1)^((v&1)?0xedb88320:0)}return (v^-1)>>>0}
function zip(files){
 let parts=[],central=[],off=0,len=0;
 function bytes(...a){let t=[];for(let v of a)if(Array.isArray(v)){let n=v[0];t.push(n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255)}else t.push(v&255,(v>>>8)&255);return new Uint8Array(t)}
 for(let k in files){let name=enc.encode(k),b=enc.encode(files[k]),h=[20,0,0,0,33,[crc(b)],[b.length],[b.length],name.length,0],lh=bytes([0x04034b50],...h),ch=bytes([0x02014b50],20,...h,0,0,0,[0],[off]);parts.push(lh,name,b);central.push(ch,name);len+=ch.length+name.length;off+=lh.length+name.length+b.length}
 let n=keys(files).length;return new Blob([...parts,...central,bytes([0x06054b50],0,0,n,n,[len],[off],0)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}
const colName=i=>(i>=26?colName(Math.floor(i/26)-1):'')+String.fromCharCode(65+i%26);
function book(tables){
 let ns='http://schemas.openxmlformats.org/',xl=ns+'spreadsheetml/2006/main',r=ns+'officeDocument/2006/relationships',rels=ns+'package/2006/relationships',ty='application/vnd.openxmlformats-officedocument.spreadsheetml.',files={},names=keys(tables);
 files['[Content_Types].xml']='<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+ty+'sheet.main+xml"/>'+names.map((n,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="'+ty+'worksheet+xml"/>').join('')+'</Types>';
 files['_rels/.rels']='<Relationships xmlns="'+rels+'"><Relationship Id="rId1" Type="'+r+'/officeDocument" Target="xl/workbook.xml"/></Relationships>';
 files['xl/workbook.xml']='<workbook xmlns="'+xl+'" xmlns:r="'+r+'"><sheets>'+names.map((n,i)=>'<sheet name="'+esc(n)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>';
 files['xl/_rels/workbook.xml.rels']='<Relationships xmlns="'+rels+'">'+names.map((n,i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+r+'/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'</Relationships>';
 names.forEach((n,k)=>{let rows=tables[n];files['xl/worksheets/sheet'+(k+1)+'.xml']='<worksheet xmlns="'+xl+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>'+rows[0].map((v,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+(i===0?22:k===0?34:65)+'" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((arr,i)=>'<row r="'+(i+1)+'">'+arr.map((v,j)=>v==null?'':'<c r="'+colName(j)+(i+1)+'" '+(Number.isFinite(v)?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t>'+esc(v).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'')+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>'});
 return zip(files)
}
function exportBook(){let meta=[['항목','내용','원문'],['계산',modeNames[cur.mode],'전기·전년 동기 대비 변화율은 (현재/비교−1)×100'],...active.map(s=>[s.name,s.src+' · '+s.note,s.url||'']),...active.map((s,i)=>['직접 입력',keys(over[cur.ids[i]]||{}).join(', ')||'없음',''])];if(cur.ids.includes('dorm'))meta.push(...dormRefs.map(([t,u])=>['휴면카드',t,u]));download(book({'통계':sheet(),'출처':meta}),'카드시장_'+active[0].name.replace(/[^가-힣a-zA-Z0-9]/g,'')+'_'+last(chartRows).t+'.xlsx')}
async function unZip(buf){
 const v=new DataView(buf),u=i=>v.getUint16(i,true),l=i=>v.getUint32(i,true);let end=buf.byteLength-22;
 while(end>=0&&l(end)!==0x06054b50)end--;if(end<0)throw Error('올바른 xlsx 형식이 아닙니다.');
 let pos=l(end+16),files={},total=0;
 for(let i=0;i<u(end+10);i++){let name=dec.decode(new Uint8Array(buf,pos+46,u(pos+28))),size=l(pos+24),z=l(pos+20),loc=l(pos+42),alg=u(pos+10),start=loc+30+u(loc+26)+u(loc+28);
 if(/^xl\/(sharedStrings|worksheets\/sheet1)\.xml$/.test(name)){
 if((total+=size)>12000000)throw Error('첫 시트가 너무 큽니다. 필요한 행만 복사하세요.');
 let b=new Uint8Array(buf,start,z);
 if(alg===8){if(!window.DecompressionStream)throw Error('이 브라우저에서는 엑셀 표를 복사해 붙여넣으세요.');let reader=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),a=new Uint8Array(size),p=0;while(true){let {done,value}=await reader.read();if(done)break;a.set(value,p);p+=value.length}b=a}
 if(b.length!==size||crc(b)!==l(pos+16))throw Error('압축 파일을 확인하세요.');files[name]=dec.decode(b)}
 pos+=46+u(pos+28)+u(pos+30)+u(pos+32)}
 return files
}
async function xlsx(buf){let f=await unZip(buf),xml=s=>new DOMParser().parseFromString(s,'application/xml'),ss=Array.from(xml(f['xl/sharedStrings.xml']||'<sst/>').getElementsByTagName('si'),el=>el.textContent),sh=f['xl/worksheets/sheet1.xml'];if(!sh)throw Error('첫 시트를 찾지 못했습니다. 표를 복사해 붙여넣으세요.');
 return Array.from(xml(sh).getElementsByTagName('row'),row=>{let arr=[];for(let el of row.getElementsByTagName('c')){let j=0;for(let c of (el.getAttribute('r')||'').replace(/\d/g,''))j=j*26+c.charCodeAt(0)-64;if(j>200)continue;let t=el.getAttribute('t'),v=el.getElementsByTagName('v')[0],raw=v?v.textContent:'';arr[j?j-1:arr.length]=t==='s'?ss[+raw]:t==='inlineStr'?el.textContent:raw}return arr})}
function parse(text){let sep=text.includes('\t')?'\t':',',q=false,rows=[],row=[],s='';for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'){if(q&&text[i+1]==='"'){i++;s+=c}else q=!q}else if(!q&&(c===sep||c==='\n')){row.push(s.trim());s='';if(c==='\n'){rows.push(row);row=[]}}else if(c!=='\r')s+=c}row.push(s.trim());rows.push(row);return rows.filter(r=>r.some(x=>x))}
function norm(t){t=String(t||'').trim();if(/^\d{5}$/.test(t)&&+t>=30000&&+t<=80000)t=new Date((+t-25569)*86400000).toISOString().slice(0,7);
 t=t.replace(/^(\d{4})[.\/-](\d{1,2})[.\/-]\d{1,2}$/, '$1-$2').toUpperCase().replace(/\s+/g,'').replace(/년$/,'');let m=t.match(/^((?:19|20|21)\d{2})[년.\/-]?(?:Q([1-4])|([1-4])(?:Q|분기)|([01]?\d)월?\.?)?$/);
 if(!m)return '';return m[2]||m[3]?m[1]+'Q'+(m[2]||m[3]):m[4]?+m[4]>0&&+m[4]<13?m[1]+'-'+m[4].padStart(2,'0'):'':m[1]}
function num(s){let a=String(s==null?'':s).trim().replace(/,/g,'').replace(/%$/,'');return a!==''&&Number.isFinite(+a)?+a:null}
const tabs=t=>'<nav>'+['자료 추가','수집 현황','저장·백업'].map((x,i)=>'<button class="'+(t===i?'on':'')+'" onclick="'+['dataBox()','ecoBox()','manage()'][i]+'">'+x+'</button>').join('')+'</nav>';
function dataBox(){box('자료 관리',tabs(0)+'<div class="stack"><p>추가한 자료는 이 브라우저에만 저장합니다. 첫 열은 기간, 다음 열은 값입니다. 날짜가 가로로 나열된 표도 인식합니다. 첫 줄에 지표명과 단위를 적으면 여러 지표를 한 번에 추가할 수 있습니다. '+link(AURL,'협회 연도별 표')+'는 표 전체를 복사해 붙여넣으세요.</p><div class="bar"><input type="file" class="grow" accept=".xlsx,.csv,.tsv,.txt" id="file" onchange="readFile(this)"><button onclick="template()">양식 받기</button></div><textarea id="paste" placeholder="기간　　결제금액 (조 원)&#10;2025-01　　85.3&#10;2025-02　　82.7&#10;예시입니다. 엑셀에서 복사하거나 쉼표로 구분하세요."></textarea><div class="grid"><label>추가할 위치<select id="target" onchange="targetChanged()">'+opts([['','새 지표로 추가'],...keys(db).filter(k=>!db[k].eco&&!central.extra[k]).map(k=>[k,db[k].name+' · '+cycles[db[k].f]+' · '+db[k].unit])],'')+'</select></label><label>단위가 없는 열에 적용<input id="u" placeholder="만 장, 조 원, %" maxlength="14"></label></div><input id="src" maxlength="100" placeholder="출처 또는 자료명 (선택)"><details><summary>휴면카드 분기 공시를 가져오려면</summary><p>'+link(DURL,'협회 공시 열기')+' → 한 연도의 분기별 수·비중 표에서 기관명과 수치 8개 열을 복사하세요. 단위는 천 매, % 순서입니다. 전업 8개사가 모두 있으면 합계도 계산합니다. 일반 표는 기간을 2025Q1처럼 적으세요.</p><label>공시 연도 <input type="number" id="dy" min="2000" max="2100" value="'+new Date().getFullYear()+'"></label></details><button class="primary" onclick="previewInput()">미리보기</button><div id="preview"></div></div>')}
function targetChanged(){let q=db[$('target').value];$('u').disabled=!!q;$('u').value=q?q.unit:''}
function template(){download(book({'입력':[['기간','지표명 (단위)'],['','','']],'사용법':[['구분','입력 방법'],['기간','2025 / 2025Q1 / 2025-01 중 한 형식만 사용'],['값','숫자만 입력합니다. 여러 열에 각기 다른 지표를 넣어도 됩니다.'],['기존 자료 갱신','기간과 값 두 열만 사용하고 추가할 위치를 선택합니다.']]}),'통계_입력양식.xlsx')}
async function readFile(el){let f=el.files[0];if(!f)return;try{if(f.size>6e6)throw Error('6MB 이하의 파일을 선택하세요.');let buf=await f.arrayBuffer(),t;
 if(/\.xlsx$/i.test(f.name))t=(await xlsx(buf)).map(r=>r.join('\t')).join('\n');else{t=dec.decode(buf);if(t.includes('�'))t=new TextDecoder('euc-kr').decode(buf)}
 if($('paste')){$('paste').value=t;$('src').value=f.name;previewInput()}}catch(e){toast(e.message||'파일을 확인하세요.')}el.value=''}
function annualRows(rows){let a=[];for(let row of rows){let r=row.filter(x=>String(x).trim()!==''),m=String(r[0]).match(/^(20\d{2})년\s*12월$/);if(!m||+m[1]<2007||r.length!==8)continue;let n=r.slice(1).map(num);if(n.some(v=>v==null||v<=0)||Math.abs(n[2]-n[3]-n[4]-n[5])>3)continue;a.push([+m[1],...n])}return a}
function mergeYears(rows){let map=new Map(cache.map(r=>[r[0],r]));for(let r of rows)map.set(r[0],r);cache=[...map.values()].sort((a,b)=>a[0]-b[0]);rebuild()}
function dormData(rows,year){
 let by={},out=[];if(!(year>=2000&&year<=2100))throw Error('공시 연도를 확인하세요.');
 for(let row of rows){let n=row.findIndex(x=>/^(?:KB국민|국민|BC|비씨|삼성|롯데|신한|우리|하나|현대)(?:카드)?$/i.test(String(x).replace(/\s/g,'')));if(n<0)continue;
 let name=row[n].replace(/\s|카드/g,'').replace(/^KB/,'').replace(/^BC$/i,'비씨');let data={},pr={};for(let j=0;j<4;j++){let v=num(row[n+1+j*2]),b=num(row[n+2+j*2]),t=year+'Q'+(j+1);if(v==null||v===0)continue;if(v<0||v>10000||b!=null&&(b>100||b<0))throw Error('공시의 수·비중 열과 단위를 확인하세요.');data[t]=round(v/10);if(b!=null)pr[t]=b}
 if(!empty(data)){if(by[name])throw Error('한 연도의 기관별 표만 넣어주세요.');by[name]=data;for(let [type,vals,u] of [['수',data,'만 장'],['비중',pr,'%']])if(!empty(vals)){let title=name+'카드 휴면 '+type;out.push({id:'d_'+name+type,name:title,f:'Q',unit:u,data:vals,src:'여신금융협회 분기 공시 · 직접 입력',note:'전업사별 휴면 신용카드'})}}}
 let all={};for(let j=1;j<=4;j++){let t=year+'Q'+j,z=Object.values(by).map(r=>r[t]);if(z.length===8&&z.every(Number.isFinite))all[t]=round(z.reduce((a,b)=>a+b,0))}
 if(!empty(all))out.unshift({...db.dorm,id:'dorm',data:all});return out
}
let pending=null;
document.addEventListener('input',e=>{if(pending&&$('preview')&&['paste','u','target','src','dy','it','code','cycle','ename','key'].includes(e.target.id)){pending=null;html('preview','입력을 바꿨습니다. 다시 미리보기를 눌러주세요.')}});
function previewInput(){try{let rows=parse($('paste').value),yr=annualRows(rows),target=$('target').value;if(!rows.length)throw Error('먼저 표를 입력하세요.');
 if(yr.length){pending={yr};html('preview','<p>협회 연도별 자료 '+yr.length+'개 연도 · 발급 및 결제 지표를 다시 계산합니다.</p>'+grid([['연도','신용(천 장)','체크(천 장)'],...yr.map(r=>r.slice(0,3))])+'<button class="primary full" onclick="commit()">연도별 자료 반영</button>');return}
 let items=dormData(rows,+$('dy').value);
 if(!items.length){
 let hi=rows.findIndex(r=>r.slice(1).filter(v=>norm(v)).length>=2);
 if(hi>=0&&hi<5&&rows[hi].filter(v=>norm(v)).length>=Math.max(2,rows[hi].length-5)&&!norm(rows[0][0])&&!rows.slice(1).some(r=>norm(r[0]))){
  let top=rows[hi],ix=top.map((v,i)=>norm(v)?i:-1).filter(i=>i>=0),pre=ix[0],body=rows.slice(hi+1).filter(r=>ix.some(i=>num(r[i])!=null));
  if(pre>0&&body.length){let ui=top.slice(0,pre).findIndex(v=>v.includes('단위'));
  rows=[['기간',...body.map((r,j)=>(r.slice(0,pre).filter((v,i)=>i!==ui&&v).join(' · ')||'지표 '+(j+1))+(ui>=0&&r[ui]?' ('+r[ui]+')':''))],...ix.map(i=>[top[i],...body.map(r=>r[i]||'')])]}
 }
 let head=rows.shift(),count=head.length;while(count>1&&!head[count-1])count--;if(target&&count!==2)throw Error('기존 지표는 기간과 값 두 열만 입력하세요.');if(count<2||count>30||!rows.length||norm(head[0]))throw Error('첫 행에 열 제목을 포함하고 2~30열을 입력하세요.');
 for(let j=1;j<count;j++){let header=head[j],m=header.match(/^(.+?)\s*\(([^()]+)\)$/),name=(m?m[1]:header).trim(),data={},f='',u=m?m[2].trim():$('u').value.trim();if(!name||!u)throw Error('열 이름과 단위를 입력하세요.');
 for(let r of rows){if(r.length>count&&r.slice(count).some(v=>!!v))throw Error('열 수를 확인하세요. 쉼표가 포함된 숫자는 엑셀에서 복사하세요.');let v=num(r[j]),t=norm(r[0]);if(!r[j]||['-','—','..'].includes(r[j]))continue;if(!t||v==null)throw Error('기간 또는 숫자를 확인하세요. '+r[0]);if(data[t]!=null||f&&freq(t)!==f)throw Error('중복 기간 또는 서로 다른 주기가 있습니다.');f=freq(t);data[t]=v}
 if(empty(data))throw Error('수치가 없습니다.');let q=db[target];if(target==='dorm'&&Object.values(data).some(v=>v<0))throw Error('휴면카드 수는 음수가 될 수 없습니다.');if(q&&(q.unit!==u||q.f!==f))throw Error('선택한 지표의 주기나 단위와 다릅니다.');
 items.push({name:q?q.name:name,id:target||'u'+Date.now()+'_'+j,f,unit:u,data,src:$('src').value.trim()||'직접 입력',note:'가져온 자료'})}}
 offer(items)
 }catch(e){pending=null;html('preview','<div class="msg warn">'+esc(e.message)+'</div>')}}
function offer(items){pending={items};html('preview','<p>같은 기간의 기존 값은 새 값으로 바뀝니다. 출처·단위와 기간을 확인하세요.</p>'+grid([['지표','기간 수','최근 기간','최근 값','단위'],...items.map(q=>[q.name,codes(q).length,latest(q),q.data[latest(q)],q.unit])])+'<button class="primary full" onclick="commit()">이 브라우저에 적용</button>');$('preview').scrollIntoView({block:'nearest'})}
function commit(){if(!pending)return;let {yr,items}=pending;if(yr){hist.manual=[...(hist.manual||[]),...yr];mergeYears(yr);put('hist',hist)}else{for(let s of items){let id=s.id;if(db[id]&&!custom[id])over[id]={...over[id],...s.data};else custom[id]={...s,data:{...(custom[id]||{}).data,...s.data}}}put('custom',custom);put('over',over);rebuild();cur={ids:[items[0].id],mode:'raw',years:-1}}
 pending=null;closeBox();render();status();toast('자료를 반영했습니다.')}

const repo='https://github.com/yun1yun1/card-market';
function status(){
 const stale=Object.values(central.status).filter(x=>x!=='확인').length;
 txt('state',(central.at?'저장본 · '+central.at+' KST':'초기 수록 자료')+(central.preview?' · ECOS 샘플':'')+(stale?' · '+stale+'개 출처 확인 필요':'')+(!empty(over)||hist.manual?' · 개인 입력 포함':''));
 if(!storeOK){show('alert');txt('alert','이 브라우저에서는 개인 설정을 저장할 수 없습니다.')}
}
function refresh(){window.open(repo+'#readme','_blank','noopener,noreferrer')}
function ecoBox(){
 box('자료 관리',tabs(1)+'<div class="stack"><p>이 파일은 내려받은 시점의 자료입니다. '+link(repo+'#readme','GitHub 최신 요약')+'에서 새 파일을 받을 수 있습니다.</p>'+grid([['출처','이번 수집','마지막 성공(KST)'],...Object.entries(central.status).map(([k,v])=>[k,v,central.success[k]||'—'])])+'<p>ECOS 항목을 추가하려면 '+link(repo+'/blob/main/GUIDE.md','설정 안내')+'를 참고하세요. 개인용 자료는 자료 추가에서 입력할 수 있습니다.</p></div>')
}
function guide(){
 box('사용법','<div class="stack"><p>상단 지표를 선택한 뒤 기간과 계산 방식을 바꾸세요. 통계 찾기에서 주기와 단위가 같은 두 지표를 비교할 수 있습니다.</p><p>자료가 없는 기간은 비워 둡니다. 표에서 출처와 집계 범위를 확인하세요. 개인 입력과 조회 조건은 이 브라우저에 저장되므로 파일을 교체하기 전 자료 관리에서 백업하세요.</p><button onclick="ecoBox()">수집 결과 보기</button></div>')
}
let owned=[];
function manage(){owned=keys(custom);box('자료 관리',tabs(2)+'<div class="stack"><p>이 브라우저에서 추가한 자료와 화면 설정을 백업합니다. 직접 입력한 값은 원자료보다 우선합니다.</p><h3>첫 화면에 표시할 지표</h3>'+bases.map((k,i)=>'<label>'+db[k].name+'<select class="full" onchange="pin('+i+',this.value)">'+opts([['','기본 · '+db[k].name],...Array.from(new Set([...owned,...keys(central.extra),'issue','pay'])).map(id=>[id,db[id].name+' · '+cycles[db[id].f]])],pins[i]||'')+'</select></label>').join('')+
 '<div class="row"><button onclick="backup()">전체 백업</button><button onclick="$(\'restore\').click()">백업 불러오기</button><input hidden type="file" id="restore" accept=".json" onchange="restoreFile(this)"></div><p>백업에는 추가한 데이터와 저장한 조회가 들어갑니다. 인증키는 제외됩니다.</p>'+
 (owned.length?'<h3>추가한 지표</h3>'+owned.map((id,i)=>'<div class="bar"><span>'+esc(custom[id].name)+'</span><button class="plain" onclick="removeOne('+i+')">삭제</button></div>').join(''):'')+(!empty(over)||hist.manual?'<button onclick="clearOverrides()">기본 지표에 직접 입력한 값 초기화</button>':'')+'</div>')}
function pin(i,v){if(v)pins[i]=v;else delete pins[i];put('pins',pins);home(i)}
function removeOne(i){let id=owned[i];if(!confirm('추가한 지표를 삭제할까요?'))return;delete custom[id];for(let k in pins)if(pins[k]===id)delete pins[k];put('pins',pins);put('custom',custom);rebuild();render();manage()}
function clearOverrides(){if(!confirm('기본 지표에 직접 입력한 모든 값을 지울까요?'))return;over={};delete hist.manual;put('hist',hist);put('over',over);cache=central.annual.slice();rebuild();render();manage();status()}
function backup(){download(new Blob([JSON.stringify({v:3,cache,custom,over,saved,pins,hist})],{type:'application/json'}),'앳원스_통계백업.json')}
async function restoreFile(el){try{let file=el.files[0];if(!file||file.size>5e6)throw Error();let b=JSON.parse(await file.text(),(k,v)=>['constructor','__proto__','prototype'].includes(k)?undefined:v);
 const valid=(d,f)=>d&&!empty(d)&&keys(d).every(t=>norm(t)===t&&freq(t)===f&&Number.isFinite(d[t]));
 if(b.v!==3||!Array.isArray(b.cache)||!b.cache.length||!b.cache.every(r=>r.length===8&&r.every(Number.isFinite)&&r[0]>=2007&&r[0]<2200)||!b.hist)throw Error();
 for(let [k,s] of Object.entries(b.custom)){if(!/^(?:u\d+_\d+|d_[가-힣]+|e[\w~.+*-]+)$/.test(k)||!valid(s.data,s.f)||typeof s.name!=='string'||typeof s.unit!=='string'||s.url&&s.url!==EURL)throw Error();if(s.eco)s.url=EURL}
 for(let [k,d] of Object.entries(b.over))if(!['half','d_국민수','d_국민비중','d_하나수','d_하나비중',...blocks.map(r=>r[0]),'dorm'].includes(k)||!valid(d,k==='dorm'||k.startsWith('d_')?'Q':'A'))throw Error();
 if(b.hist.manual&&(!Array.isArray(b.hist.manual)||!b.hist.manual.every(r=>Array.isArray(r)&&r.length===8&&r.every(Number.isFinite))))throw Error();if(!keys(b.pins).every(i=>['0','1','2'].includes(i)&&(Object.hasOwnProperty.call(b.custom,b.pins[i])||Object.hasOwnProperty.call(central.extra,b.pins[i])||['issue','pay'].includes(b.pins[i])))||!b.saved.every(x=>x.cur.ids.length>=1&&x.cur.ids.length<=2&&x.cur.ids.every(k=>typeof k==='string'&&(!Object.prototype.hasOwnProperty.call(Object.prototype,k)))&&[-1,0,1,3,5,10].includes(x.cur.years)&&keys(modeNames).includes(x.cur.mode)))throw Error();
 if(!confirm('현재 자료와 조회 조건을 백업 파일의 내용으로 교체할까요?'))return;
 ({cache,custom,over,saved,pins,hist}=b);for(let k of ['cache','custom','over','saved','pins','hist'])put(k==='cache'?'annual':k,b[k]);cache=central.annual.slice();if(hist.manual)mergeYears(hist.manual);rebuild();home(1);status();closeBox();toast('복원을 마쳤습니다.')}catch(e){toast('이 도구로 만든 백업 파일인지 확인하세요.')}}

if(hist.manual)mergeYears(hist.manual);
rebuild();home(1);status();show('staticView',false);requestAnimationFrame(()=>plot());window.addEventListener('resize',()=>{if(chartRows.length)plot()});
</script></body></html>
