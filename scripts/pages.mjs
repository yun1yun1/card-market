import {datasetNames} from './card-data.mjs';
import {mkdirSync, readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';
import {overview} from './overview.mjs';

// Publish only explicitly selected public indicators, never the repository tree.
const raw=JSON.parse(readFileSync('data/latest.json','utf8'));
const labels=[...Object.values(datasetNames),'연간 실적','휴면 8개사','KB국민카드','하나카드'];
const quarterly=['dorm','d_국민수','d_국민비중','d_하나수','d_하나비중'];
const pick=(obj,keys)=>Object.fromEntries(keys.filter(k=>Object.hasOwn(obj,k)).map(k=>[k,obj[k]]));
const extra={};
for(const item of [100000,200000,300000]){
 const id='e601Y003_M_'+item+'~00',row=raw.extra[id];
 if(!row)continue;
 assert.equal(row.url,'https://ecos.bok.or.kr/api/');
 extra[id]=pick(row,['name','unit','f','data','src','url','note']);
 labels.push('ECOS '+row.name);
}
const payments=pick(JSON.parse(readFileSync('data/payments.json','utf8')),Object.keys(datasetNames));
for(const [group,lines] of Object.entries(payments)){
 for(const [id,r] of Object.entries(lines)){
   const credit=['M','A','Q'].includes(group);
   assert(credit?/^\d{6}_(00|10|20)$/.test(id):/^(602Y002|633Y00[2-6])_[A-Za-z0-9_]+$/.test(id));
   for(const [t,n] of Object.entries(credit?r:r.data))assert(/^\d{4}(-\d{2}|Q[1-4])?$/.test(t)&&Number.isFinite(n));
 }
}
const dormOfficial=(raw.dormOfficial||[]).filter(t=>/^20[0-9]{2}Q[1-4]$/.test(t)&&Number.isFinite(raw.quarters.dorm[t]));
const d={payments,dormOfficial,annual:raw.annual,quarters:pick(raw.quarters,quarterly),extra,at:raw.at,
       status:pick(raw.status,labels),success:pick(raw.success,labels),preview:!!raw.preview};
assert.equal(Object.keys(d.quarters).length,quarterly.length);
const history=JSON.parse(readFileSync('data/history.json','utf8'));
d.history=history.slice(0,30).map(e=>({at:e.at,changedAt:e.changedAt,...Object.fromEntries(
  ['kept','changed','checked'].map(k=>[k,e[k].filter(name=>labels.includes(name))]))}));
assert(d.history[0]?.at===d.at);
const json=JSON.stringify(d).replaceAll('<','\\u003c');
const read=file=>readFileSync('scripts/'+file,'utf8');
const html=read('market.tpl')
 .replace('<!--STYLE-->',()=>read('market.css'))
 .replace('<!--OVERVIEW-->',()=>overview(d))
 .replace('/*SNAPSHOT*/',()=>json)
 .replace('/*LOGIC*/',()=>['dimensions.js','market.js','chart.js','web-client.js'].map(read).join('\n'));
for(const token of ['id="frequency"','id="basis"','id="topics"','id="categories"','id="historyButton"','id="png"','id="mode"','지급결제 통계','const central='+json+';','startLiveUpdates();'])assert(html.includes(token));
assert(!/github\.com\/|ECOS_KEY|SNAPSHOT|<iframe|<script\s|자료 관리|통계 찾기|저장한 조회|신용·체크 결제 구성/.test(html));
new Script(html.split('<script>')[1].split('</script>')[0]);
mkdirSync('_site',{recursive:true});
writeFileSync('_site/index.html',html);
writeFileSync('_site/latest.json',json);
assert.deepEqual(readdirSync('_site').sort(),['index.html','latest.json']);
console.log('Public dashboard ready',d.at);
