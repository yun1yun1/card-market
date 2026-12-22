let lastCheck=0,busy=false;
function status(){
 const latestChange=central.history[0]?.changedAt;
 txt('stamp',latestChange?'업데이트 '+latestChange:'최근 수집 '+central.at);
 if(!$('overlay').hidden)historyContent();
}
function historyContent(){
 const names={'ECOS 신용카드 전체 이용금액':'ECOS 이용금액','ECOS 신용카드 전체 이용건수':'ECOS 이용건수','ECOS 신용카드 발급 장수':'ECOS 발급 장수','연간 실적':'여신금융협회 연간 실적','휴면 8개사':'여신금융협회 휴면 8개사'};
 const short=k=>esc(names[k]||k);
 const namesOf=items=>items.map(short).join(', ')||'없음';
 html('historyBody','<p>자료가 마지막으로 바뀐 시각과 수집을 시도한 시각을 구분합니다. 모두 한국 시간입니다.</p>'+
 '<p><b>마지막 자료 변경　'+esc(central.history[0]?.changedAt||'기록 없음')+'</b><br>최근 수집 시도　'+esc(central.at)+'</p>'+
 '<h3>출처별 수집 상태</h3><div class="scroll"><table><thead><tr><th>출처</th><th>최근 결과</th><th>마지막 성공</th></tr></thead><tbody>'+
 keys(central.status).map(k=>'<tr><td>'+short(k)+'</td><td>'+esc(central.status[k])+'</td><td>'+esc(central.success[k]||'기록 없음')+'</td></tr>').join('')+
 '</tbody></table></div><h3>최근 수집 이력</h3>'+central.history.map((e,i)=>'<details '+(i===0?'open':'')+'><summary>'+esc(e.at)+'<span>'+(e.changed.length?'변경 '+e.changed.length+'건':'변경 없음')+' · 확인 '+e.checked.length+'건 · 기존 값 유지 '+e.kept.length+'건</span></summary><p>변경　'+namesOf(e.changed)+'</p><p>확인　'+namesOf(e.checked)+'</p><p>기존 값 유지　'+namesOf(e.kept)+'</p></details>').join('')+
 '<p>매일 오전 9시 17분에 수집을 시도합니다. 새로고침은 게시된 최신 자료를 확인합니다. 수집 이력은 최근 30회까지 표시합니다.</p>');
}
function openHistory(){
 historyContent();show('overlay');document.body.style.overflow='hidden';
 $('history').scrollTop=0;$('closeHistory').focus();
}
function closeHistory(){show('overlay',false);document.body.style.overflow='';$('historyButton').focus()}
document.addEventListener('keydown',e=>{
 if($('overlay').hidden)return;
 if(e.key==='Escape')closeHistory();
 if(e.key==='Tab'){
   const focus=Array.from($('history').querySelectorAll('button,summary'));
   if(e.shiftKey&&document.activeElement===focus[0]){last(focus).focus();e.preventDefault()}
   else if(!e.shiftKey&&document.activeElement===last(focus)){focus[0].focus();e.preventDefault()}
 }
});
async function refresh(manual=false){
 if(busy)return;
 busy=true;lastCheck=Date.now();$('sync').disabled=true;
 const request=new AbortController(),timer=setTimeout(()=>request.abort(),12000);
 try{
   const response=await fetch('./latest.json',{cache:'no-store',credentials:'omit',redirect:'error',signal:request.signal});
   if(!response.ok)throw Error();
   const next=await response.json();
   if(!next.at||!keys(central.payments).every(k=>next.payments?.[k])||!next.history?.length||!Array.isArray(next.annual)||!next.annual.length||!next.status||!next.extra||!next.success||
     !keys(central.quarters).every(k=>next.quarters[k]&&keys(next.quarters[k]).length))throw Error();
   show('network',false);
   if(next.at>central.at){
     Object.assign(central,next);rebuild();render();
     if(manual)toast('최신 게시 자료를 반영했습니다.');
   }else if(manual)toast('현재 게시된 최신 자료입니다.');
 }catch{
   txt('network','연결에 실패해 이전에 게시된 자료를 표시합니다.');show('network');
 }finally{
   clearTimeout(timer);busy=false;$('sync').disabled=false;
 }
}
function startLiveUpdates(){
 const check=()=>{if(!document.hidden&&Date.now()-lastCheck>=15*60*1000)refresh()};
 refresh();setInterval(check,15*60*1000);document.addEventListener('visibilitychange',check);
}
rebuild();show('workspace');render();show('fallback',false);
window.addEventListener('resize',()=>{choosePanel();plot()});
startLiveUpdates();
