const definitions=[
 ['신용카드 발급 장수',300000],['신용카드 전체 이용금액',200000],['신용카드 전체 이용건수',100000],
 ['KB국민카드','국민'],['하나카드','하나'],['연간 실적','annual'],['휴면 8개사','dorm']
];
function values(d,id){
 if(typeof id==='number')return d.extra['e601Y003_M_'+id+'~00']?.data;
 if(id==='annual')return d.annual;
 if(id==='dorm')return [d.quarters.dorm,d.dormOfficial||[]];
 return [d.quarters['d_'+id+'수'],d.quarters['d_'+id+'비중']];
}
// A check can succeed without changing any period or value.
export function record(previous,before,d){
 if(!d.at)return previous;
 const entry={at:d.at,checked:[],kept:[],changed:[]};
 for(const [name,id] of definitions){
   const key=typeof id==='number'?'ECOS '+name:name;
   if(!d.status[key])continue;
   const same=JSON.stringify(values(before,id))===JSON.stringify(values(d,id));
   if(d.status[key]==='확인')entry.checked.push(key);
   else entry.kept.push(key);
   if(!same)entry.changed.push(key);
 }
 const changedAt=entry.changed.length?entry.at:previous[0]?.changedAt||null;
 return [{...entry,changedAt},...previous.filter(e=>e.at!==d.at)].slice(0,30);
}
