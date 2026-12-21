const escapeText = value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function panel(column,title,unit,series){
  const keys=Object.keys(series).sort().slice(-12);
  const values=keys.map(k=>series[k]),min=Math.min(...values),max=Math.max(...values);
  // Reserve horizontal space for gaps, and never connect missing periods.
  const serial=t=>t.includes('Q')?+t.slice(0,4)*4+Number(t.at(-1)):t.includes('-')?+t.slice(0,4)*12+Number(t.slice(-2)):Number(t);
  const start=serial(keys[0]),span=serial(keys.at(-1))-start;
  const points=keys.map((t,i)=>[22+254*(span?(serial(t)-start)/span:1),max===min?119:147-55*(values[i]-min)/(max-min)]);
  const line=points.map(([x,y],i)=>(i&&serial(keys[i])-serial(keys[i-1])===1?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ');
  const dots=points.map(([x,y],i)=>'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(i===points.length-1?4:2.6)+'" fill="#00776b"/>').join('');
  const fmt=values.at(-1).toLocaleString('ko-KR',{maximumFractionDigits:3});
  return `<g transform="translate(${column*310+1} 1)">
   <rect width="298" height="194" rx="12" fill="#ffffff" stroke="#d4e0e6"/>
   <text x="20" y="31" font-size="16" font-weight="600">${escapeText(title)}</text>
   <text x="20" y="68" font-size="28" font-weight="bold">${fmt}<tspan font-size="15"> ${escapeText(unit)}</tspan></text>
   <path d="M22 92H276 M22 120H276 M22 148H276" stroke="#e8eff2"/>
   <path d="${line}" fill="none" stroke="#00776b" stroke-width="2.5" stroke-linejoin="round"/>${dots}
   <g font-size="13" fill="#4e6879"><text x="20" y="178">${span?escapeText(keys[0]):''}</text>
   <text x="278" y="178" text-anchor="end">${escapeText(keys.at(-1))}</text></g>
  </g>`;
}
export function overview(d){
  const annual=fn=>Object.fromEntries(d.annual.map(r=>[r[0],fn(r)]));
  const issue=d.extra['e601Y003_M_300000~00'],amount=d.extra['e601Y003_M_200000~00'];
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 196" width="920" height="196" role="img" aria-label="발급 장수, 이용금액, 휴면카드 추이" font-family="Malgun Gothic,Apple SD Gothic Neo,sans-serif" fill="#172638">'+
   (issue?panel(0,'신용카드 발급 장수',issue.unit,issue.data):panel(0,'신용·체크 발급 장수','만 장',annual(r=>(r[1]+r[2])/10)))+
   (amount?panel(1,'신용카드 전체 이용금액',amount.unit,amount.data):panel(1,'신용·체크 결제금액','조 원',annual(r=>(r[4]+r[5]+r[7])/1000)))+
   panel(2,'휴면 신용카드 · 전업 8개사','만 장',d.quarters.dorm)+'</svg>';
}
