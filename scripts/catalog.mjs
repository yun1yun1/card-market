const key=process.env.ECOS_KEY?.trim();
if(!key)throw Error('Missing ECOS_KEY');
async function read(method,path){
 try{
 const r=await fetch('https://ecos.bok.or.kr/api/'+method+'/'+key+'/json/kr/1/3000/'+path,{redirect:'error',signal:AbortSignal.timeout(20000)});
 const obj=(await r.json())[method];
 if(!obj?.row?.length)return [];
 if(obj.row.length!==Number(obj.list_total_count))console.log('INCOMPLETE',method,path);
 return obj.row;
 }catch{return []}
}
const all=await read('StatisticTableList','');
if(!all.length)throw Error('No table data');
const seen=new Set();
for(const row of all){
 const name=row.STAT_NAME,code=row.STAT_CODE;
 if(!/^7\./.test(name)&&!/카드|지급수단|전자지급/.test(name))continue;
 console.log('TABLE',code,row.SRCH_YN,name);
 if(row.SRCH_YN!=='Y'||seen.has(code)||!(/^7\.[567]\./.test(name)||/카드/.test(name)))continue;
 seen.add(code);
 const items=await read('StatisticItemList',code+'/');
 const groups={};
 for(const r of items){
   const item=[r.GRP_NAME,r.ITEM_CODE,r.ITEM_NAME,r.UNIT_NAME?.trim()].join('|');
   (groups[item]??=[]).push([r.CYCLE,r.START_TIME,r.END_TIME].join(':'));
 }
 console.log('META',code,items.length,Object.keys(groups).length);
 for(const [item,spans] of Object.entries(groups).slice(0,120))console.log('ITEM',code,item,spans.join(','));
}
for(const [code,f,t] of [['601Y003','A','2025'],['601Y003','M','202609'],['601Y002','A','2025']]){
 const stats=await read('StatisticSearch',code+'/'+f+'/'+t+'/'+t+'/');
 console.log('SAMPLE',code,f,stats.length);
 for(const r of stats.slice(0,code==='601Y003'?100:5))console.log('ROW',code,f,[r.ITEM_CODE1,r.ITEM_CODE2,r.ITEM_CODE3,r.ITEM_CODE4,r.ITEM_NAME1,r.ITEM_NAME2,r.ITEM_NAME3,r.UNIT_NAME,r.DATA_VALUE].join('|'));
}
