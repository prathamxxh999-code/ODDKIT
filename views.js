function viewLinks(){
 const entries=[['explore','Gallery','grid-2x2'],['library','Library','rows-3'],['motion-room','Motion','gallery-horizontal-end']]
 return entries.map(([hash,label,icon])=>`<a href="#${hash}" class="${page===hash&&!cat?'on':''}" ${page===hash&&!cat?'aria-current="page"':''}>${ico(icon,19)}${label}</a>`).join('')
}
function viewPicker(){
 return `<div class="switchView" role="group" aria-label="View">${[['grid','Gallery','grid-2x2'],['list','Library','rows-3'],['film','Motion','gallery-horizontal-end']].map(([v,n,i])=>`<button class="single" title="${n}" aria-label="${n} view" aria-pressed="${view===v}" onclick="switchView('${v}')">${ico(i,17)}</button>`).join('')}</div>`
}
function switchView(v){
 if(v==='film'){location.hash='motion-room';return}
 if(page==='motion-room'||page==='library'&&v==='grid'||page==='explore'&&v==='list'){
 const next=v==='list'?'library':'explore'
 if(page!=='motion-room'){
 saveList()
 const s={kit:true,page:next,cat,type,q,sort,view:v,limit,genre,scroll:0}
 history.pushState(s,'','#'+next);window.onhashchange()
 }else location.hash=next
 return
 }
 view=v;browse()
}
function compactRow(x){
 const info=x.type==='Illustrations'?x.info+' · PNG':x.info||liveVariants(x).length+' patterns'
 return `<article class="resourceRow" data-type="${x.type}"><a class="rowtitle" href="#${x.id}"><span class="rowGlyph">${ico(x.type==='Motion'?'gallery-horizontal-end':cs[x.cat]||({Icons:'shapes',Illustrations:'image','UI kits':'layers'})[x.type],20)}</span><span>${esc(x.name)}<small title="${esc(x.desc)}">${esc(x.desc)}</small><em>${x.type} · ${info}</em></span></a><span class="rowtype">${x.type==='Components'?cats[x.cat]:x.type}</span><span class="rowcount">${info}</span><span class="rowactions">${x.fn?`<button class="single" title="Preview" aria-label="Preview ${esc(x.name)}" onclick="quickView('${x.id}')">${ico('eye',18)}</button><button class="single rowcopy" title="Copy React" aria-label="Copy React for ${esc(x.name)}" onclick="copy(react(by('${x.id}')))">${ico('copy',17)}</button>`:`<a class="single btn" aria-label="View ${esc(x.name)}" href="#${x.id}">${ico('eye',18)}</a>`}${heart(x.id)}</span></article>`
}
function hiddenFilm(){
 const film=document.createElement('dialog')
 film.className='secretFilm'
 film.setAttribute('aria-label','Oddkit hidden film')
 film.innerHTML='<video src="face.mp4" poster="oracle.jpg" aria-label="Reflective violet portrait" controls muted playsinline></video><button aria-label="Close film">'+ico('x',20)+'</button>'
 const video=film.querySelector('video')
 film.querySelector('button').onclick=()=>film.close()
 film.onclick=e=>{if(e.target===film)film.close()}
 film.onclose=()=>{video.pause();film.remove();removeEventListener('hashchange',leave)}
 function leave(){film.close()}
 addEventListener('hashchange',leave)
 document.body.append(film)
 film.showModal()
 video.play().catch(()=>{})
}
function heading(){
 const names={heroes:'Heroes',library:'Library',favorites:'Favorites','motion-room':'Motion'}
 if(!names[page]&&!cat)return ''
 if(page==='heroes')return heroTools();const n=names[page]||cats[cat]
 return `<div class="sectionhead"><h1>${n}</h1>${page==='motion-room'?`<button class="motionSpark" aria-label="Play hidden film" onclick="hiddenFilm()">${ico("sparkles",19)}</button><span>${items.filter(x=>x.type==='Motion').length} studies · ${items.filter(x=>x.type==='Motion').reduce((a,x)=>a+x.variants.length,0)} variations</span>`:''}</div>`
}
function galleryCard(x){
 const info=x.info||liveVariants(x).length+' patterns'
 return `<article class="card" data-kind="${x.type}">${thumb(x)}${x.fn?`<div class="expose"><button title="Copy React" class="inlineCopy" aria-label="Copy React for ${esc(x.name)}" onclick="copy(react(by('${x.id}')))">${ico('copy',16)} React</button><button class="previewOpen" title="Quick preview" aria-label="Preview ${esc(x.name)}" onclick="quickView('${x.id}')">${ico("maximize",16)}</button></div>`:''}<div class="meta"><div><a href="#${x.id}">${esc(x.name)}</a><div class="sub">${x.type==='Components'?cats[x.cat]:x.type==='Motion'?kind(x):x.type} <span>·</span> ${info}</div></div>${heart(x.id)}</div></article>`
}
const searchCache=new WeakMap()
function matchesItem(x){
 if(!q.trim())return true
 const normalized=s=>s.toLowerCase().replace(/[-_]/g,' ').trim()
 let aliases={fab:'fab floating action',otp:'verification passcode','joy-orbit':'switch dark light toggle', 'toggle':'switch toggle',navbar:'header menu',dialog:'modal popup',textarea:'multiline',select:'dropdown',combobox:'autocomplete',heart:'like',slider:'range',button:'call to action cta',table:'data grid list',spinner:'loader loading','sign-up':'register signup',login:'sign in signin'}
 const content=searchCache.get(x)||normalized([x.name,x.desc,x.id,x.type,x.genre,x.type==='Motion'?'motion prompt animation':'',x.fn?'component prompt react code':'',x.key,aliases[x.id],x.type==='UI kits'?x.variants.map(id=>by(id).name).join(' '):'',cats[x.cat],...x.variants].join(' '))
 searchCache.set(x,content);return normalized(q).split(/\s+/).every(t=>content.includes(t)||t.length>3&&t.endsWith('s')&&content.includes(t.slice(0,-1)))
}
function refreshMode(){
 document.body.classList.toggle('motionRoom',page==='motion-room'&&!by(location.hash.slice(1)))
 document.body.classList.toggle('compactMode',page==='library'&&!by(location.hash.slice(1)))
}
addEventListener('DOMContentLoaded',refreshMode)
new MutationObserver(refreshMode).observe(main,{childList:true})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('open')){menu(false);$('header .mobile').focus()}
 if(e.key!=='Tab'||!document.body.classList.contains('open'))return
 const focusables=[...document.querySelectorAll('aside a,aside button')],first=focusables[0],last=focusables.at(-1)
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
},true)
