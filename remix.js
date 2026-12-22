const mixFonts=['system-ui','Georgia','Verdana','Arial','Trebuchet MS','Courier New']
const finishes=['Solid','Outline','Gradient','Raised','Soft']
let custom=read('mixSaved',[]),mixId='button',mixBatch=[],mixPick=0,cleanupStudio=null
function randomMix(x,i){
 const sample=a=>Math.floor(Math.random()*a)
 let h=sample(360)
 return {id:x.id,v:i%x.variants.length,h,accent:wheel(h),radius:[0,6,12,16,24,40][sample(6)],gap:6+sample(16),font:sample(mixFonts.length),weight:[400,500,600,700][sample(4)],finish:sample(5),dark:i%2===0}
}
function wheel(h){
 const rgb=n=>{let k=(n+h/30)%12;return Math.round(255*(.48-.38*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')}
 return '#'+rgb(0)+rgb(8)+rgb(4)
}
function mixCSS(m,d){
 if(by(m.id)?.type==='Motion')return directions(m)
 const a=m.accent,ink=onColor(a),fill=[a,'transparent',`linear-gradient(140deg,${a},color-mix(in srgb,${a} 82%,${ink==='white'?'black':ink==='#ffffff'?'black':'white'}))`,a,'var(--soft)'][m.finish]
 const background=`color-mix(in srgb,${a} ${d?17:8}%,${d?'#0e0e13':'white'})`
 return `:root,:root.dark{--accent:${a};--soft:color-mix(in srgb,${a} 23%,var(--paper));--bg:${background};--line:color-mix(in srgb,${a} 31%,var(--paper));--shadow:0 9px 32px ${a}22}
 .kit{font-family:${mixFonts[m.font]},sans-serif;font-weight:${m.weight};${by(m.id)?.type==='Motion'?'filter:hue-rotate('+m.h+'deg);min-height:100%;':''}}
 .kit .row,.kit .col{gap:${m.gap}px}
 .kit :is(.box,button,input,select,textarea,.btn,.pill){border-radius:${m.radius}px!important}
 .kit :is(button,.btn){font-weight:${m.weight}!important;padding-inline:${m.gap+5}px}
 .kit button.primary,.kit .btn.primary{background:${fill}!important;color:${[1,4].includes(m.finish)?'var(--ink)':ink}!important;border:2px solid ${a}!important;box-shadow:${m.finish===3?'0 4px 0 '+a+'aa':'none'}!important}
 .kit :is(button,input,select,textarea):focus-visible{outline-color:${a}}${directions(m)}`
}
function remixPage(){
 const item=by(location.hash.slice(7))
 if(item?.fn)mixId=item.id
 const x=by(mixId)
 main.innerHTML=`<div class="sectionhead"><h1>Remix</h1><span>Explore layouts, surfaces and motion</span></div>
 <div class="line remixSelect"><label>Component<select onchange="location.hash='remix-'+this.value">${cats.concat('Motion').map((n,k)=>`<optgroup label="${n}">${items.filter(o=>o.fn&&(k===14?o.type==='Motion':k>0&&o.cat===k&&o.type!=='Motion')).map(o=>`<option value="${o.id}" ${o===x?'selected':''}>${esc(o.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <button class="solid" onclick="roll()">${ico('sparkles',17)} Generate six</button><a class="btn outline" href="#${x.id}">Original</a></div>
 <div class="mixbench"><div><div id="mixLive"></div><div class="line mixButtons"><button onclick="saveMix()" class="outline">${ico('heart',17)} Save style</button><button class="outline" onclick="copy(mixReact())">Copy React</button><button class="solid" onclick="download(nameOf(by(mixId))+'.jsx',mixReact())">Download JSX</button></div></div><div id="mixControls" class="bench"></div></div>
 <div class="line intro"><h2>More directions</h2><button class="outline push" onclick="roll()">${ico('refresh-cw',17)} Shuffle</button></div><div class="mixGrid"></div><section id="mixSaved"></section>`
 roll();savedMixes()
}
function mixReact(){let m=mixBatch[mixPick];return react(by(mixId),m.v,'en-US','default',m.dark,100,false,m)}
function mixDoc(m){return doc(by(m.id),m.v,'en-US','default',m.dark,100,false,m)}
function roll(){
 const x=by(mixId)
 const shuffle=()=>{let a=[0,1,2,3,4,5];for(let i=5;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const l=shuffle(),t=shuffle(),a=shuffle()
 mixBatch=l.map((layout,i)=>({...randomMix(x,i),layout,material:t[i],animation:a[i]+1,speed:300+50*Math.floor(Math.random()*14)}))
 $('.mixGrid').innerHTML=mixBatch.map((m,i)=>`<button aria-label="Use design ${i+1}" onclick="pickMix(${i});$('#mixLive').scrollIntoView({block:'center'})"><iframe inert tabindex="-1" title="Design ${i+1}" sandbox="allow-scripts" srcdoc="${esc(mixDoc(m))}"></iframe></button>`).join('')
 pickMix(0)
}
function pickMix(i){
 mixPick=i;let m=mixBatch[i]
 const controls=$('#mixControls'),motion=by(mixId).type==='Motion'
 controls.innerHTML=`<label>Pattern<select data-k="v">${opts(by(mixId).variants,m.v)}</select></label>
 <label>${motion&&/^(bg-|kin-|ripple)/.test(m.id)?'Frame':'Layout'}<select data-k="layout">${opts(motion&&/^(bg-|kin-|ripple)/.test(m.id)?['Full','Window','Portrait','Panorama','Oval','Slant']:layouts,m.layout||0)}</select></label>
 ${motion?'':'<label>Surface<select data-k="material">'+opts(materials,m.material||0)+'</select></label>'}
 <label>Entrance<select data-k="animation">${opts(entrances,m.animation||0)}</select></label>
 <label>Duration (ms)<input type="range" min="200" max="1400" step="10" data-k="speed" value="${m.speed||560}"></label>
 <label>Mode<select data-k="dark"><option value="1" ${m.dark?'selected':''}>Dark</option><option value="0" ${!m.dark?'selected':''}>Light</option></select></label>
 ${motion?`<label>Hue<input type="range" min="0" max="359" data-k="h" value="${m.h}"></label>`:`<label>Accent<input data-k="accent" type="color" value="${m.accent}"></label>
 <label>Finish<select data-k="finish">${opts(finishes,m.finish)}</select></label>
 <label>Typeface<select data-k="font">${opts(mixFonts,m.font)}</select></label>
 <label>Weight<select data-k="weight">${[400,500,600,700].map(w=>`<option ${w===m.weight?'selected':''}>${w}</option>`).join('')}</select></label>
 <label>Radius<input data-k="radius" type="range" max="42" value="${m.radius}"></label><label>Spacing<input data-k="gap" type="range" min="4" max="24" value="${m.gap}"></label>`}`
 controls.insertAdjacentHTML('beforeend','<button class="outline" onclick="renderMix()">Replay</button>')
 controls.oninput=e=>{let k=e.target.dataset.k;if(k){m[k]=k==='accent'?e.target.value:k==='dark'?!!+e.target.value:+e.target.value;renderMix()}}
 renderMix()
}
function renderMix(){
 const html=esc(mixDoc(mixBatch[mixPick]))
 $('#mixLive').innerHTML=`<iframe title="Live remix" srcdoc="${html}"></iframe>`
 document.querySelectorAll('.mixGrid button').forEach((b,i)=>b.setAttribute('aria-pressed',i===mixPick))
 $('.mixGrid button[aria-pressed=true] iframe').srcdoc=mixDoc(mixBatch[mixPick])
}
function saveMix(){
 const m=structuredClone(mixBatch[mixPick])
 if(custom.some(c=>JSON.stringify(c)===JSON.stringify(m)))return toast('Style already saved')
 custom.unshift(m);if(write('mixSaved',custom))toast('Saved in Remix');savedMixes()
}
function savedMixes(){
 const rows=custom.map((m,i)=>m.id!==mixId?'':`<button class="outline" onclick="mixBatch[0]=structuredClone(custom[${i}]);pickMix(0);$('#mixLive').scrollIntoView({block:'center'})"><i style="background:${m.accent};width:16px;height:16px;border-radius:50%"></i>${esc(by(m.id).variants[m.v])} · ${menuNames(by(m.id))[m.layout||0]} · ${entrances[m.animation||0]} · ${m.dark?'Dark':'Light'}</button>`).join('')
 $('#mixSaved').innerHTML=rows?'<h2 class="intro">Your saved styles</h2><div class="line">'+rows+'</div>':''
}
function objectsPage(){
 if(!window.THREE){ensureAsset('three.js',objectsPage,'objects');return}
 main.innerHTML='<div class="sectionhead"><h1>3D studio</h1><span>130 objects · Oddkit & Lucide</span></div><section id="objectHost"></section>'
 const host=$('#objectHost')
 if(typeof objectStudio==='function')cleanupStudio=objectStudio(host,0)
}
