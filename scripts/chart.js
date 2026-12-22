const warningRed='#bf202c';
function dormAnnotations(rows){
 if(ids[0]!=='dorm')return {heading:'',marks:[]};
 const marks=[];
 let reports=false;
 rows.forEach(({t},i)=>{
   const basis=dormBasis(t);
   if(basis!=='협회 공시 직접 합산'&&basis!=='미수록')reports=true;
   const note=basis.startsWith('보도별')?'1만 장 차이':basis.includes('역산')?'증가분 역산':basis==='미수록'?'미수록':'';
   if(note)marks.push({i,t,note});
 });
 return {heading:reports?'언론 보도 인용 · 협회 원표 대조 전':'',marks};
}
function drawDormNotes(notes,rows,w,xx,yy,top,bottom){
 if(!notes.heading&&!notes.marks.length)return '';
 const compact=w<760,mid=w/2;
 let svg='<g data-dorm-notes="true" fill="'+warningRed+'" text-anchor="middle" font-size="'+(compact?11:13)+'" font-weight="600">';
 if(notes.heading)svg+='<text x="'+mid+'" y="17">'+esc(notes.heading)+'</text>';
 const count=notes.marks.length,gap=Math.min(compact?78:165,w/count);
 let previous=-gap/2;
 notes.marks.forEach(({i,t,note},j)=>{
   const x=xx(i),value=rows[i].v[0],y=Number.isFinite(value)?yy(value):bottom;
   const tx=Math.max(previous+gap,Math.min(w-gap*(count-j-.5),x));
   previous=tx;
   const date=compact?t.replace('Q',' Q'):label(t);
   const yText=top-31;
   svg+='<g data-quarter="'+t+'"><title>'+esc(label(t)+' · '+dormBasis(t))+'</title>'+
     '<text x="'+tx+'" y="'+(compact?yText-14:yText)+'">'+date+(compact?'':' · '+note)+'</text>'+
     (compact?'<text x="'+tx+'" y="'+yText+'">'+note+'</text>':'')+
     '<path d="M'+tx+' '+(yText+6)+' L'+x+' '+(top-5)+' V'+(y-6)+'" fill="none" stroke="'+warningRed+'" stroke-width="1.3" stroke-dasharray="4 3" opacity=".76"/>';
   if(Number.isFinite(value))svg+='<circle cx="'+x+'" cy="'+y+'" r="5.3" fill="white" stroke="'+warningRed+'" stroke-width="2.5"/>';
   else svg+='<path d="M'+(x-5)+' '+(bottom-6)+' h10" stroke="'+warningRed+'" stroke-width="2.5"/>';
   svg+='</g>';
 });
 return svg+'</g>';
}
const colors=['#007d70','#5266be'];
function plot(target){
 let sv=target||$('plot'),w=target?1120:Math.max(250,$('chart').clientWidth),h=target?398:w<550?230:278,rows=chartRows,values=rows.flatMap(r=>r.v.filter(Number.isFinite));show('tip',false);
 const notes=dormAnnotations(rows),extra=(notes.heading?24:0)+(notes.marks.length?(w<760?52:35):0);
 h+=extra;
 sv.setAttribute('viewBox','0 0 '+w+' '+h);sv.setAttribute('height',h);sv.setAttribute('aria-label',$('title').textContent+' · '+unit);sv.onmousemove=null;sv.onclick=null;
 if(!values.length){sv.innerHTML='<text x="50%" y="60%" text-anchor="middle" fill="#738598">기간 또는 계산 방식을 변경하세요.</text>'+drawDormNotes(notes,rows,w,i=>w*(i+.5)/rows.length,()=>0,20+extra,extra+60);return}
 let low=Math.min(...values),high=Math.max(...values),span=high-low||Math.abs(high)*.1||2;
 let base=Math.pow(10,Math.floor(Math.log10(span/4))),tick=[1,1.5,2,2.5,3,4,5,6,8,10].map(x=>x*base).find(x=>x>=span/4)||base*10;
 let min=Math.floor((low-span*.08)/tick)*tick,max=Math.ceil((high+span*.08)/tick)*tick;
 let left=Math.max(46,Math.max(fmt(min).length,fmt(max).length)*7.2+15),right=w-32,top=20+extra,bottom=h-33;
 const xx=i=>rows.length===1?(left+right)/2:left+(right-left)*i/(rows.length-1),yy=v=>top+(max-v)/(max-min)*(bottom-top);
 let out='<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#009884" stop-opacity=".14"/><stop offset="100%" stop-color="#009884" stop-opacity=".01"/></linearGradient></defs><g font-size="12" fill="#657788">';
 for(let n=0;n<12;n++){let v=min+tick*n;if(v>max+tick*.01)break;let y=yy(v);out+='<path d="M'+left+' '+y+' H'+right+'" stroke="'+(Math.abs(v)<tick*.01?'#bbcbd4':'#e7edf1')+'"/><text x="'+(left-11)+'" y="'+(y+4)+'" text-anchor="end">'+fmt(round(v),6)+'</text>'}
 let count=Math.min(rows.length,Math.max(2,Math.floor((right-left)/72)+1));for(let i=0;i<count;i++){let j=Math.round(i*(rows.length-1)/(count-1||1));out+='<text x="'+xx(j)+'" y="'+(h-7)+'" text-anchor="middle">'+rows[j].t.replace('-','.').replace('Q',' Q')+'</text>'}
 rows[0].v.forEach((_,idx)=>{let seg=[];function draw(){
 if(!seg.length)return;let path='M'+seg.map(p=>p.join(' ')).join(' L');
 if(rows[0].v.length===1&&seg.length>1)out+='<path fill="url(#fade)" d="'+path+' L'+last(seg)[0]+' '+bottom+' H'+seg[0][0]+'Z"/>';
 out+='<path d="'+path+'" stroke="'+colors[idx]+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
 seg.forEach(([x,y],i)=>{if(rows.length<24||i===seg.length-1||i===0)out+='<circle cx="'+x+'" cy="'+y+'" r="4.4" stroke="white" stroke-width="1.8" fill="'+colors[idx]+'"/>'});seg=[]}
 rows.forEach((r,i)=>{let v=r.v[idx];if(v==null)draw();else seg.push([xx(i),yy(v)])});draw()});
 sv.innerHTML=out+'</g>'+drawDormNotes(notes,rows,w,xx,yy,top,bottom)+'<path id="pointer" stroke="#8296aa" stroke-dasharray="3 3"/>';
 if(target)return;
 function hover(ev){let x=ev.clientX-sv.getBoundingClientRect().left,i=Math.max(0,Math.min(rows.length-1,Math.round((x-left)/(right-left)*(rows.length-1)))),r=rows[i];
 $('pointer').setAttribute('d','M'+xx(i)+' '+top+' V'+bottom);html('tip','<b>'+label(r.t)+'</b>'+(ids[0]==='dorm'?'<div style="color:'+(dormBasis(r.t)==='협회 공시 직접 합산'?'inherit':'#ffb1b6')+'">'+esc(dormBasis(r.t))+'</div>':'')+r.v.map((v,k)=>'<div>'+esc(r.v.length===1&&active.length===2?modeLabels[mode]:active[k].name)+'　'+fmt(v,5)+' '+esc(v==null?'':unit)+'</div>').join(''));show('tip');$('tip').style.left=Math.max(0,xx(i)+15+$('tip').offsetWidth>w?xx(i)-15-$('tip').offsetWidth:xx(i)+15)+'px';$('tip').style.top='30px'}
 sv.onmousemove=sv.onclick=hover;sv.onmouseleave=()=>{show('tip',false);if($('pointer'))$('pointer').setAttribute('d','')}
}
const enc=new TextEncoder(),dec=new TextDecoder();
function download(blob,name){let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function crc(bytes){let v=-1;for(let b of bytes){v^=b;for(let j=0;j<8;j++)v=(v>>>1)^((v&1)?0xedb88320:0)}return (v^-1)>>>0}
function zip(files){
 let parts=[],central=[],off=0,len=0;
 function bytes(...a){let t=[];for(let v of a)if(Array.isArray(v)){let n=v[0];t.push(n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255)}else t.push(v&255,(v>>>8)&255);return new Uint8Array(t)}
 for(let k in files){let name=enc.encode(k),b=enc.encode(files[k]),h=[20,0,0,0,33,[crc(b)],[b.length],[b.length],name.length,0],lh=bytes([0x04034b50],...h),ch=bytes([0x02014b50],20,...h,0,0,0,[0],[off]);parts.push(lh,name,b);central.push(ch,name);len+=ch.length+name.length;off+=lh.length+name.length+b.length}
 let n=keys(files).length;return new Blob([...parts,...central,bytes([0x06054b50],0,0,n,n,[len],[off],0)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}
const colName=i=>(i>=26?colName(Math.floor(i/26)-1):'')+String.fromCharCode(65+i%26);
function book(tables){
 let ns='http://schemas.openxmlformats.org/',xl=ns+'spreadsheetml/2006/main',r=ns+'officeDocument/2006/relationships',rels=ns+'package/2006/relationships',ty='application/vnd.openxmlformats-officedocument.spreadsheetml.',files={},names=keys(tables);
 files['[Content_Types].xml']='<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+ty+'sheet.main+xml"/>'+names.map((n,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="'+ty+'worksheet+xml"/>').join('')+'</Types>';
 files['_rels/.rels']='<Relationships xmlns="'+rels+'"><Relationship Id="rId1" Type="'+r+'/officeDocument" Target="xl/workbook.xml"/></Relationships>';
 files['xl/workbook.xml']='<workbook xmlns="'+xl+'" xmlns:r="'+r+'"><sheets>'+names.map((n,i)=>'<sheet name="'+esc(n)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>';
 files['xl/_rels/workbook.xml.rels']='<Relationships xmlns="'+rels+'">'+names.map((n,i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+r+'/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'</Relationships>';
 names.forEach((n,k)=>{let rows=tables[n];files['xl/worksheets/sheet'+(k+1)+'.xml']='<worksheet xmlns="'+xl+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>'+rows[0].map((v,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+(i===0?22:k===0?31:46)+'" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((arr,i)=>'<row r="'+(i+1)+'">'+arr.map((v,j)=>v==null?'':'<c r="'+colName(j)+(i+1)+'" '+(Number.isFinite(v)?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t>'+esc(v).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'')+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>'});
 return zip(files)
}
function fileName(type){return '지급결제통계_'+ids.map(id=>db[id].name).join('_')+'_'+modeLabels[mode].split('/').join('_')+'_'+begin+'_'+end+'.'+type}
function marketBook(){
 const meta=[['지표','자료명','산출 및 단위 기준','원문','마지막 수집 시도(KST)']];
 for(const id of ids){
   const [name,url,note,kept]=sourceNote(id);
   meta.push([db[id].name,name,note,url,central.at+(kept?' · 기존 값 유지':'')]);
   if(id==='dorm')for(const {t} of chartRows)for(const [source,uri] of references(id,t))meta.push([label(t),source,dormBasis(t),uri,'']);
 }
 meta.push(['계산',modeLabels[mode],modesInfo[mode],'','']);
 if(mode==='share'){
   const total=db[currentGroup().rows[0][0]];
   meta.push(['비중의 분모',total.name,total.src,total.url,'']);
 }
 const groups={조회결과:fillSources()};
 for(const [name,items] of indicatorGroups){
   const list=items.map(([id])=>id).filter(id=>db[id]);
   if(!list.length)continue;
   const dates=[...new Set(list.flatMap(id=>codes(db[id])))].sort();
   groups[name]=[['기준 기간',...list.map(id=>db[id].name+' ('+db[id].unit+')')],...dates.map(t=>[t,...list.map(id=>db[id].data[t]??null)])];
 }
 groups['조회 출처']=meta;
 groups['전체 출처']=[['지표','자료명','산출 및 단위 기준','원문','수집 상태'],...indicatorGroups.flatMap(([,items])=>items.map(([id])=>id)).map(id=>{
   const [name,url,note,kept]=sourceNote(id);
   return [cycles[db[id].f]+' · '+db[id].name,name,note,url,id==='dorm'?dormBasis(latest(db.dorm)):kept?'기존 값 유지':id==='half'?'고정 참고 자료':'확인'];
 }),...codes(db.dorm).flatMap(t=>references('dorm',t).map(([name,url])=>[label(t),name,dormBasis(t),url,'']))];
 return book(groups);
}
function saveExcel(){download(marketBook(),fileName('xlsx'))}
function chartImage(){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 plot(svg);
 const text=(x,y,size,value,weight=400,color='#172d41')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+esc(value)+'</text>';
 const summary=ids.map((id,i)=>text(46,605+i*27,15,(ids.length===1?'출처':i?'B 출처':'A 출처')+'   '+sourceNote(id)[0]+(db[id].code||db[id].f==='M'?'  ·  '+sourceNote(id)[2].split(' · ').slice(0,2).join(' · '):'')+(sourceNote(id)[3]?'  ·  기존 값 유지':''),400,'#4c6576')).join('');
 const legend=active.map((s,i)=>'<circle cx="'+(52+475*i)+'" cy="132" r="5" fill="'+(chartRows[0].v.length===1?colors[0]:colors[i])+'"/>'+text(66+475*i,138,17,(active.length===1?'':i?'B  ':'A  ')+s.name,500)).join('');
 const source='지급결제 통계    /    '+central.at+' KST 수집 시도';
 const details=ids[0]==='dorm'?dormDetails():[];
 const offset=Number(svg.getAttribute('height'))-398;
 const foot=details.length?[details[0],details.slice(1).join(' ')].filter(Boolean):[];
 const height=700+offset+(foot.length?25:0);
 const warnings=foot.map((line,i)=>text(46,633+i*24,15,line,600,$('basis').className==='report'?warningRed:'#4c6576')).join('');
 const content='<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="'+height*2+'" viewBox="0 0 1200 '+height+'" font-family="Malgun Gothic,Apple SD Gothic Neo,Noto Sans CJK KR,sans-serif"><rect width="1200" height="100%" fill="white"/>'+
   text(46,56,30,title,700)+text(46,93,18,label(begin)+' – '+label(end)+'    ·    '+modeLabels[mode]+'    ·    '+unit,500,'#007367')+legend+
   '<g transform="translate(40 155)">'+svg.innerHTML+'</g><g transform="translate(0 '+offset+')"><path d="M46 572H1154" stroke="#dae3e8"/>'+summary+warnings+text(46,height-offset-24,14,source,400,'#546b7e')+'</g></svg>';
 return new Promise((resolve,reject)=>{
   const img=new Image();
   img.onerror=()=>reject(Error('image'));
   img.onload=()=>{
     try{const canvas=document.createElement('canvas');canvas.width=2400;canvas.height=height*2;
     canvas.getContext('2d').drawImage(img,0,0);
     canvas.toBlob(blob=>blob?resolve(blob):reject(Error('png')),'image/png')}catch(e){reject(e)}
   };
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(content);
 });
}
async function savePng(){
 const name=fileName('png');
 try{download(await chartImage(),name)}catch{toast('이미지를 저장하지 못했습니다. 브라우저의 다운로드 설정을 확인하세요.')}
}
