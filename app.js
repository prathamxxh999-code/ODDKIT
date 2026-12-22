const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),ico=(n,w=20)=>`<svg class="ico" aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${symbols[n]||symbols.box}</svg>`
const cats=['All categories','Foundations','Forms & inputs','Buttons & actions','Navigation','Feedback & status','Overlays','Data display','Dashboard widgets','Layout & structure','Media & content','Commerce','Auth & account','Marketing sections'],cs=['shapes','swatch-book','text-cursor-input','mouse-pointer-2','compass','bell','panels-top-left','table-2','chart-no-axes-combined','layout-template','image','shopping-bag','lock-keyhole','megaphone']
const read=(k,d)=>{try{return JSON.parse(localStorage['kitlab-'+k])??d}catch{return d}},write=(k,v)=>{try{localStorage['kitlab-'+k]=JSON.stringify(v);return true}catch{toast('Browser storage unavailable');return false}}
const fav=new Set(read('saved',[])),mine=read('mine',[]),main=$('main'),dialog=$('dialog')
let q='',cat=0,type='All',page='explore',sort='Featured',view='grid',limit=18,timer
const by=id=>items.find(x=>x.id===id),heart=id=>`<button class="single ${fav.has(id)?'liked':''}" aria-label="${fav.has(id)?'Remove from favorites':'Add to favorites'}" aria-pressed="${fav.has(id)}" onclick="save('${id}',this)">${ico('heart',21)}</button>`
function toast(s){$('#notice').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',2700)}
function save(id,b){fav.has(id)?fav.delete(id):fav.add(id);if(write('saved',[...fav]))toast(fav.has(id)?'Added to favorites':'Removed from favorites');b.outerHTML=heart(id);sidebar();if(page==='favorites'&&!by(location.hash.slice(1))&&!viewer.open)results()}
function menu(show){document.body.classList.toggle('open',show);$('.shell').inert=show;if(show)$('aside a').focus()}
function sidebar(){
 const nav=(id,n,i,extra='')=>`<a href="#${id}" class="${(id===page&&!cat)||id==='cat-'+cat?'on':''}">${ico(i,19)}${n}${extra}</a>`
 $('aside').innerHTML=`<a class="brand" href="#explore"><img src="data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIGFyaWEtbGFiZWw9Ik9kZGtpdCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMjMyIiBoZWlnaHQ9IjY0IiB2aWV3Qm94PSIwIDAgMjMyIDY0Ij48cGF0aCBkPSJNNjMuOTkgMzIuODZMNTUuMjUgMzcuOTdMNjAuNDUgNDYuNjZMNTAuMzUgNDcuNDZMNTEuMjcgNTcuNTVMNDEuODMgNTMuOTBMMzguMjggNjMuMzhMMzEuMzUgNTUuOTlMMjQuMDQgNjIuOTlMMjEuMDEgNTMuMzRMMTEuMzggNTYuNDdMMTIuODQgNDYuNDVMMi44MSA0NS4xMEw4LjQ3IDM2LjcxTDAuMDEgMzEuMTRMOC43NSAyNi4wM0wzLjU1IDE3LjM0TDEzLjY1IDE2LjU0TDEyLjczIDYuNDVMMjIuMTcgMTAuMTBMMjUuNzIgMC42MkwzMi42NSA4LjAxTDM5Ljk2IDEuMDFMNDIuOTkgMTAuNjZMNTIuNjIgNy41M0w1MS4xNiAxNy41NUw2MS4xOSAxOC45MEw1NS41MyAyNy4yOVoiIGZpbGw9IiNlM2ZmNjAiIHN0cm9rZT0iI2UzZmY2MCIgc3Ryb2tlLXdpZHRoPSIxLjIiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMTMgMzIgMzIpIiBmaWxsPSIjMTIxMTE0Ij48ZWxsaXBzZSBjeD0iMjYuNCIgY3k9IjI3IiByeD0iMy4yNSIgcnk9IjcuNiIvPjxlbGxpcHNlIGN4PSIzNy42IiBjeT0iMjciIHJ4PSIzLjI1IiByeT0iNy42Ii8+PHBhdGggZD0iTTE5IDM4UTMxIDU1IDQ1IDM3IiBmaWxsPSJub25lIiBzdHJva2U9IiMxMjExMTQiIHN0cm9rZS13aWR0aD0iMy44IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L2c+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmYWYwIiBzdHJva2Utd2lkdGg9IjkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGNpcmNsZSBjeD0iODgiIGN5PSIzOCIgcj0iMTEuNSIvPjxwYXRoIGQ9Ik0xMjggMTdWNDlNMTI4IDM4YTExLjUgMTEuNSAwIDEgMS0yMyAwYTExLjUgMTEuNSAwIDEgMSAyMyAwTTE1NyAxN1Y0OU0xNTcgMzhhMTEuNSAxMS41IDAgMSAxLTIzIDBhMTEuNSAxMS41IDAgMSAxIDIzIDBNMTY5IDE3VjQ5TTE4OCAyNkwxNzEgMzlNMTc4IDM0TDE4OSA0OU0yMDEgMjdWNDlNMjE3IDE4VjQyUTIxNyA1MCAyMjYgNDlNMjExIDI4SDIyNiIvPjwvZz48Y2lyY2xlIGN4PSIyMDEiIGN5PSIxNSIgcj0iNS4yIiBmaWxsPSIjZTNmZjYwIi8+PC9zdmc+" alt="Oddkit"></a><nav>${viewLinks()}${nav("icon-library","Icons","shapes",`<small>${iconTotal.toLocaleString("en-US")}</small>`)}${nav('playground','Playground','sliders-horizontal')}${nav('heroes','Heroes','layers')}${nav('mockups','Mockups','image')}${nav('objects','3D studio','box')}${nav('ideas','Idea studio','sparkles')}${nav('guide','Style guide','palette')}${nav('favorites','Favorites','heart','<small>'+fav.size+'</small>')}${nav('systems','Directory','blocks')}${nav('submissions','My submissions','cloud-upload')}<div class="label">Categories</div>${cats.slice(1).map((c,i)=>nav('cat-'+(i+1),c,cs[i+1])).join('')}</nav><button class="about" onclick="about()">${ico('circle-help',19)}About & settings</button>`
}
$('header').innerHTML=`<button aria-label="Open navigation" class="mobile single" onclick="menu(true)">${ico('menu')}</button><label class="search">${ico('search',21)}<input type="search" aria-label="Search resources" placeholder="Search components, UI kits, icons..."><kbd>Ctrl K</kbd></label><button id="theme" class="single push" aria-label="Toggle dark theme" onclick="theme(!document.documentElement.classList.contains('dark'))"></button><button class="solid" aria-label="Contribute" onclick="contribute()">${ico('plus')}<span class="wide">Contribute</span></button>`
document.documentElement.className='dark'
const search=$('.search input')
const hero=''
function thumb(x){
 if(x.kitArt)return kitThumb(x)
 let inner='',bg='',cls=''
 if(x.landing)return mini(x);if(x.id==='button'){cls='dots';inner=`<span class="demoBtn">${ico('sparkles',21)} Generate</span>`}
 else if(x.id==='outline'){bg='#e6f1ff';inner=`<div class="tiles">${['heart','star','bell','folder','moon','mail','image','settings'].map(n=>`<span>${ico(n,24)}</span>`).join('')}</div>`}
 else if(x.id==='toggle'){bg='linear-gradient(135deg,#ffefe6,#ffe6ee)';inner=`<div class="switches">${['#b9b6c3','#7444f5','#0cc18d'].map(c=>`<span style="--c:${c}"><i></i></span>`).join('')}</div>`}
 else if(x.id==='candy'){bg='#fafafa';inner=`<div class="flex" style="gap:0">${[0,1,2].map(i=>`<img width="29%" src="${i}.png" alt="">`).join('')}</div>`}
 else if(x.id==='text-input'||x.id==='starter'){bg='#e4f6ed';inner=`<div class="mock"><b>Email address</b><div>${ico('mail',17)} hello@oddkit.design</div></div>`}
 else if(x.type==='Motion'&&x.id!=='orbit')return mini(x)
 else if(x.cover){bg=x.bg;inner=x.cover}
 else return mini(x)
 return `<div class="thumb ${x.id==="outline"?"lineicons":x.id} ${cls} ${x.type==='UI kits'?'kitcover':''}" style="background:${bg}"><div aria-hidden="true" style="display:contents">${inner}</div></div>`
}
function card(x){return galleryCard(x)}
const order=['button','candy','stack-swipe','bg-silk','joy-orbit','kin-pulse','outline','art-0','starter','magnet','ripple','hold','orbit','joy-reaction','elastic-tabs','kin-coil','toggle','badge','heart-pop','color','tabs','line','pricing-table','dropdown-menu','avatar','typewave','slider','card','dialog','rating']
let artFilter='All'
function results(){
 if(type!=='Illustrations')artFilter='All'

 const data=items.filter(x=>(page!=='heroes'||x.landing&&heroMatch(x))&&(artFilter==="All"||x.info===artFilter||artFilter==="Originals"&&x.moment==null)&&(type!=='Motion'||genre==='All'||kind(x)===genre)&&(page!=='favorites'||fav.has(x.id))&&(!cat||x.cat===cat||(x.type==='UI kits'&&x.variants.some(id=>by(id)?.cat===cat)))&&(type==='All'||type===x.type)&&matchesItem(x))
 const rank=id=>type==='Motion'&&id.startsWith('reel-')?-1:order.includes(id)?order.indexOf(id):999
 data.sort((a,b)=>sort==='Featured'?rank(a.id)-rank(b.id):sort==='Most variants'?liveVariants(b).length-liveVariants(a).length:a.name.localeCompare(b.name))
 if(page==='heroes'){arrangeHeroes(data);if($('#heroTotal'))$('#heroTotal').textContent=data.length+' designs · '+data.length*3+' layouts'}
 playlist=data.filter(x=>x.fn)
 $('#results').innerHTML=`${q||cat||genre!=='All'||type!=='All'&&page!=='motion-room'?`<div class="line countline"><span role="status">${data.length} results</span><button onclick="reset()">Clear filters</button></div>`:''}<div class="grid ${view}">${view==="list"&&data.length?listHeader():""}${data.slice(0,limit).map(view==="list"?compactRow:card).join('')}</div>${data.length>limit?`<div class="empty"><button class="outline" onclick="limit+=18;results()">Load more · ${data.length-limit} remaining</button></div>`:data.length?'':`<div class="empty">${ico(page==='favorites'?'heart':'search',36)}<h2>${page==='favorites'&&!fav.size?'No favorites yet':'No matching resources'}</h2><a href="#explore" class="solid btn">Explore all resources</a></div>`}`
 if(type==='Illustrations')$('#results').insertAdjacentHTML('afterbegin','<div class="artFilters">'+['All','Empty states','Errors','Commerce','Success','Onboarding','Account','Progress','Originals'].map(n=>'<button aria-pressed="'+(n===artFilter)+'" onclick="artFilter=this.textContent;limit=18;results()">'+n+'</button>').join('')+'<button class="outline push" onclick="exportMoments()">Download 60 illustrations</button></div>')
 extraResults()
}
function reset(){artFilter='All';genre='All';type=page==='motion-room'?'Motion':'All';q=search.value='';cat=0;limit=18;if(location.hash.startsWith('#cat-'))location.hash='explore';else browse()}
function browse(){
 sidebar()
 if(page==='systems'&&!q.trim())return resources();if(page==='objects')return objectsPage();if(page==='playground')return playground();if(page==='mockups')return mockupPage();if(page==='ideas')return ideas();if(page==='guide')return styleGuide();if(page==='submissions')return directory()
 main.innerHTML=`${heading()}<div class="toolbar ${['motion-room','heroes'].includes(page)?'noBar':''}"><div class="types">${['All','Components','UI kits','Icons','Motion','Illustrations'].map(n=>`<button class="${type===n?'active':''}" aria-pressed="${type===n}" onclick="chooseType('${n}')">${n==='All'?'<span class="fullTab">All resources</span><span class="shortTab">All</span>':n==='Illustrations'?'<span class="fullTab">Illustrations</span><span class="shortTab">Art</span>':n}</button>`).join('')}</div><div class="bar"><button class="outline ${cat?'active':''}" onclick="filters()">${ico('sliders-horizontal',17)} Filters</button><select aria-label="Sort resources" onchange="sort=this.value;results()">${['Featured','Name A–Z','Most variants'].map(s=>`<option ${sort===s?'selected':''}>${s}</option>`).join('')}</select>${viewPicker()}</div></div>${type==='Motion'?motionFilters():''}<section id="results"></section>`
 results()
}
function route(){artFilter="All";if(typeof cleanupStudio==="function"){cleanupStudio();cleanupStudio=null}genre='All';
 menu(false);dialog.close();let id=location.hash.slice(1)||'explore'
 if(id.startsWith('remix-')&&by(id.slice(6))){id=id.slice(6);history.replaceState(null,'','#'+id)}if(by(id)){detail(by(id));sidebar()}else{
 page=['systems','favorites','submissions','ideas','guide','objects','playground','heroes','mockups','library','motion-room'].includes(id)?id:'explore';cat=id.startsWith('cat-')&&cats[+id.slice(4)]?+id.slice(4):0
 q=search.value='';if(id==='kits'||id==='components'||id==='illustrations'){page='explore';type=id==='kits'?'UI kits':id==='illustrations'?'Illustrations':'Components';view='grid';limit=18;browse();scrollTo(0,0);return}type=page==='motion-room'?'Motion':'All';view=page==='library'?'list':page==='motion-room'?'film':'grid';limit=18;browse()
 }
 window.scrollTo(0,0)
}
window.onhashchange=route;document.onclick=e=>{const a=e.target.closest('a');if(a?.hash==='#main'){e.preventDefault();main.focus()}else if(a?.hash&&location.hash===a.hash){e.preventDefault();route()}}
$('#scrim').onclick=()=>menu(false)
search.oninput=e=>{if(e.isComposing)return;q=search.value;limit=18;if(by(location.hash.slice(1))){history.replaceState(null,'','#explore');page='explore';cat=0;type='All'}browse();scrollTo(0,0)}
document.onkeydown=e=>{if(e.key==='Escape')menu(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus()}}
window.addEventListener('DOMContentLoaded',route)

