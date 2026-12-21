let lastCheck=0,networkIssue=false;
function status(){
 const stale=Object.values(central.status).filter(x=>x!=='확인').length;
 txt('state',(central.at?'수집 시도 '+central.at+' KST':'초기 수록 자료')+(central.preview?' · ECOS 샘플':'')+(stale?' · '+stale+'개 출처 확인 필요':'')+(!empty(over)||hist.manual?' · 개인 입력 포함':'')+(networkIssue?' · 연결 실패, 이전 자료 표시 중':''));
 if(!storeOK){show('alert');txt('alert','이 브라우저에서는 개인 설정을 저장할 수 없습니다.')}
}
function ecoBox(){
 box('자료 관리',tabs(1)+'<div class="stack"><p>매일 오전 9시 17분에 수집을 시도합니다. 실제 기준일은 지표마다 다릅니다.</p>'+grid([['출처','이번 수집','마지막 성공(KST)'],...Object.entries(central.status).map(([k,v])=>[k,v,central.success[k]||'—'])])+'<p>외부 자료는 자료 추가에서 입력하세요. 개인 입력은 이 브라우저에만 저장됩니다.</p></div>')
}
async function refresh(manual=false){
 if(busy)return;
 busy=true;lastCheck=Date.now();
 const request=new AbortController(),timer=setTimeout(()=>request.abort(),12000);
 $('sync').disabled=true;
 try{
   const response=await fetch('./latest.json',{cache:'no-store',credentials:'omit',redirect:'error',signal:request.signal});
   if(!response.ok)throw Error();
   const next=await response.json();
   if(!next.at||!Array.isArray(next.annual)||!next.annual.length||!next.status||!next.extra||!next.success||
     !keys(central.quarters).every(k=>next.quarters[k]&&keys(next.quarters[k]).length))throw Error();
   networkIssue=false;
   if(next.at>central.at){
     Object.assign(central,next);
     cache=central.annual.slice();
     bases=monthly.every(k=>central.extra[k])?[...monthly,'dorm']:['issue','pay','dorm'];
     if(hist.manual)mergeYears(hist.manual);else rebuild();
     render();
     toast('새 통계를 반영했습니다.');
   }else if(manual)toast('현재 게시된 자료와 같습니다.');
 }catch{
   networkIssue=true;
   if(manual)toast('새 자료를 확인하지 못해 기존 자료를 표시합니다.');
 }finally{
   clearTimeout(timer);busy=false;$('sync').disabled=false;status();
 }
}
function startLiveUpdates(){
 const check=()=>{if(!document.hidden&&Date.now()-lastCheck>=15*60*1000)refresh()};
 refresh();
 setInterval(check,15*60*1000);
 document.addEventListener('visibilitychange',check);
}
