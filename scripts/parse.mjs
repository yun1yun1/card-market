function val_(x){let s=String(x==null?'':x).replace(/[,\s]/g,'').replace(/%$/,'');return s!==''&&Number.isFinite(+s)?+s:null;}
function tables_(html){
  return (html.match(/<table\b[^>]*>[\s\S]*?<\/table>/gi)||[]).map(table=>
    (table.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)||[]).map(row=>
      (row.match(/<t[dh]\b[^>]*>[\s\S]*?<\/t[dh]>/gi)||[]).map(cell=>
        cell.replace(/<[^>]*>/g,'').replace(/&nbsp;|&#160;/gi,' ').trim())));
}
function annualOk_(r){
  return Number.isInteger(r[0])&&r[0]>=2007&&r[0]<2200&&r.length===8&&r.slice(1).every(x=>Number.isFinite(x)&&x>0)
    &&Math.abs(r[3]-r[4]-r[5]-r[6])<=3;
}
function quarterKeys_(r){
  const keys=[];
  for(const cell of r){
    const m=/(20\d\d)\s*년\s*([1-4])\s*(?:\/\s*4|분기)/.exec(cell);
    if(m)keys.push(m[1]+'Q'+m[2]);
  }
  return keys;
}
function parseIssue_(html,kb){
  const out={};
  for(const table of tables_(html)){
    let times=[];
    for(const r of table){
      const qs=quarterKeys_(r);
      if(qs.length>=2){times=qs;continue;}
      if(times.length<2||!table.some(t=>t.join('').includes('비중')))continue;
      const vals=r.slice(-times.length*2).map(val_);
      if(vals.length!==times.length*2||kb&&!r.join('').includes('국민'))continue;
      times.forEach((t,i)=>{
        const n=vals[i*2],p=vals[i*2+1];
        if(n>=(kb?100:100000)&&n<=(kb?10000:10000000)&&p!==null&&p>0&&p<100)out[t]=[n/(kb?10:10000),p];
      });
    }
  }
  if(Object.keys(out).length<2)throw Error('공시 표의 분기·단위 확인 필요');
  return out;
}
function parseEight_(html){
  const out={};
  if(!/휴면/.test(html)||!/천\s*매/.test(html))return out;
  const yearMatch=html.match(/<option\b[^>]*\bselected\b[^>]*>\s*(20\d\d)\s*년?\s*<\/option>/gi)||[];
  for(const table of tables_(html)){
    const text=table.flat().join(' ');
    if(!/비중/.test(text)||!/1\s*\/\s*4/.test(text)||!/4\s*\/\s*4/.test(text))continue;
    let times=table.map(quarterKeys_).find(q=>q.length===4);
    if(!times&&yearMatch.length===1){
      const y=yearMatch[0].split('>')[1].match(/20\d\d/)[0];
      times=[1,2,3,4].map(q=>y+'Q'+q);
    }
    if(!times||new Set(times).size!==4)continue;
    const issuers={};
    for(const r of table){
      const name=String(r[0]).replace(/\s|카드/g,'').replace(/^KB/,'').replace(/^BC$/i,'비씨');
      if(!/^(국민|비씨|삼성|신한|우리|하나|롯데|현대)$/.test(name)||r.length!==9)continue;
      if(issuers[name])throw Error('중복 카드사 확인 필요');
      issuers[name]=r.slice(1).map(val_);
    }
    if(Object.keys(issuers).length!==8)continue;
    times.forEach((t,i)=>{
      const all=Object.values(issuers);
      if(all.every(v=>v[2*i]>0&&v[2*i]<=10000&&v[2*i+1]>0&&v[2*i+1]<100))
        out[t]=[all.reduce((sum,v)=>sum+v[2*i],0)/10];
    });
  }
  return out;
}
function checkCode_(code){
  if(!/^\d{3}[A-Z]\d{3}$/.test(code))throw Error('통계표 코드를 확인하세요.');
}
function validate_(c){
  checkCode_(c.code);
  if(!/^(A|Q|M)$/.test(c.f)||!/^[-\w.*+]{1,40}(\/[-\w.*+]{1,40}){0,3}$/.test(c.it)||c.it.split('/').some(v=>/^\.+$/.test(v)))
    throw Error('주기 또는 항목 코드를 확인하세요.');
}
function period_(t,f){
  t=String(t).trim();
  if(f==='M'&&/^\d{4}(0[1-9]|1[012])$/.test(t))t=t.slice(0,4)+'-'+t.slice(4);
  return (f==='M'&&/^\d{4}-(0[1-9]|1[012])$/.test(t)||f==='Q'&&/^\d{4}Q[1-4]$/.test(t)||f==='A'&&/^\d{4}$/.test(t))?t:'';
}
function ecoId_(c){return 'e'+[c.code,c.f,c.it].join('_').replace(/\//g,'~');}
function parseAnnual(page,old){
  const map=new Map();
  if(old.some(r=>!annualOk_(r))||new Set(old.map(r=>r[0])).size!==old.length)throw Error('연간통계의 기존 행 확인 필요');
  const last=Math.max(2025,...old.map(r=>r[0]));
  if(!/현금서비스/.test(page)||!/할부/.test(page)||!/체크/.test(page))throw Error('연도별 표 구조 변경');
  for(const row of tables_(page).flat()){
    const cells=row.filter(Boolean),m=/^(20\d{2})년\s*12월$/.exec(cells[0]);
    if(!m||+m[1]<2007)continue;
    const r=[+m[1],...cells.slice(1).map(val_)];
    if(!annualOk_(r)||map.has(r[0])||r[0]>=new Date().getUTCFullYear()+1)throw Error('연도별 값 또는 중복 확인 필요');
    map.set(r[0],r);
  }
  if(map.size<3||!map.has(last))throw Error('연도별 표 또는 최근 기준 연도 미확인');
  for(const r of old)if(!map.has(r[0]))map.set(r[0],r);
  const sorted=Array.from(map.values()).sort((a,b)=>a[0]-b[0]);
  return sorted;
}
export {parseAnnual,parseIssue_ as parseIssuer,parseEight_ as parseEight,annualOk_ as annualOK,val_ as number,validate_ as validate,period_ as period,ecoId_ as id};
