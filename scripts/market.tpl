<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src data: blob:; object-src 'none'; base-uri 'none'; form-action 'none'">
<link rel="icon" href="data:,">
<title>지급결제 통계</title>
<style><!--STYLE--></style>
</head>
<body>
<main>
<header>
 <h1><svg viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#006d62"/><path stroke="#fff" stroke-linecap="round" stroke-width="3" d="M10 23v-5m7 5V11m7 12v-9"/></svg>지급결제 통계</h1>
 <div class="line">
  <button id="historyButton" onclick="openHistory()" aria-haspopup="dialog" title="최근 수집 및 데이터 변경 이력"><span id="stamp"></span><svg viewBox="0 0 20 20"><path d="m5 8 5 5 5-5"/></svg></button>
  <button id="sync" title="최신 게시 자료 새로고침" aria-label="최신 게시 자료 새로고침" onclick="refresh(true)"><svg viewBox="0 0 24 24"><path d="M20 4v6h-6M4 20v-6h6M5 8a8 8 0 0 1 14.5 1M19 16a8 8 0 0 1-14.5-1"/></svg></button>
 </div>
</header>
<div id="fallback"><!--OVERVIEW--><p>상세 차트와 저장 기능은 자바스크립트가 켜진 브라우저에서 사용할 수 있습니다.</p></div>
<div id="workspace" hidden>
 <div id="network" hidden role="status"></div>
 <div class="bar topline"><nav id="topics" aria-label="통계 구분"></nav><button id="compare" onclick="toggleCompare()"></button></div>
 <div class="bar filters" id="filters">
  <div id="categories" aria-label="지표 유형"></div>
  <div class="line split"><select id="breakdown" aria-label="세부 분류" onchange="changeGroup(+this.value)"></select><select id="institution" aria-label="금융기관 구분" onchange="changeOrg(this.value)"><option value="00">기관 전체</option><option value="10">은행계</option><option value="20">비은행계</option></select></div>
 </div>
 <div id="pickHelp" hidden></div>
 <div id="metrics" aria-label="지표 선택"></div>
 <section id="panel">
  <div class="bar heading"><div><h2 id="title"></h2><div id="span"></div></div>
   <div class="line actions">
    <button onclick="saveExcel()" id="excel"><svg viewBox="0 0 20 20"><path d="M3 2h14v16H3zM3 7h14M3 12h14M8 7v11"/></svg>엑셀 저장</button>
    <button onclick="savePng()" id="png"><svg viewBox="0 0 20 20"><rect x="2" y="3" width="16" height="14" rx="2"/><circle cx="7" cy="8" r="1.3"/><path d="m3 15 4-4 3 3 4-5 4 5"/></svg>이미지 저장</button>
   </div>
  </div>
  <div class="bar controls"><div class="seg" id="mode" aria-label="표시 방식"></div><div class="seg" id="period" aria-label="기간"></div></div>
  <div id="range" hidden></div>
  <div class="bar" id="legends"></div>
  <div id="chart"><svg id="plot" role="img"></svg><div id="tip" hidden></div></div>
  <div id="sources"></div>
  <details id="observations"><summary>기간별 수치 및 출처</summary><div class="scroll" id="table"></div></details>
 </section>
 <section id="issuers" hidden></section>
</div>
</main>
<div id="overlay" hidden onclick="if(event.target===this)closeHistory()">
<section id="history" role="dialog" aria-modal="true" aria-labelledby="historyTitle" tabindex="-1">
<div class="bar"><h2 id="historyTitle">업데이트 이력</h2><button id="closeHistory" onclick="closeHistory()" aria-label="닫기">✕</button></div>
<div id="historyBody"></div>
</section></div>
<div id="toast" hidden role="status"></div>
<script>
'use strict';
const central=/*SNAPSHOT*/;
/*LOGIC*/
</script></body></html>
