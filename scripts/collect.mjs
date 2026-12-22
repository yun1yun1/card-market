import {parseAnnual,parseIssuer,parseEight,number,validate,period,id} from './parse.mjs';
export const urls={
 '연간 실적':'https://www.crefia.or.kr/portal/infocenter/statistics/creditcardResultUpdateView.xx',
 '휴면 8개사':'https://gongsi.crefia.or.kr/portal/creditcard/creditcardDisclosureDetail10',
 'KB국민카드':'https://card.kbcard.com/SVC/DVIEW/HSHMCXCRSZZC0010',
 '하나카드':'https://www.hanacard.co.kr/OKP00102500N.web?mID=OKP00102500N&schID=kcd',
 ECOS:'https://ecos.bok.or.kr/api/'
};
export function validateConfig(series){
 if(!Array.isArray(series)||series.length>30)throw Error('설정 항목 수를 확인하세요.');
 const seen=new Set(),names=new Set();
 for(const c of series){
   validate(c);
   if(!/^[가-힣A-Za-z0-9 ·().%+-]{1,60}$/.test(c.name)||!c.name||seen.has(id(c))||names.has(c.name)
     ||(c.scale!==undefined&&(!Number.isFinite(c.scale)||c.scale<=0||!c.unit||!c.display)))throw Error('지표 설정 오류');
   seen.add(id(c));names.add(c.name);
 }
}
export function parseEcos(c,response){
 const {row:rows,list_total_count:total}=response.StatisticSearch||{};
 if(!rows?.length||Number(total)!==rows.length)throw Error('ECOS 응답 누락');
 const data={},unit=rows[0].UNIT_NAME?.trim();
 for(const row of rows){
   const items=[1,2,3,4].map(i=>row['ITEM_CODE'+i]).filter(Boolean).join('/');
   const t=period(row.TIME,c.f),n=number(row.DATA_VALUE);
   if(!unit||(c.unit&&c.unit!==unit)||row.STAT_CODE!==c.code||items!==c.it||row.UNIT_NAME.trim()!==unit
      ||!t||t in data||n===null)throw Error('항목·기간·단위 확인 필요');
   data[t]=n/(c.scale||1);
 }
 return {name:c.name,unit:c.display||unit,f:c.f,data,src:'한국은행 ECOS '+c.code+' · '+c.it,url:urls.ECOS,note:rows[0].STAT_NAME+' · '+[1,2,3,4].map(i=>rows[0]['ITEM_NAME'+i]).filter(Boolean).join(' · ')};
}
const latest=obj=>Object.keys(obj).sort().at(-1);
export function merge(old={},next){
 if(!latest(next)||latest(next)<latest(old))throw Error('자료 기준일 확인 필요');
 return {...old,...next};
}
async function request(url,api=false){
 const res=await fetch(url,{signal:AbortSignal.timeout(18000),redirect:api?'error':'follow'});
 if(!res.ok)throw Error('연결 실패');
 const bytes=await res.arrayBuffer();
 const encoding=/euc-kr|ks_c_5601|949/i.test(res.headers.get('content-type')||'')?'euc-kr':'utf-8';
 return new TextDecoder(encoding).decode(bytes);
}
function endpoint(c,key,at){
 // Public preview is confined to a single request for at most ten recent periods.
 const y=Number(at.slice(0,4)),m=Number(at.slice(5,7)),freq={M:12,Q:4,A:1}[c.f];
 const end=y*freq+Math.floor((m-1)*freq/12);
 function fmt(v){
   return String(Math.floor(v/freq))+(freq===1?'':freq===4?'Q'+(v%4+1):String(v%12+1).padStart(2,'0'));
 }
 const args=[c.code,c.f,fmt(key?(y-10)*freq:end-9),fmt(end),...c.it.split('/')];
 return urls.ECOS+'StatisticSearch/'+(key||'sample')+'/json/kr/1/'+(key?1000:10)+'/'+args.join('/')+'/';
}
export async function collect(d,series,at,key,read=request,log=console.log){
 validateConfig(series);
 d.at=at;d.status={};d.preview=!key;
 const q=d.quarters, extra={};
 async function check(label,fn){
   try{
     await fn(); d.success[label]=at;d.status[label]='확인';
     log('RESULT',label,'확인');
   }catch(e){
     const why=['UND_ERR_CONNECT_TIMEOUT','ETIMEDOUT','ECONNRESET','ENOTFOUND'].includes(e.cause?.code)?'연결 실패':e.name==='TimeoutError'?'시간 초과':'수치·응답 확인 필요';
     d.status[label]=d.success[label]||!label.startsWith('ECOS ')?'기존 값 유지':'자료 없음';
     log('::warning::'+label+' · '+why+' · '+d.status[label]);
   }
 }
 const sources=Object.keys(urls).slice(0,4).map((label,i)=>check(label,async()=>{
   const page=await read(urls[label]);
   if(i===0){d.annual=parseAnnual(page,d.annual);return;}
   const rows=i===1?parseEight(page):parseIssuer(page,i===2);
   const values=col=>Object.fromEntries(Object.entries(rows).map(([t,v])=>[t,v[col]]));
   if(i===1){
     const observed=values(0);
     q.dorm=merge(q.dorm,observed);
     // Only quarters read from all eight issuers supersede press citations.
     d.dormOfficial=[...new Set([...(d.dormOfficial||[]),...Object.keys(observed)])].sort();
     return;
   }
   const bank=i===2?'국민':'하나',n='d_'+bank+'수',p='d_'+bank+'비중';
   const counts=merge(q[n],values(0)),ratios=merge(q[p],values(1));
   q[n]=counts;q[p]=ratios;
 }));
 for(const c of series){
   const k=id(c),old=d.extra[k];
   if(old)extra[k]=old;
   await check('ECOS '+c.name,async()=>{
     const result=parseEcos(c,JSON.parse(await read(endpoint(c,key,at),true)));
     if(old&&old.unit!==result.unit)throw Error('단위 변경');
     result.data=merge(old?.data,result.data);
     extra[k]=result;
   });
 }
 await Promise.all(sources);
 d.extra=extra;
 return d;
}
