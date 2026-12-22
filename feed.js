let genre='All',playlist=[],activeIndex=0,quickVariant=0,quickDark=true,quickLook='Original',lastKey=''
const viewer=document.createElement('dialog')
viewer.className='pager';document.body.append(viewer)
const lookOptions=['Original','Midnight','Botanical','Studio','Style guide']
function palette(look,dark){

 if(!look||look==='Original')return ''
 const c=guide.colors
 const palettes={
 Midnight:['#101326','#192044','#375ad3','#262d59','#f4f6ff','#c0c6e1','#48517b','14px'],
 Botanical:['#09211c','#13332c','#107050','#22473c','#f7fff9','#b9d4cc','#45665d','24px'],
 Studio:['#201c1b','#302928','#ae392c','#453336','#fff9ee','#d6c5b6','#67534e','4px'],
 'Style guide':[c[1],c[2],c[0],c[6],c[8],c[7],c[3],guide.radius+'px']}
 let [bg,paper,accent,soft,ink,muted,line,r]=palettes[look]
 if(!dark&&look!=='Style guide'){bg='#f1f1f5';paper='#ffffff';soft='#ededf3';ink='#19191f';muted='#474756';line='#c6c7cd'}
 return `:root,:root.dark{--bg:${bg};--paper:${paper};--accent:${accent};--soft:${soft};--ink:${ink};--muted:${muted};--line:${line};color-scheme:${lum(bg)>.5?'light':'dark'}}.kit .box,.kit button,.kit input,.kit select,.kit textarea{border-radius:${r}}.kit button.primary{background:${accent}!important;color:${onColor(accent)}!important}.kit{${look==='Style guide'?`font-family:"${guide.font}",sans-serif;font-size:${guide.size}px`:''}}`
}
function kind(x){
 if(x.genre)return x.genre
 if(x.type!=='Motion')return x.type
 return ({orbit:'Shapes',aurora:'Backgrounds',typewave:'Typography',reveal:'Typography',bounce:'Shapes',burst:'Shapes',ripple:'Shapes',flip:'Shapes'})[x.id]||'Interactions'
}
function setGenre(n){genre=n;limit=18;browse()}
function chooseType(n){
 if(type!==n)genre='All'
 type=n
 if(['Motion','Illustrations','Icons'].includes(n))cat=0
 limit=18;browse()
}
function motionFilters(){
 return `<div class="motionfilter">${['All','Product','Transitions','Spatial','Interactions','Backgrounds','Typography','Shapes'].map(n=>`<button class="${genre===n?'on':''}" aria-pressed="${genre===n}" onclick="setGenre('${n}')">${n}</button>`).join('')}<button class="outline push" onclick="startFeed()">${ico('maximize',16)} Viewer</button><button class="outline" onclick="pauseFeed(this)">${document.body.classList.contains('paused')?'Play previews':'Pause previews'}</button></div>`
}
function startFeed(){if(playlist.length)quickView(playlist[0].id);else toast('No matching resources')}
function pauseFeed(b){document.body.classList.toggle('paused');b.textContent=document.body.classList.contains('paused')?'Play previews':'Pause previews';syncFrames()}
function syncFrames(){
 const paused=document.body.classList.contains('paused')||viewer.open||document.hidden
 document.querySelectorAll('.thumb iframe').forEach(f=>f.contentWindow?.postMessage({oddkitPaused:paused||!visibleFrames.has(f)},'*'))
}
const visibleFrames=new Set()
const frameObserver=new IntersectionObserver(entries=>{
 for(const e of entries){
 const frame=e.target
 if(!frame.isConnected){frameObserver.unobserve(frame);visibleFrames.delete(frame);continue}
 if(e.isIntersecting){
 visibleFrames.add(frame)
 if(!frame.srcdoc){const x=by(frame.dataset.sample)
 frame.onload=()=>syncFrames()
 let html=doc(x,0,'en-US','default',true)
 if(x.type==='Components'&&!x.landing){
 const colors=['#263247','#2a243b','#1d3433','#33243a','#30304b','#362d23','#2a273b','#203044','#153530','#232641','#262439','#39242e','#272b41','#242834']
 const bg=colors[x.cat],light=['#a899fc','#f4a094','#84d2c5','#f1cc8f','#a2b6ed'][x.id.length%5]
 html=html.replace('</style>',`main{background:radial-gradient(ellipse at 20% 0%,${light}33,transparent 70%),${bg}}.kit>.box{box-shadow:0 15px 44px #08071b33,inset 0 1px #ffffff11;background:#16161ef2;border-color:#ffffff1c}.kit .box{border-radius:18px}.kit{--accent:#6640ca}.kit button.primary{box-shadow:inset 0 1px #ffffff40,0 3px 10px #1c114638}</style>`)
 }
 const patch=`<style>body{overflow:hidden}html{scrollbar-width:none}main{padding:10px}main:has(.reel,.landing){padding:0;min-height:100vh}.kit .reel,.kit .landing{height:100vh;min-height:0;aspect-ratio:auto}html[data-gallery] .kit .piece{translate:0 -8px}.scene+.row{display:none}.scene{height:100vh!important;border-radius:0!important}main:has(.scene){padding:0}.kit:has(.scene){max-width:none}.kit{animation:arrive .18s ease both}@keyframes arrive{from{opacity:.67}}@media(prefers-reduced-motion:reduce){.kit{animation:none}}</style><script>let frozen=false;const raf=window.requestAnimationFrame.bind(window);let queue=new Map(),count=0;window.requestAnimationFrame=fn=>{if(!frozen)return raf(fn);queue.set(++count,fn);return count};window.addEventListener('message',e=>{if(e.source!==parent||typeof e.data?.oddkitPaused!=='boolean')return;window.oddkitPaused=frozen=e.data.oddkitPaused;document.getAnimations().forEach(a=>{if(frozen&&a.playState==='running'){a.pause();a.oddPaused=true}else if(!frozen&&a.oddPaused){a.play();a.oddPaused=false}});if(!frozen){queue.forEach(fn=>raf(fn));queue.clear()}})</script>`
 const autoplay=x.id.startsWith('joy-')?`<script>if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let k=0;const step=()=>{if(!window.oddkitPaused&&!document.hidden){const options=document.querySelectorAll('.kit button');options[k++%options.length]?.click()}};setTimeout(step,800);setInterval(step,2800)}</script>`:''
 frame.srcdoc=html.replace('<html ','<html data-gallery="yes" ').replace('</body>',autoplay+'</body>').replace('<body>',patch+'<body>')
 }}else visibleFrames.delete(frame)
 }
 syncFrames()
},{rootMargin:'40px'})
function setupFrames(){
 frameObserver.disconnect();visibleFrames.clear()
 main.querySelectorAll('iframe[data-sample]').forEach(f=>frameObserver.observe(f))
}
new MutationObserver(changes=>{if(changes.some(m=>[...m.addedNodes,...m.removedNodes].some(e=>e.nodeType===1&&(e.matches('iframe[data-sample]')||e.querySelector('iframe[data-sample]')))))setupFrames()}).observe(main,{subtree:true,childList:true})
document.addEventListener('visibilitychange',syncFrames)
function mini(x){return `<div class="thumb sample"><iframe data-sample="${x.id}" inert tabindex="-1" title="${esc(x.name)} sample" sandbox="allow-scripts" style="border:0;width:150%;height:150%;scale:.667"></iframe></div>`}
function quickView(id){
 if(!$('#results'))playlist=Array.from(main.querySelectorAll('.meta a')).map(a=>by(a.hash.slice(1))).filter(x=>x?.fn)
 activeIndex=playlist.findIndex(x=>x.id===id)
 if(activeIndex<0)playlist=[by(id)],activeIndex=0
 quickVariant=0;quickDark=true;quickLook='Original';paintQuick()
 viewer.showModal();syncFrames();viewer.querySelector('[aria-label="Close preview"]').focus()
}
function advance(d){activeIndex=(activeIndex+d+playlist.length)%playlist.length;quickVariant=0;quickLook='Original';paintQuick();viewer.querySelector(d>0?'[aria-label="Next"]':'[aria-label="Previous"]').focus()}
function paintQuick(){
 const x=playlist[activeIndex]
 viewer.innerHTML=`<div class="rowbar"><h2 id="qTitle">${esc(x.name)}</h2><span class="tag">${x.type==='Motion'?kind(x):cats[x.cat]}</span><span class="push">${heart(x.id)}</span><button class="single" aria-label="Close preview" onclick="viewer.close()">${ico('x')}</button></div>
 <iframe title="Interactive example"></iframe>
 <div class="rowbar selects"><select aria-label="Variant" onchange="quickVariant=+this.value;playQuick()">${opts(liveVariants(x),quickVariant)}</select>${x.type!=='Motion'?`<select aria-label="Style" onchange="quickLook=lookOptions[+this.value];playQuick()">${opts(lookOptions,lookOptions.indexOf(quickLook))}</select>`:''}
 <button aria-label="Toggle sample theme" class="single" onclick="quickDark=!quickDark;playQuick();this.innerHTML=ico(quickDark?'sun':'moon')">${ico(quickDark?'sun':'moon')}</button>
 <button aria-label="Replay" class="single" onclick="playQuick()">${ico('rotate-ccw',17)}</button>
 <button aria-label="Previous" class="outline single push" onclick="advance(-1)">${ico('arrow-left',17)}</button><span class="counter">${activeIndex+1} / ${playlist.length}</span><button aria-label="Next" class="outline single" onclick="advance(1)"><span style="rotate:180deg">${ico('arrow-left',17)}</span></button></div>
 <div class="lower"><span id="qMessage" role="status">${liveVariants(x).length} variants · MIT</span><button class="outline push" onclick="copyQuick(false)">Copy React</button><button class="outline" onclick="copyQuick(true)">Copy prompt</button><a class="btn solid" href="#${x.id}" onclick="viewer.close()">Details</a></div>`
 viewer.setAttribute('aria-labelledby','qTitle');playQuick()
}
function playQuick(){const x=playlist[activeIndex];const style=viewer.querySelector('[aria-label=Style]');if(style){style.hidden=x.landing||quickVariant===0;if(style.hidden)quickLook='Original';style.selectedIndex=lookOptions.indexOf(quickLook)}viewer.querySelector('[aria-label=Variant]').hidden=x.landing;viewer.querySelector('iframe').srcdoc=doc(x,quickVariant,'en-US','default',quickDark,100,false,x.type==='Motion'?'Original':quickLook)}
async function copyQuick(prompt){
 const x=playlist[activeIndex],look=x.type==='Motion'?'Original':quickLook
 const content=prompt?`Create a responsive React ${x.name} in the ${liveVariants(x)[quickVariant]} variant. ${x.desc} Use ${look} styling and a ${quickDark?'dark':'light'} theme. Support keyboard navigation, reduced motion and RTL. ${x.notes} ${palette(look,quickDark)}`:react(x,quickVariant,'en-US','default',quickDark,100,false,look)
 try{await navigator.clipboard.writeText(content);$('#qMessage').textContent='Copied to clipboard'}catch{viewer.close();copy(content)}
}
viewer.onkeydown=e=>{if(e.target.closest('select'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1)}}
viewer.onclick=e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}}
viewer.onclose=()=>{viewer.replaceChildren();if(page==='favorites'&&$('#results'))results();syncFrames()}
main.addEventListener('click',e=>{
 const el=e.target.closest('.thumb')
 if(el){const a=el.closest('.card')?.querySelector('.meta a');if(!a)return;const x=by(a.hash.slice(1));if(x?.fn)quickView(x.id);else a.click()}
})
window.addEventListener('hashchange',()=>{if(viewer.open)viewer.close()})

