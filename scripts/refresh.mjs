import {readFileSync} from 'node:fs';
import {collect} from './collect.mjs';
import {render} from './render.mjs';
const read=path=>JSON.parse(readFileSync(path,'utf8'));
const data=read('data/latest.json'),config=read('config/series.json');
if(!process.argv.includes('--offline')){
 const kst=new Date(Date.now()+9*3600*1000).toISOString().slice(0,16).replace('T',' ');
 await collect(data,config,kst,process.env.ECOS_KEY?.trim());
}
render(data);
