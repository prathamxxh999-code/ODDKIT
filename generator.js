const remember=new Map()
function newSet(x){
 const shuffled=()=>{let a=[0,1,2,3,4,5];for(let i=5;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const hist=remember.get(x.id)||[]
 let best,score=Infinity
 for(let j=0;j<36;j++){
 const art=shuffled(),layouts=shuffled(),animation=shuffled()
 const set=layouts.map((layout,i)=>{
 const a=art[i],m=randomMix(x,i)
 return {...m,layout,art:a,seed:Math.random()*6,material:[2,4,1,3,0,5][a],accent:inks[a],radius:[34,4,12,26,0,14][a],font:[0,0,5,0,1,0][a],gap:[12,10,9,13,8,14][a],weight:[600,700,500,600,500,600][a],finish:[0,3,1,0,1,0][a],animation:animation[i]+1,speed:350+50*Math.floor(Math.random()*10),v:x.id==='login'?+(layout===2):Math.floor(Math.random()*x.variants.length)}
 })
 const cost=set.reduce((n,m)=>n+hist.filter(old=>old.layout===m.layout&&old.art===m.art).length+(hist[0]?.art===m.art&&m===set[0]?5:0),0)
 if(cost<score){best=set;score=cost}
 }
 if(!hist.length){const i=best.findIndex(m=>m.art===0);const center=best.find(m=>m.layout===0);center.layout=best[i].layout;best[i].layout=0;if(x.id==="login")best.forEach(m=>m.v=+(m.layout===2));[best[0],best[i]]=[best[i],best[0]]}
 remember.set(x.id,[...best,...hist].slice(0,24))
 return best
}
function drawOptions(){
 $('.mixGrid').innerHTML=mixBatch.map((m,i)=>`<button aria-label="Use design ${i+1}" onclick="pickMix(${i});$('#mixLive').scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'})"><iframe loading="lazy" inert tabindex="-1" title="Design ${i+1}" sandbox="allow-scripts" srcdoc="${esc(mixDoc(m,true))}"></iframe><span>${esc(menuNames(by(m.id))[m.layout||0])} · ${by(m.id).type==='Motion'?entrances[m.animation]:looks[m.art]||'Classic'}</span></button>`).join('')
}
roll=function(){mixBatch=newSet(by(mixId));drawOptions();pickMix(0)}
mixReact=function(){const m=mixBatch[mixPick];return react(styled(m),m.v,'en-US','default',m.dark,100,false,m)}
mixDoc=function(m,still=false){
 let html=doc(styled(m,still),m.v,'en-US','default',m.dark,100,false,m)
 if(still)html=html.replace('<body>',`<style>html{overflow:hidden}*,main{animation:none!important}</style><script>const media=matchMedia.bind(window);window.matchMedia=q=>q.includes('reduced-motion')?media('all'):media(q);let ticks=0;const step=requestAnimationFrame.bind(window);window.requestAnimationFrame=fn=>ticks++<3?step(fn):0</script><body>`)
 return html
}
const oldPick=pickMix
pickMix=function(i){
 oldPick(i)
 const m=mixBatch[i],x=by(m.id),c=$('#mixControls');clearTimeout(c.delay)
 c.querySelector('[data-k=layout]').innerHTML=opts(menuNames(x),m.layout||0)
 if(x.type==='Motion'){c.querySelector('[data-k=dark]').parentElement.remove()}else{
 c.insertAdjacentHTML('afterbegin',`<label>Art direction<select data-k="art">${opts(looks,m.art||0)}</select></label>`)
 }
 c.querySelector('[data-k=speed]').previousSibling.textContent='Duration · '+(m.speed||560)+' ms'
 c.oninput=e=>{
 const k=e.target.dataset.k;if(!k)return
 m[k]=k==='accent'?e.target.value:k==='dark'?!!+e.target.value:+e.target.value
 if(k==='speed')e.target.previousSibling.textContent='Duration · '+m.speed+' ms'
 if(m.id==='login'&&k==='layout'){m.v=+(m.layout===2);c.querySelector('[data-k=v]').value=m.v}
 if(m.id==='login'&&k==='v'&&m.layout===2&&!m.v){m.layout=0;c.querySelector('[data-k=layout]').value=0}
 if(k==='art'&&m.seed==null)m.seed=0
 clearTimeout(c.delay)
 if(e.target.matches('input'))c.delay=setTimeout(()=>{if(c.isConnected)renderMix()},120);else renderMix()
 }
 updateLabels()
}
function updateLabels(){
 document.querySelectorAll('.mixGrid button').forEach((b,i)=>{let m=mixBatch[i];b.lastChild.textContent=menuNames(by(m.id))[m.layout||0]+' · '+(by(m.id).type==='Motion'?entrances[m.animation]:looks[m.art]||'Classic')})
}

renderMix=function(){
 
 const m=mixBatch[mixPick]
 $('#mixLive').innerHTML=`<iframe title="Live remix" sandbox="allow-scripts allow-downloads allow-forms" srcdoc="${esc(mixDoc(m))}"></iframe>`
 document.querySelectorAll('.mixGrid button').forEach((b,i)=>b.setAttribute('aria-pressed',i===mixPick))
 $('.mixGrid button[aria-pressed=true] iframe').srcdoc=mixDoc(m,true)
 updateLabels()
}
const originalRemix=remixPage
remixPage=function(){
 originalRemix()
 main.querySelector('.sectionhead').innerHTML=`<h1>Remix</h1><div class="line"><button class="outline" onclick="download('Oddkit-'+mixId+'.json',JSON.stringify(mixBatch[mixPick]),'application/json')">Export style</button><button class="outline" onclick="$('#loadStyle').click()">Import style</button><input type="file" id="loadStyle" accept=".json" hidden></div>`
 $('#loadStyle').onchange=async e=>{
 try{
 const file=e.target.files[0];if(!file||file.size>3000)throw Error()
 const m=JSON.parse(await file.text()),x=by(m.id)
 if(!x?.fn||typeof m.dark!=='boolean'||typeof m.accent!=='string'||!/^#[0-9a-f]{6}$/i.test(m.accent)||!Number.isFinite(m.seed)||Math.abs(m.seed)>10)throw Error()
 const max={layout:5,v:x.variants.length-1,animation:6,art:5,gap:24,weight:700,speed:1400,h:359,material:5,font:5,radius:42,finish:4}
 if(!Object.entries(max).every(([k,n])=>Number.isInteger(m[k])&&m[k]>=0&&m[k]<=n)||Object.keys(m).some(k=>![...Object.keys(max),'id','accent','dark','seed'].includes(k)))throw Error()
 if(m.id!==mixId){history.pushState(null,'','#remix-'+m.id);remixPage()}
 mixBatch[0]=m;pickMix(0);toast('Style loaded')
 }catch{toast('Choose a valid Oddkit style file')}finally{e.target.value=''}
 }
}


