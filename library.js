(()=>{
function foundations(root,v,locale,state,id){
const values={
 color:['#5c34d1','#087354','#1335af','#96376e','#bd360d','#242438'],
 typography:[14,16,20,24,32,42],spacing:[4,8,12,16,24,40],radius:[0,4,8,12,20,48],shadow:[1,2,4,8,16,24],motion:[100,150,200,250,300,500]
}[id]
root.innerHTML='<div class="box col"></div>'
values.forEach((n,i)=>{
 let line=document.createElement('div');line.className='row'
 const val=id==='color'?n:id==='motion'?n+'ms':id==='typography'?n/16+'rem':n+'px'
 const style={color:'background:'+n,typography:'font-size:'+val,spacing:'width:'+val+';background:var(--accent)',radius:'background:var(--accent);border-radius:'+val,shadow:'background:var(--paper);box-shadow:0 '+n/3+'px '+val+' #7159b550',motion:'background:var(--accent);border-radius:50%;transition:transform '+val}[id]
 line.innerHTML=`<code style="flex:1">--${id}-${i+1}: ${val}</code>${v?'':`<span style="min-width:0;min-height:32px;${['spacing','typography'].includes(id)?'':'width:34px;'}${style}">${id==='typography'?'Aa':''}</span>`}`
 root.firstChild.append(line)
})
if(v) root.firstChild.style.background='var(--soft)'
if(id==='motion'&&!v){
 const b=document.createElement('button');b.textContent='Test durations';let moved=false;b.onclick=()=>{moved=!moved;root.querySelectorAll('span').forEach(e=>e.style.transform=moved?'translateY(-14px)':'none')};root.firstChild.append(b)
}
}
for(const id of ['color','typography','spacing','radius','shadow','motion'])add(1,id,id[0].toUpperCase()+id.slice(1)+' tokens','A reusable six-step '+id+' scale for web interfaces.',['Specimen','Values'],foundations)
function actions(root,v,locale,state,id){
 const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2Q12 12 2 12Q12 12 12 22Q12 12 22 12Q12 12 12 2Z"/></svg>'
 const button=(label,extra='')=>`<button ${extra} class="${v===0?'primary':''}" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;${v===2?'border-radius:32px;':''}${!v?'background:linear-gradient(#8558fa,#5623cc);box-shadow:inset 0 1px 2px #ffffff80,0 4px 10px #693adc40;':''}">${label}</button>`
 root.innerHTML=`<div class="col" style="align-items:center"><div class="row" style="justify-content:center">${({
 button:button(icon+'Generate'),
 'icon-button':button(icon,'aria-label="Add to highlights" aria-pressed="false"'),
 'split-button':button('Save')+`<select aria-label="Save format"><option>PNG</option><option>JPG</option></select>`,
 'button-group':['Left','Center','Right'].map((x,i)=>button(x,`aria-pressed="${i===0}"`)).join(''),
 'link-button':`<a class="btn ${!v?'primary':''}" style="${v===2?'border-radius:32px;padding-inline:24px':''}" href="#details">View details</a>`,
 'loading-button':button('Save changes'),
 fab:button('＋','aria-label="Create item"')
 })[id]}</div><p id="details" role="status" tabindex="-1"></p></div>`
 const feedback=root.querySelector('p')
 root.querySelectorAll('button,a').forEach(b=>{
 if(state==='disabled'){b.disabled=true;b.removeAttribute('href');b.setAttribute('aria-disabled','true')}
 if(id==='fab'&&v===2){b.textContent='＋ Create';b.style.borderRadius='30px'}else if(id==='fab')b.style.cssText+=';border-radius:50%;width:60px;height:60px;font-size:2rem'
 if(b.getAttribute('aria-pressed')==='true')b.style.outline='2px solid var(--ink)'
 const original=b.innerHTML
 function wait(){
  b.style.minWidth=b.getBoundingClientRect().width+'px';b.disabled=true;b.textContent='•••';b.setAttribute('aria-busy','true');feedback.textContent='Working…'
  if(state!=='loading')setTimeout(()=>{b.innerHTML=original;b.disabled=false;b.removeAttribute('aria-busy');feedback.textContent=id==='button'?'Generated a new palette.':'Changes saved.';if(id==='button')feedback.innerHTML+='<div style="height:24px;border-radius:8px;background:linear-gradient(90deg,hsl('+Math.random()*360+' 80% 70%),#9678ff)"></div>'},900)
 }
 if(state==='loading')wait()
 b.onclick=e=>{
 e.preventDefault();if(state!=='default'||b.disabled)return
 if(id==='link-button'){feedback.textContent='This section is linked from the action above.';feedback.focus();return}
 if(['button','loading-button'].includes(id))return wait()
 if(b.hasAttribute('aria-pressed')){
 const on=id==='button-group'||b.getAttribute('aria-pressed')!=='true'
 root.querySelectorAll('button').forEach(a=>{a.setAttribute('aria-pressed','false');a.style.outline=''})
 b.setAttribute('aria-pressed',String(on));b.style.outline=on?'2px solid var(--ink)':''
 feedback.textContent=on?(b.textContent||'Highlight added'):'Highlight removed'
 }else feedback.textContent=id==='fab'?'New item created.':'Saved as '+root.querySelector('select').value+'.'
 b.disabled=true;setTimeout(()=>b.disabled=false,450)
 }
 })
}
Object.entries({'button':'Button','icon-button':'Icon button','split-button':'Split button','button-group':'Button group','link-button':'Link as button','loading-button':'Loading button',fab:'Floating action button'}).forEach(([id,n])=>add(3,id,n,'Keyboard-friendly actions with a visible response and repeat-click protection.',['Gradient','Outline','Pill'],actions,id==='link-button'?['disabled']:['disabled','loading'], 'Local demo. Save and create actions show feedback without writing files.'))
function layout(root,v,locale,state,id){
 const block=(x,extra='')=>`<div style="min-width:0;padding:1rem;border-radius:10px;background:var(--soft);${extra}">${x}</div>`
 let gap=v?24:10
 root.innerHTML=`<div class="box col" style="gap:${gap}px;max-width:100%">${({
 container:block('Centered content','width:100%;max-width:'+(v?'32':'18')+'rem;margin:auto'),
 grid:`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(8rem,100%),1fr));gap:${gap}px">${['Design','Prototype','Publish','Measure'].map(x=>block(x)).join('')}</div>`,
 stack:['First','Second','Third'].map(x=>block(x)).join(''),
 split:`<label>Panel width <input type="range" min="25" max="75" value="50"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${block('Files')+block('Editor')}</div>`,
 header:'<small>Workspace / Website</small><h2>Website design</h2><p>Last updated today</p>',
 section:'<section><h2>Getting started</h2><p>Choose a template to begin.</p></section>'+block('Sample content'),
 footer:v?'<footer class="col" style="text-align:center;gap:24px"><strong>Studio</strong><small>© 2026 Studio</small></footer>':'<footer class="row" style="justify-content:space-between"><strong>Studio</strong><small>© 2026 Studio</small></footer>',
 shell:block('Studio')+`<div style="display:grid;gap:${gap}px;grid-template-columns:minmax(0,1fr) minmax(0,3fr)">${block('Menu')+block('Workspace','min-height:150px')}</div>`+block('Status')
 })[id]}</div>`
 const input=root.querySelector('input')
 if(input)input.oninput=()=>input.parentElement.nextElementSibling.style.gridTemplateColumns=input.value+'fr '+(100-input.value)+'fr'
}
Object.entries({container:'Container',grid:'Grid',stack:'Stack',split:'Split pane',header:'Page header',section:'Section',footer:'Footer',shell:'App shell'}).forEach(([id,n])=>add(9,id,n,'A responsive structure for arranging web content.',['Compact','Spacious'],layout))
function content(root,v,locale,state,id){
 const art=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 210"><rect width="420" height="210" fill="${v?'#1d3957':'#c4b7fc'}"/><circle cx="285" cy="87" r="57" fill="#ffdb85"/><path d="M0 200Q95 -30 285 205L420 144V210H0Z" fill="#8361de"/><path d="M0 210Q315 85 420 150V210Z" fill="#5337ad"/></svg>`
 const img=`<img loading="lazy" width="420" height="210" style="width:100%;height:auto;border-radius:12px" alt="Sunset over violet hills" src="data:image/svg+xml,${encodeURIComponent(art)}">`
 const faq=['What is included?','How do I get started?','Can I customize it?'].map((q,i)=>`<details ${!i?'open':''} name="faq"><summary style="padding:10px;cursor:pointer">${q}</summary><p>${['Source files and example styles.','Choose a sample and download the code.','Yes. Edit the tokens to match your brand.'][i]}</p></details>`).join('')
 root.innerHTML=`<div class="box col" style="${v?'background:var(--soft)':''}"></div>`
 const wrap=root.firstChild
 if(id==='image'){
 wrap.innerHTML=img;let el=wrap.firstChild;el.onerror=()=>wrap.textContent='Image unavailable · Sunset over violet hills'
 if(state==='error')el.src='data:,'
 }else if(id==='video'){
 wrap.innerHTML='<video style="width:100%;aspect-ratio:16/9" controls playsinline aria-label="Local video preview"></video><label>Choose a local video <input type="file" accept="video/*"></label><p role="status">Your file stays on this device.</p>'
 const video=wrap.firstChild;video.poster='data:image/svg+xml,'+encodeURIComponent(art);let url
 video.onerror=()=>wrap.lastChild.textContent='Unable to play. Try an MP4 or WebM video.'
 wrap.querySelector('input').onchange=e=>{if(e.target.files[0]){if(url)URL.revokeObjectURL(url);video.src=url=URL.createObjectURL(e.target.files[0]);wrap.lastChild.textContent=e.target.files[0].name}}
 return ()=>url&&URL.revokeObjectURL(url)
 }else if(id==='carousel'){
 wrap.innerHTML=img+'<div class="row"><button>Previous</button><span role="status"></span><button>Next</button><button>Play</button></div>'
 let n=0,t;const show=d=>{n=(n+d+3)%3;wrap.firstChild.style.filter='hue-rotate('+n*110+'deg)';wrap.querySelector('span').textContent=n+1+' / 3'}
 show(0);const [back,next,play]=wrap.querySelectorAll('button');back.onclick=()=>show(-1);next.onclick=()=>show(1);wrap.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')show((e.key==='ArrowRight'?1:-1)*(document.dir==='rtl'?-1:1))}
 play.onclick=()=>{if(t){clearInterval(t);t=null}else t=setInterval(()=>show(1),3000);play.textContent=t?'Pause':'Play'};return ()=>clearInterval(t)
 }else if(id==='accordion'||id==='faq'){wrap.innerHTML=(id==='faq'?'<h2>Common questions</h2>':'')+faq;if(id==='faq')wrap.querySelectorAll('details').forEach(d=>d.style.borderBottom='1px solid var(--line)');if(v)wrap.querySelectorAll('details').forEach(d=>d.removeAttribute('name'))}
 else if(id==='code-block'){
 wrap.innerHTML='<pre style="background:#19192a;padding:16px;border-radius:12px;color:#fff;overflow:auto" tabindex="0"><code><span style="color:#c9aaff">const</span> theme = <span style="color:#7deed1">"violet"</span>;</code></pre><button>Copy snippet</button>'
 wrap.lastChild.onclick=async()=>{try{await navigator.clipboard.writeText(wrap.firstChild.textContent);wrap.lastChild.textContent='Copied'}catch{let r=document.createRange();r.selectNodeContents(wrap.firstChild);getSelection().removeAllRanges();getSelection().addRange(r);wrap.lastChild.textContent='Selected · copy manually'}}
 }else if(id==='markdown'){
 wrap.innerHTML='<label>Markdown</label><textarea aria-label="Markdown" rows="4"># Hello world\nTry **bold** and *italic* text.</textarea><article></article>'
 const el=wrap.querySelector('textarea');el.oninput=()=>wrap.lastChild.innerHTML=el.value.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/^# (.+)$/gm,'<h2>$1</h2>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>').replaceAll('\n','<br>');el.oninput()
 }else if(id==='editor'){
 wrap.innerHTML='<div class="row"><button>Bold</button><button>Italic</button><button>Underline</button></div><div contenteditable role="textbox" aria-multiline="true" aria-label="Edit text" style="min-height:120px;padding:1em;border:1px solid var(--line)">Select some text to style it.</div>'
 wrap.lastChild.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}
 wrap.querySelectorAll('button').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{wrap.lastChild.focus();document.execCommand(b.textContent.toLowerCase())}})
 }else{
 wrap.innerHTML=({
 hero:img+'<h1>Make room for ideas.</h1><p>One place to collect your next project.</p><button class="primary">Explore features</button>',
 features:'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr));gap:12px">'+['Collect inspiration','Organize your work','Share with a link','Export in seconds'].map((t,i)=>`<div class="box">0${i+1}<h3>${t}</h3></div>`).join('')+'</div>',
 testimonial:'<blockquote style="margin:0;font-size:1.35rem">“We went from scattered ideas to a working prototype in one afternoon.”</blockquote><small>Mira · Design lead</small>',
 logos:'<div class="row" style="justify-content:space-evenly;font-size:1.3rem"><b>◉ Orbit</b><i>Forma</i><strong>✦ Prism</strong><b>Clove.</b></div>',
 cta:'<h2>Start your next project.</h2><button class="primary">Try the starter kit</button>',
 'site-footer':'<strong>Forma</strong><div class="row"><a href="#about">About</a><a href="#terms">Terms</a></div><small>© 2026 Forma</small>'
 })[id]
 if(v)wrap.style.textAlign='center'
 wrap.querySelectorAll('button,a').forEach(b=>b.onclick=e=>{e.preventDefault();let info=wrap.querySelector('output')||wrap.appendChild(document.createElement('output'));info.textContent=b.textContent==='Terms'?'Sample terms for this demo.':'Collect, organize and share ideas in one place.'})
 }
}
Object.entries({image:'Image with fallback',video:'Video player',carousel:'Carousel',accordion:'Accordion','code-block':'Code block',markdown:'Markdown renderer',editor:'Rich text editor',hero:'Hero section',features:'Feature grid',testimonial:'Testimonial',logos:'Logo cloud',cta:'CTA band',faq:'FAQ','site-footer':'Marketing footer'}).forEach(([id,n],i)=>add(i<7?10:13,id,n,({markdown:'Preview headings, bold and italic text.',video:'Play a local video with native controls.',editor:'Apply inline formatting with the browser editing API.'})[id]|| (i<7?'An adaptable content pattern for the web.':'A responsive landing page section with fictional sample copy.'),['Classic','Soft'],content,id==='image'?['error']:[]))
})()
