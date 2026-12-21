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
const market=readFileSync('scripts/market.js','utf8');
const styles=readFileSync('scripts/market.css','utf8');
const layout=readFileSync('scripts/market.tpl','utf8').trim();
const html=template
 .replace('<title>', '<link rel="icon" href="data:,"><title>')
 .replace('onclick="savedBox()">저장한 조회</button><button class="plain" onclick="guide()', 'onclick="downloadMarket()">주요 지표 엑셀</button><button class="plain" onclick="savedBox()">저장한 조회</button><button class="plain" onclick="guide()')
 .replace('db[k].name+db[k].note+db[k].src+db[k].unit', "db[k].name+db[k].note+db[k].src+db[k].unit+(db[k].name.includes('이용금액')?'결제금액':'')")
 .replace('상단 지표를 선택한 뒤', '월별·연간·휴면 목록에서 지표를 선택한 뒤')
 .replace('자료가 없는 기간은', '엑셀 저장은 현재 차트의 표를, 주요 지표 엑셀은 월별·연간·휴면 자료와 출처를 저장합니다. 자료가 없는 기간은')
 .replace("cur.years||5","db[ids[0]].f===active[0]?.f?(cur.years||5):({M:1,Q:3,A:5}[db[ids[0]].f])")
 .replace("h=w<550?244:284","h=w<550?220:236")
 .replace('</style>',()=>styles+'\n</style>')
 .replace('<section class="panel">','<div id="analysis"><section class="panel">')
 .replace('</section>\n<div id="status"',()=>layout)
 .replace('<h2 id="statsTitle"></h2>','<div><h2 id="statsTitle"></h2><span id="origin"></span></div>')
 .replace('Object.assign(db,custom,central.extra)','Object.assign(db,custom,central.extra);enrich()')
 .replace('plot();details()', 'plot();details();marketPanels()')
 .replace('const monthly=',()=>market+'\nconst monthly=')
 .replace("years:k===2?3:5","years:k===2?3:db[pins[k]||bases[k]]?.f==='M'?1:5")
 .replace("filter(k=>!db[k].eco&&!central.extra[k])","filter(k=>!db[k].eco&&!central.extra[k]&&!['instRate','debitCards','meanPay','cashRate'].includes(k))")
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
assert(html.includes('id="analysis"')&&html.includes('id="topics"')&&html.includes('details();marketPanels()'));
assert(!/github\.com\/|ECOS_KEY|SNAPSHOT|<iframe|<script\s/i.test(html));
assert(html.includes('const central='+json+';')&&html.includes('function startLiveUpdates()'));
new Script(html.split('<script>')[1].split('</script>')[0]);
mkdirSync('_site',{recursive:true});
writeFileSync('_site/index.html',html);
writeFileSync('_site/latest.json',json);
assert.deepEqual(readdirSync('_site').sort(),['index.html','latest.json']);
console.log('Public dashboard ready',d.at);
