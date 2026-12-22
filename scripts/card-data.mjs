import {period,number} from './parse.mjs';
const cardItems=['100000','101000','101010','101020','101030','102000','200000','201000','201010','201020','201030','202000','300000','301000','302000'];
const itemUnits={1:'천건',2:'백만원',3:'천장'};
export function cards(rows,f){
 const out={};
 for(const r of rows){
   const code=r.ITEM_CODE1,org=r.ITEM_CODE2,t=period(r.TIME,f),v=number(r.DATA_VALUE);
   if(!cardItems.includes(code)||!['00','10','20'].includes(org)||r.STAT_CODE!=='601Y003'||r.ITEM_CODE3||
      !t||v==null||v<0||r.UNIT_NAME.trim()!==itemUnits[code[0]])throw Error('Invalid credit card series');
   const line=(out[code+'_'+org]??={});
   if(t in line)throw Error('Duplicate card observation');
   line[t]=v;
 }
 if(Object.keys(out).length!==45)throw Error('Missing series');
 const dates=Object.keys(out['100000_00']).sort();
 for(const line of Object.values(out)){
   if(Object.keys(line).length!==dates.length||dates.some(t=>!(t in line)))throw Error('Missing card observation');
 }
 return out;
}
async function request(path,key){
 const res=await fetch('https://ecos.bok.or.kr/api/StatisticSearch/'+key+'/json/kr/1/10000/'+path+'/',{redirect:'error',signal:AbortSignal.timeout(45000)});
 if(!res.ok)throw Error('ECOS request failed');
 const info=(await res.json()).StatisticSearch;
 if(!info?.row?.length||info.row.length>=10000)throw Error('Missing or truncated ECOS data');
 return info.row;
}
const lastKey=o=>Object.keys(o).sort().at(-1);
function checkRange(old,next){
 for(const [k,series] of Object.entries(old||{})){
   if(!next[k]||lastKey(next[k])<lastKey(series)||Object.keys(series).some(t=>!(t in next[k])))throw Error('Regressed coverage');
 }
}
export const datasetNames={A:'ECOS 신용카드 연간',M:'ECOS 신용카드 월별 상세',Q:'ECOS 신용카드 분기별',B:'ECOS 지급수단별 연간',P:'ECOS 전자지급서비스'};
export function other(rows,code){
 const out={};
 const isBIS=code==='602Y002';
 let printed=false;
 for(const r of rows){
   const codes=[r.ITEM_CODE1,r.ITEM_CODE2,r.ITEM_CODE3,r.ITEM_CODE4].filter(Boolean);
   const unit=r.UNIT_NAME?.trim(),t=period(r.TIME,isBIS?'A':'Q'),n=number(r.DATA_VALUE);
   if(r.STAT_CODE!==code)throw Error('Wrong table');
   if(isBIS&&!codes.some(x=>/^E[0-9]{4}$/.test(x)))continue;
   if(isBIS&&!printed){console.log('BIS columns',codes,unit);printed=true;}
   if(!t||!unit||n==null||n<0)continue;
   const name=codes.join('_');
   if(!/^[A-Za-z0-9_]+$/.test(name))throw Error('Unknown item');
   const k=code+'_'+name;
   const s=out[k]??={data:{},unit,codes,names:[r.ITEM_NAME1,r.ITEM_NAME2,r.ITEM_NAME3,r.ITEM_NAME4].filter(Boolean)};
   if(t in s.data||s.unit!==unit)throw Error('Inconsistent series');
   s.data[t]=n;
 }
 if(!Object.keys(out).length)throw Error('No series');
 return out;
}
const unwrap=obj=>Object.fromEntries(Object.entries(obj).map(([k,s])=>[k,s.data]));
export async function syncPayments(data,previous,key,read=request){
 const y=data.at.slice(0,4),m=data.at.slice(5,7),q=y+'Q'+Math.ceil(+m/3);
 const spans={A:'2002/'+y,M:'201601/'+y+m,Q:'2016Q1/'+q};
 const result=structuredClone(previous);
 for(const [id,label] of Object.entries(datasetNames)){
   if(!key){data.status[label]=previous[id]?'기존 값 유지':'자료 없음';continue}
   try{
     let next;
     if(spans[id]){
       const rows=await read('601Y003/'+id+'/'+spans[id],key);
       console.log('CARD rows',id,rows.length);
       next=cards(rows,id);
       checkRange(previous[id],next);
     }else{
       next={};
       for(const code of id==='B'?['602Y002']:['633Y002','633Y003','633Y004','633Y005','633Y006']){
         const path=code+(id==='B'?'/A/2007/'+y:'/Q/2016Q1/'+q);
         Object.assign(next,other(await read(path,key),code));
       }
       checkRange(unwrap(previous[id]||{}),unwrap(next));
     }
     result[id]=next;data.status[label]='확인';data.success[label]=data.at;
     console.log('RESULT EXT',id,Object.keys(next).length);
   }catch(e){
     data.status[label]=previous[id]?'기존 값 유지':'자료 없음';
     const reason=/^(Invalid credit|Duplicate card|Missing series|Missing card|No series|Inconsistent series|Regressed coverage|Wrong table|ECOS request|Missing or truncated)/.test(e.message)?e.message:'요청 또는 검증 실패';
     console.log('::warning::'+label+' '+reason);
   }
 }
 return result;
}
