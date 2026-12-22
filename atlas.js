const svgPacks=items.filter(x=>x.type==='Icons'&&x.id!=='candy')
const localCount=svgPacks.reduce((n,p)=>n+p.variants.length,0)
const iconTotal=localCount+glyphIndex.length
special('icon-library','Icon library','Icons',['All icons'],'Search, customize and export SVGs from Oddkit and Lucide.','icons svg vector lucide '+glyphIndex.join(' '))
const atlas=by('icon-library')
Object.assign(atlas,{info:iconTotal.toLocaleString('en-US')+' SVGs',author:'Oddkit & Lucide contributors',license:'MIT · ISC / MIT',bg:'#b6d6ff',cover:`<div class="atlasCover">${['heart','mouse-pointer-2','sparkles','box','image','palette','grid-2x2','layers','compass','mail','moon','shapes'].map((n,i)=>`<i style="--i:${i}">${ico(n,24)}</i>`).join('')}</div>`})
order.splice(order.indexOf('outline'),0,'icon-library')
const originalIconPage=iconPage
let pendingIcons,iconQuery=''
iconPage=function(x){
 if(x.id==='candy')return originalIconPage(x)
 const host=$('#icons')
 const query=iconQuery||((typeof q==='string'&&q.trim()&&!/^(icons?|svg|lucide)$/i.test(q.trim()))?q:'')
 iconQuery=''
 if(window.oddGlyphs)return displayAtlas(x,host,query)
 host.innerHTML='<p role="status">Loading icons…</p>'
 if(!pendingIcons)pendingIcons=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='glyphs.js';script.onload=resolve;script.onerror=reject;document.head.append(script)})
 pendingIcons.then(()=>{if(host.isConnected)displayAtlas(x,host,query)},()=>{pendingIcons=null;if(host.isConnected){host.innerHTML='<button class="outline">Retry loading icons</button>';host.firstChild.onclick=()=>iconPage(x)}})
}
function displayAtlas(x,host,query){
 const [lucide,notice]=window.oddGlyphs
 const own=svgPacks.flatMap(p=>p.variants.map((name,i)=>({name,p,i,pack:p.id,keywords:p.name})))
 const library=lucide.map(([name,svg,keywords])=>({name,svg,pack:'lucide',keywords}))
 const catalog=own.concat(library)
 let filter=['icon-library','outline'].includes(x.id)?'all':x.id,selected=catalog.find(o=>o.pack===x.id)||catalog[0],limit=96,results=[]
 const packs=[['all','All icons',catalog.length],['lucide','Lucide',library.length],['oddkit','Oddkit',own.length],...svgPacks.map(p=>[p.id,p.name.replace(/ icons$/i,''),p.variants.length])]
 const nice=n=>n.replaceAll('-',' ').replace(/^./,a=>a.toUpperCase())
 const title=main.querySelector('.intro')
 title.innerHTML=`<div class="atlasTitle"><h1>Icon library</h1><span>${iconTotal.toLocaleString('en-US')} SVGs</span><a class="btn outline push" href="#candy">${ico('box',16)} 3D icons</a></div>`
 host.innerHTML=`<div class="atlasBar"><label class="search">${ico('search',18)}<input type="search" id="filterIcon" placeholder="Search by name or use…" aria-label="Find an icon" value="${esc(query)}"></label><select id="pack" aria-label="Icon set">${packs.map(([id,n,count])=>`<option value="${id}" ${filter===id?'selected':''}>${n} · ${count}</option>`).join('')}</select><button class="outline" id="allZip">${ico('download',16)} Download set</button></div>
 <div class="atlasChips">${['All','Arrows','Interface','Files','Weather','Media','Travel','Social','Shopping','Security','Charts'].map(n=>`<button>${n}</button>`).join('')}</div>
 <div class="atlasLayout"><div class="catalog"><div class="atlasCount" role="status"></div><div id="choices"></div><button class="outline" id="moreGlyphs"></button></div>
 <section class="bench glyphInspector"><div id="large"></div><div class="controls line"><label>Color<input type="color" value="#252333" id="color"></label><label>Container<select id="iconShape"><option>None</option><option>Circle</option><option>Rounded</option><option>Square</option></select></label><label>Background<input type="color" value="#d9caff" id="backColor"></label><label>Stroke<input type="range" id="stroke" min="1" max="3" step=".25" value="1.75"></label><label>Size<select id="size">${[16,20,24,32,48,64,96,128,256].map(n=>`<option ${n===24?'selected':''}>${n}</option>`).join('')}</select></label></div>
 <label class="glyphMotion">Animation<select id="glyphMotion"><option>Still</option><option>Float</option><option>Pulse</option><option>Wiggle</option><option>Turn</option></select></label><div class="line tools"><button class="solid" id="copyGlyph">${ico('copy',16)} Copy SVG</button><button class="outline" id="getIcon">${ico('download',16)} Download SVG</button></div><div class="glyphCredit"></div></section></div>`
 const find=$('#filterIcon'),grid=$('#choices'),more=$('#moreGlyphs'),zip=$('#allZip')
 const chips=[...host.querySelectorAll('.atlasChips button')]
 function raw(o,size=24,color='currentColor',stroke=1.8){
 return o.p?symbolArt(o.p,o.i,color,size,stroke):`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${o.name}">${o.svg}</svg>`
 }
 function art(o,size){
 let svg=raw(o,size,$('#color').value,+$('#stroke').value)
 const shape=$('#iconShape').selectedIndex
 if(shape)svg=svg.replace(/^(<svg[^>]*>)/,`$1<rect width="24" height="24" rx="${[0,12,6,0][shape]}" fill="${$('#backColor').value}" stroke="none"/><g transform="translate(4 4) scale(.666667)">`).replace('</svg>','</g></svg>')
 const motion=$('#glyphMotion').selectedIndex
 if(motion){
 const effect=['','translateY(-1.6px)','scale(.84)','rotate(-13deg)','rotate(360deg)'][motion]
 const key='oddGlyph'+motion
 const rule=motion===4?'to{transform:'+effect+'}':'50%{transform:'+effect+'}'
 svg=svg.replace(/^(<svg[^>]*>)/,'$1<style>@media(prefers-reduced-motion:no-preference){@keyframes '+key+'{'+rule+'}.'+key+'{transform-origin:12px 12px;animation:'+key+' '+(motion===4?'3s linear':'1.7s ease-in-out')+' infinite}}</style><g transform="translate(2 2) scale(.83333)"><g class="'+key+'">').replace('</svg>','</g></g></svg>')
 }
 return svg
 }
 function preview(){
 const active=!!results.length
 $('#copyGlyph').disabled=$('#getIcon').disabled=zip.disabled=!active
 source=active?art(selected,+$('#size').value)+(selected.p?'':'\n<!-- '+notice.replaceAll('--','—')+' -->'):''
 $('#large').innerHTML=active?art(selected,92)+`<b>${esc(nice(selected.name))}</b>`:'No selection'
 $('.glyphCredit').innerHTML=!active?'':selected.p?esc(selected.p.name)+' · Oddkit · MIT':'Lucide contributors · <a href="lucide.txt" target="_blank">ISC / MIT</a>'
 }
 function paint(){
 const tokens=find.value.toLowerCase().trim().replace(/[-_]/g,' ').split(/\s+/).filter(s=>!['icons','icon','svg'].includes(s))
 results=catalog.filter(o=>(filter==='all'||filter==='oddkit'&&o.p||o.pack===filter)&&tokens.every(s=>(o.name+' '+o.keywords+' '+o.pack).toLowerCase().replaceAll('-',' ').includes(s)||s.endsWith('s')&&(o.name+' '+o.keywords).toLowerCase().includes(s.slice(0,-1))))
 if(!results.slice(0,limit).includes(selected))selected=results[0]
 grid.innerHTML=results.slice(0,limit).map((o,i)=>`<button data-index="${i}" aria-pressed="${o===selected}" class="${o===selected?'on':''}" title="${esc(nice(o.name))}" aria-label="${esc(nice(o.name))}">${raw(o,25).replace('<svg','<svg aria-hidden="true"')}<span>${esc(nice(o.name))}</span></button>`).join('')||'<button id="resetGlyphs">Clear search</button>'
 $('.atlasCount').textContent=results.length?`${Math.min(limit,results.length)} of ${results.length.toLocaleString('en-US')} icons`:'No matching icons'
 more.hidden=limit>=results.length;more.textContent='Show more · '+(results.length-limit)+' left'
 chips.forEach((b,i)=>b.setAttribute('aria-pressed',i?find.value.toLowerCase()===b.textContent.toLowerCase():!find.value))
 preview()
 }
 grid.onclick=e=>{const b=e.target.closest('button');if(!b)return
 if(b.id==='resetGlyphs'){filter=$('#pack').value='all';find.value='';paint();return}
 selected=results[+b.dataset.index];grid.querySelector('.on')?.classList.remove('on');grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');b.classList.add('on');b.setAttribute('aria-pressed','true');preview();const panel=$('.glyphInspector');if(innerWidth<=780&&panel.getBoundingClientRect().top<74)window.scrollBy({top:panel.getBoundingClientRect().top-84,behavior:reduce.matches?'instant':'smooth'})}
 find.oninput=e=>{if(!e.isComposing){limit=96;paint()}}
 find.oncompositionend=()=>paint()
 $('#pack').onchange=e=>{filter=e.target.value;limit=96;paint()}
 chips.forEach((b,i)=>b.onclick=()=>{filter=$('#pack').value='all';find.value=i?b.textContent:'';limit=96;paint()})
 more.onclick=()=>{const n=limit;limit+=96;paint();grid.children[n]?.focus()}
 $('.glyphInspector .controls').oninput=preview;$('#glyphMotion').onchange=preview
 $('#copyGlyph').onclick=()=>copy(source)
 $('#getIcon').onclick=()=>download(selected.name+'.svg',source,'image/svg+xml')
 zip.onclick=async()=>{
 const list=results.slice();zip.disabled=true
 try{const files={'LICENSE.txt':fflate.strToU8('Oddkit original icons\n'+license+'\n\nLucide icons\n'+notice)}
 for(let i=0;i<list.length;i++){let o=list[i];files[o.pack+'/'+o.name+'.svg']=fflate.strToU8(raw(o))
 if(i%300===0){zip.textContent='Packing '+i+' / '+list.length;await new Promise(r=>setTimeout(r,0))}}
 download('Oddkit-'+list.length+'-icons.zip',fflate.zipSync(files,{level:1}),'application/zip')
 }finally{zip.disabled=false;zip.innerHTML=ico('download',16)+' Download set'}}
 paint()
}
