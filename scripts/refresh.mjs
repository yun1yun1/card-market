import {syncPayments,datasetNames} from './card-data.mjs';
import {record} from './history.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import {collect} from './collect.mjs';
import {render} from './render.mjs';
const read=path=>JSON.parse(readFileSync(path,'utf8'));
const data=read('data/latest.json'),config=read('config/series.json');
if(!process.argv.includes('--offline')){
 const kst=new Date(Date.now()+9*3600*1000).toISOString().slice(0,16).replace('T',' ');
 const before=structuredClone(data),history=read('data/history.json');
 await collect(data,config,kst,process.env.ECOS_KEY?.trim());
 const old=read('data/payments.json');
 const payments=await syncPayments(data,old,process.env.ECOS_KEY?.trim());
 const entries=record(history,before,data);
 const event=entries[0];
 for(const [id,label] of Object.entries(datasetNames)){
   if(data.status[label]==='확인')event.checked.push(label);
   else event.kept.push(label);
   if(JSON.stringify(old[id])!==JSON.stringify(payments[id])){
     event.changed.push(label);event.changedAt=data.at;
   }
 }
 writeFileSync('data/payments.json',JSON.stringify(payments)+'\n');
 writeFileSync('data/history.json',JSON.stringify(entries,null,2)+'\n');
}
render(data);
