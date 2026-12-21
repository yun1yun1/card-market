import {mkdirSync, readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';
import {overview} from './overview.mjs';

// Publish only explicitly selected public indicators, never the repository tree.
const raw=JSON.parse(readFileSync('data/latest.json','utf8'));
const labels=['연간 실적','휴면 8개사','KB국민카드','하나카드'];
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
const d={annual:raw.annual,quarters:pick(raw.quarters,quarterly),extra,at:raw.at,
       status:pick(raw.status,labels),success:pick(raw.success,labels),preview:!!raw.preview};
assert.equal(Object.keys(d.quarters).length,quarterly.length);
const json=JSON.stringify(d).replaceAll('<','\\u003c');
const template=readFileSync('scripts/view.tpl','utf8');
const client=readFileSync('scripts/web-client.js','utf8');
const html=template
 .replace('/*SNAPSHOT*/null',()=>json)
 .replace('<!--OVERVIEW-->',()=>overview(d))
 .replace("connect-src 'none'","connect-src 'self'")
 .replace('<title>','<meta name="robots" content="noindex,nofollow"><title>')
 .replace(/<a href="https:\/\/github.com\/[^\n]+/, '<a href="./">새로고침</a>')
 .replace('GitHub 최신 요약 ↗','새로고침')
 .replace(/const repo=.*?function guide\(\)/s,()=>client+'\nfunction guide()')
 .replace('const dorm=central.quarters.dorm;','')
 .replace('data:{...dorm}', 'data:{...central.quarters.dorm}')
 .replace('const bases=monthly','let bases=monthly')
 .replaceAll('atonceGh1.', 'atonce.market.public.v1.')
 .replace('파일을 교체하기 전','공용 PC에서는 사용을 마친 뒤 개인 자료를 정리하세요. 필요하면')
 .replace('</script></body>', 'startLiveUpdates();\n</script></body>');
assert(!/github\.com\/|ECOS_KEY|SNAPSHOT|<iframe|<script\s/i.test(html));
assert(html.includes('const central='+json+';')&&html.includes('function startLiveUpdates()'));
new Script(html.split('<script>')[1].split('</script>')[0]);
mkdirSync('_site',{recursive:true});
writeFileSync('_site/index.html',html);
writeFileSync('_site/latest.json',json);
assert.deepEqual(readdirSync('_site').sort(),['index.html','latest.json']);
console.log('Public dashboard ready',d.at);
