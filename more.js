const systems=[
 ['Material Design','Google','m3.material.io'],['Carbon','IBM','carbondesignsystem.com'],['Fluent 2','Microsoft','fluent2.microsoft.design'],['Primer','GitHub','primer.style'],['Spectrum','Adobe','spectrum.adobe.com'],['Atlassian Design','Atlassian','atlassian.design'],['GOV.UK','Government Digital Service','design-system.service.gov.uk'],['USWDS','U.S. government','designsystem.digital.gov'],['Pajamas','GitLab','design.gitlab.com'],['Radix UI','WorkOS','www.radix-ui.com'],['Ant Design','Ant Design','ant.design'],['Mantine','Mantine','mantine.dev'],['shadcn/ui','shadcn','ui.shadcn.com'],['Open UI','Community proposals','open-ui.org']]
const refs=[['60fps','Motion and storyboards','60fps.design'],['MotionSites','Website templates','motionsites.ai'],['Design Spells','Interaction details','designspells.com'],['Prompt Motion','Motion prompts','prompt-motion.com']]
function directory(){
 const match=n=>n.join(' ').toLowerCase().includes(q.trim().toLowerCase())
 const links=a=>a.filter(match).map(([n,author,url],i)=>`<a class="entry" href="https://${url}/" rel="noopener noreferrer" target="_blank"><span class="siteMark" aria-hidden="true">${siteMark(url)}</span><div><b>${n}</b><div class="sub">${author}</div></div><span class="push">${ico('external-link',17)}</span></a>`).join('')||'<p>No matches</p>'
 main.innerHTML=page==='systems'?`<h1>Design systems</h1><div class="intro"><p>Official documentation, libraries and standards. Each site has its own license and terms.</p></div><div class="grid">${links(systems)}</div><div class="intro"><h2>Motion inspiration</h2><p>Browse the original galleries and prompt collections.</p></div><div class="grid">${links(refs)}</div>`:
 `<h1>My submissions</h1><div class="intro"><p>These private submissions stay in this browser. Export a copy to move them to another device.</p></div><div class="line"><button class="solid" onclick="contribute()">${ico('plus')} Contribute</button>${mine.length?`<button class="outline" onclick="download('contributions.json',JSON.stringify(mine,null,2))">Export JSON</button>`:''}</div><div class="stack">${mine.filter(x=>match(Object.values(x))).map(x=>`<article class="bench" style="padding:18px;overflow-wrap:anywhere"><div class="line"><h3>${esc(x.title)}</h3><span class="tag">Saved locally</span></div><div class="sub">${esc(x.author)} · ${esc(x.license)} · ${esc(x.category)}</div><p>${esc(x.summary)}</p><details><summary>React source</summary><pre>${esc(x.code)}</pre></details></article>`).join('')||'<p>No submissions found.</p>'}</div>`
}
function contribute(){
 popup('Contribute a component',`<form class="stack"><p>Save a private submission in this browser. Your code stays local and is never executed.</p>
 <label>Component name<input name="title" maxlength="80" required pattern=".*\\S.*"></label><label>Author<input name="author" required maxlength="80" pattern=".*\\S.*"></label>
 <label>Category<select name="category">${cats.slice(1).map(c=>'<option>'+esc(c)+'</option>').join('')}</select></label>
 <label>License<select name="license"><option>MIT</option><option>Apache-2.0</option><option>BSD-3-Clause</option><option>CC0-1.0</option></select></label>
 <label>Description<textarea name="summary" maxlength="600" required></textarea></label><label>React source<textarea name="code" maxlength="100000" required spellcheck="false" placeholder="export default function Example() { … }"></textarea></label>
 <label style="display:block"><input type="checkbox" required> I have the rights to share this code.</label>
 <div role="alert"></div><button class="solid">Submit locally</button></form>`)
 dialog.querySelector('form').onsubmit=e=>{
 e.preventDefault();const item=Object.fromEntries(new FormData(e.target));let error=e.target.querySelector('[role=alert]')
 if(Object.values(item).some(v=>!v.trim())){error.textContent='Please fill in all fields.';return}
 if(!write('mine',[item,...mine])){error.textContent='Browser storage unavailable or full. Export saved entries before trying again.';return}
 mine.unshift(item);dialog.close();location.hash='submissions';route();toast('Saved in this browser')
 }
}
function about(){
 popup('About Oddkit',`<div class="stack"><img width="155" src="oddkit.svg" alt="Oddkit"><button id="videoSetting" class="outline" onclick="toggleFilm()">${playing?'Pause background video':'Play background video'}</button><p>${items.filter(x=>x.type==='Components').length} original React samples, 13 web categories, 6 UI kits, 32 motion studies, 8 illustrations and 9 icon packs.</p>
 <h3>Available now</h3><p>Interactive previews, code, prompts and downloads. Favorites and submissions are stored in this browser. Motion studies have playback controls.</p>
 <h3>Future features</h3><p>Account sync, moderation, publishing, payments, a live community feed and AI generation. Authentication and commerce samples use local demo data.</p>
 <h3>Credits</h3><p>Oddkit samples and original SVGs use the MIT license. Official directory marks belong to their respective owners. The Candy illustrations and kit and component cover photography were generated with OpenAI. Lucide glyphs are credited separately under ISC and MIT. The background video was supplied by the site owner and is excluded from the sample license. Interface assets include <a href="lucide.txt" target="_blank">Lucide</a>, <a href="dm.txt" target="_blank">DM Sans</a>, <a href="inter.txt" target="_blank">Inter</a> <a href="three.txt" target="_blank">Three.js</a> and <a href="fflate.txt" target="_blank">fflate</a>.</p><button class="outline" onclick="download('LICENSE.txt',license)">Download license</button></div>`)
}
function backToList(){if(history.state?.kit)history.back();else location.hash='explore'}
function saveList(){
 history.replaceState({kit:true,page,cat,type,q,sort,view,limit,genre,artFilter,scroll:scrollY},'',location.href)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a&&by(a.hash.slice(1))&&!by(location.hash.slice(1)))saveList()
},true)
const originalRoute=route
window.onhashchange=()=>{
 const s=history.state,id=location.hash.slice(1)
 if(by(id)){if(!s)history.replaceState({kit:true},'',location.href);originalRoute();return}
 if(s?.page){if(typeof cleanupStudio==="function"){cleanupStudio();cleanupStudio=null}({page,cat,type,q,sort,view,limit,genre}=s);artFilter=s.artFilter||'All';search.value=q;menu(false);browse();scrollTo(0,s.scroll);return}
 originalRoute()
}
function narrow(){search.placeholder=innerWidth<660?'Search resources':'Search components, UI kits, icons...';if(innerWidth>1100)menu(false)}
narrow();window.addEventListener('resize',narrow)

function motionTools(){return '<div class="line" style="margin:0 0 16px"><button class="outline" onclick="toggleMotion(this)">'+(document.body.classList.contains('paused')?'Play previews':'Pause previews')+'</button><a class="btn" href="#systems">Inspiration directory</a></div>'}
function toggleMotion(btn){btn.textContent=document.body.classList.toggle('paused')?'Play previews':'Pause previews'}


function siteMark(host){
return brandMarks[host]?'<img alt="" src="'+brandMarks[host]+'">':'<svg viewBox="0 0 32 32"><rect x="3" y="5" width="23" height="26" rx="4" fill="#423673"/><rect x="4" y="3" width="24" height="25" rx="4" fill="#8e68e9"/><path d="M9 4v23" stroke="#e5d6ff" stroke-width="2"/><path d="M18 6Q19 15 26 15Q19 16 18 23Q17 16 11 15Q17 15 18 6Z" fill="#ffec93"/></svg>'
}
