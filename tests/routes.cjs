const {chromium}=require('playwright-core'),fs=require('fs'),url=process.argv[2]||'https://oddkit-marketplace.vercel.app/',prefix=process.argv[3]||require('node:os').tmpdir()+'/oddkit-'
;(async()=>{const b=await chromium.launch({channel:'msedge',chromiumSandbox:true});try{
let p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errs=[],h
p.on('pageerror',e=>errs.push([h,e.stack?.slice(0,150)]));p.on('response',r=>{if(r.status()>=400)errs.push([h,r.status(),r.url().slice(0,90)])})
await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(900)
const ids=await p.evaluate(()=>items.map(x=>x.id)),screens=['explore','library','motion-room','illustrations','components','kits','systems','guide','ideas','favorites','submissions','heroes','mockups','hero-travel','playground','icon-library','objects',...Array.from({length:13},(_,i)=>'cat-'+(i+1))]
console.log('items',ids.length)
for(let w of [360,1440,320,390,430,768,1024]){
let data=[],list=[...screens,...([360,1440].includes(w)?ids:['button','reel-record','state-chart','starter','candy','outline','joy-orbit'])]
await p.setViewportSize({width:w,height:w<600?800:945})
for(h of list){
let shot=['explore','library','motion-room','guide','ideas','systems','objects','icon-library','heroes','button','reel-record','state-chart','candy','starter','outline','illustrations','kits','hero-travel','mockups','playground'].includes(h)
let r=await p.evaluate(async ([h,shot])=>{history.replaceState(null,'','#'+h);window.onhashchange();if(shot)await new Promise(r=>setTimeout(r,h==='objects'?700:100));let bad=[],clip=[]
for(let e of document.querySelectorAll('main button,main a,main label,main select,main input,main h1,main h2,header button,main iframe')){
let z=e.getBoundingClientRect();if(!z.width||e.closest('.thumb,.types,.artFilters,.motionfilter'))continue
let ancestor=e.parentElement,rail=false;while(ancestor){if(['auto','scroll'].includes(getComputedStyle(ancestor).overflowX)&&ancestor.scrollWidth>ancestor.clientWidth)rail=true;ancestor=ancestor.parentElement}if(!rail&&(z.right>innerWidth+2||z.left<-2))bad.push([e.className||e.tagName,e.textContent.trim().slice(0,16),Math.round(z.right)])
if(e.scrollWidth>e.clientWidth+4&&e.clientWidth&&getComputedStyle(e).overflowX==='hidden'&&e.tagName!=='INPUT')clip.push(e.textContent.slice(0,14))}
return [document.documentElement.scrollWidth-innerWidth,bad.slice(0,3),clip.slice(0,3),document.querySelector('main h1')?.textContent||document.querySelector('main').innerText.slice(0,16)]},[h,shot]).catch(e=>{errs.push([h,e.message.slice(0,140)]);return []})
if(shot&&[360,1440].includes(w))await p.screenshot({path:prefix+w+h+'.jpg',quality:65})
if(r[0]>1||r[1]?.length||r[2]?.length||!r[3])data.push([h,...r])
}
if(data.length||errs.length)process.exitCode=1;console.log(w,list.length,data.length,JSON.stringify(data.slice(0,3)),errs.slice(0,4));fs.writeFileSync(prefix+w+'.json',JSON.stringify({data,errs}))}
}finally{await b.close()}})()
