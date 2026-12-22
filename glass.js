const head=$('header'),searchBox=$('header label'),addBtn=$('header .solid')
$('#theme').remove()
document.documentElement.className='dark'
head.insertAdjacentHTML('beforeend',`<a class="tinybrand" href="#explore"><img src="data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIGFyaWEtbGFiZWw9Ik9kZGtpdCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMjMyIiBoZWlnaHQ9IjY0IiB2aWV3Qm94PSIwIDAgMjMyIDY0Ij48cGF0aCBkPSJNNjMuOTkgMzIuODZMNTUuMjUgMzcuOTdMNjAuNDUgNDYuNjZMNTAuMzUgNDcuNDZMNTEuMjcgNTcuNTVMNDEuODMgNTMuOTBMMzguMjggNjMuMzhMMzEuMzUgNTUuOTlMMjQuMDQgNjIuOTlMMjEuMDEgNTMuMzRMMTEuMzggNTYuNDdMMTIuODQgNDYuNDVMMi44MSA0NS4xMEw4LjQ3IDM2LjcxTDAuMDEgMzEuMTRMOC43NSAyNi4wM0wzLjU1IDE3LjM0TDEzLjY1IDE2LjU0TDEyLjczIDYuNDVMMjIuMTcgMTAuMTBMMjUuNzIgMC42MkwzMi42NSA4LjAxTDM5Ljk2IDEuMDFMNDIuOTkgMTAuNjZMNTIuNjIgNy41M0w1MS4xNiAxNy41NUw2MS4xOSAxOC45MEw1NS41MyAyNy4yOVoiIGZpbGw9IiNlM2ZmNjAiIHN0cm9rZT0iI2UzZmY2MCIgc3Ryb2tlLXdpZHRoPSIxLjIiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMTMgMzIgMzIpIiBmaWxsPSIjMTIxMTE0Ij48ZWxsaXBzZSBjeD0iMjYuNCIgY3k9IjI3IiByeD0iMy4yNSIgcnk9IjcuNiIvPjxlbGxpcHNlIGN4PSIzNy42IiBjeT0iMjciIHJ4PSIzLjI1IiByeT0iNy42Ii8+PHBhdGggZD0iTTE5IDM4UTMxIDU1IDQ1IDM3IiBmaWxsPSJub25lIiBzdHJva2U9IiMxMjExMTQiIHN0cm9rZS13aWR0aD0iMy44IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L2c+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmYWYwIiBzdHJva2Utd2lkdGg9IjkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGNpcmNsZSBjeD0iODgiIGN5PSIzOCIgcj0iMTEuNSIvPjxwYXRoIGQ9Ik0xMjggMTdWNDlNMTI4IDM4YTExLjUgMTEuNSAwIDEgMS0yMyAwYTExLjUgMTEuNSAwIDEgMSAyMyAwTTE1NyAxN1Y0OU0xNTcgMzhhMTEuNSAxMS41IDAgMSAxLTIzIDBhMTEuNSAxMS41IDAgMSAxIDIzIDBNMTY5IDE3VjQ5TTE4OCAyNkwxNzEgMzlNMTc4IDM0TDE4OSA0OU0yMDEgMjdWNDlNMjE3IDE4VjQyUTIxNyA1MCAyMjYgNDlNMjExIDI4SDIyNiIvPjwvZz48Y2lyY2xlIGN4PSIyMDEiIGN5PSIxNSIgcj0iNS4yIiBmaWxsPSIjZTNmZjYwIi8+PC9zdmc+" alt="Oddkit"></a><button class="single jump" aria-label="Search everything" onclick="focusSearch()">${ico('search')}</button>`)
head.insertAdjacentHTML('afterend',`<div class="coverwrap"><section class="cinema" aria-label="Search Oddkit">
<video loop muted playsinline preload="none" disablepictureinpicture aria-hidden="true" data-source="background.mp4"></video>
<div class="cinemaContent"><h1>Make UI <em>less ordinary.</em></h1>
<div id="finder"></div>
<div class="trend"><span class="exploreIcon">${ico("sparkles",17)}</span>${['Heroes','3D icons','Motion','UI kits'].map(n=>`<button onclick="quick('${n}')">${n}</button>`).join('')}</div></div>
</section></div>`)
const film=$('video'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let playing=read('play',!navigator.connection?.saveData&&innerWidth>700)&&!reduce.matches
function filmIcon(){const b=$('#videoSetting');if(b)b.textContent=playing?'Pause background video':'Play background video'}
let bannerVisible=false;new IntersectionObserver(([e])=>{bannerVisible=e.isIntersecting;syncFilm()}).observe(film.parentElement)
function syncFilm(){
 if(!playing||document.hidden||!isHome()||!bannerVisible)film.pause()
 else if(film.paused){if(!film.src)film.src=film.dataset.source;film.muted=true;film.play().catch(filmIcon)}
 filmIcon()
}
film.onplay=film.onpause=filmIcon
film.onerror=()=>{film.style.display='none'}
function toggleFilm(){playing=!playing;write('play',playing);syncFilm()}
reduce.onchange=e=>{if(e.matches){playing=false;syncFilm()}}
document.addEventListener('visibilitychange',syncFilm)
function isHome(){return !by(location.hash.slice(1))&&(page==='systems'||page==='explore'&&!cat)}
function focusSearch(){menu(false);if(searchBox.getClientRects().length){if(isHome())scrollTo(0,0);search.focus();search.select();return}if(!isHome()){location.hash='explore';setTimeout(()=>{search.focus();search.select()},60);return}if(isHome()){if(cat||type!=='All'){cat=0;type='All';history.replaceState(null,'','#explore');browse()}window.scrollTo(0,0)}search.focus();search.select()}
function arrange(){
 let home=isHome()
 document.body.classList.toggle('home',home)
 if(home&&searchBox.parentElement!==$('#finder'))$('#finder').appendChild(searchBox)
 if(!home&&searchBox.parentElement!==head)head.insertBefore(searchBox,addBtn)
 search.placeholder=innerWidth<610?'Search everything…':'Search components, kits, icons, prompts…'
 search.setAttribute('aria-label','Search resources')
 syncFilm()
}
new MutationObserver(arrange).observe(main,{childList:true})
addEventListener('resize',arrange)
addEventListener('DOMContentLoaded',arrange)
function quick(n){if(n==='Heroes'){location.hash='heroes';return}if(n==='3D icons'){location.hash='objects';return}genre='All';if(page==='systems'&&n!=='Motion'){history.pushState(null,'','#explore');page='explore';view='grid'}if(n==='Motion'){location.hash='motion-room';return}
 type=n==='Buttons'?'Components':n==='3D icons'?'Icons':n;cat=n==='Buttons'?3:0;q=search.value=n==='3D icons'?'3D':'';limit=18;browse()
}
const universalData=()=>Object.entries({'Design systems':systems,'Motion inspiration':refs,...moreLinks}).flatMap(([group,rows])=>rows.filter(row=>q.trim()&&q.toLowerCase().trim().split(/\s+/).every(t=>(group+' '+row.join(' ')).toLowerCase().includes(t))))
function extraResults(){
 if(!$('#results')||!q.trim()||!['explore','library','systems'].includes(page)||cat||type!=='All')return
 const links=universalData(),local=mine.filter(x=>[x.title,x.author,x.summary].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 const tools=matchedTools()
 if(!links.length&&!local.length&&!tools.length)return
 if(!$('#results .card,.resourceRow:not(.columnNames)'))$('#results .empty')?.remove()
 const total=$('#results [role=status]');if(total)total.textContent=(parseInt(total.textContent)+links.length+local.length+tools.length)+' results'
 $('#results .grid').insertAdjacentHTML('afterbegin',tools.map(([id,n])=>`<a class="entry" href="#${id}">${ico('arrow-right')}<b>${esc(n)}</b></a>`).join('')+links.map(([n,a,h,path])=>`<a class="entry" target="_blank" rel="noopener noreferrer" href="https://${h}${path||"/"}">${ico('external-link')}<div><b>${n}</b><div class="sub">${a} · Official site</div></div></a>`).join('')+local.map(x=>`<a href="#submissions" class="entry">${ico('cloud-upload')}${esc(x.title)} · My submissions</a>`).join(''))
}
search.oninput=e=>{
 if(e.isComposing)return
 q=search.value;limit=18
 if(page==='systems'&&!by(location.hash.slice(1))){dirChoice='All';dirQuery=q;if(!q.trim()||!$('#results')){type='All';cat=0;genre='All';view='grid';browse()}else results();scrollTo(0,0);return}
 if(!$('#results')){
 if(typeof cleanupStudio==='function'){cleanupStudio();cleanupStudio=null}
 history.replaceState(null,'','#explore');page='explore';cat=0;type='All';view='grid';browse();arrange();search.focus()
 }else {results();if(q.trim()&&(cat||type!=='All'||page==='favorites'))$('#results').insertAdjacentHTML('afterbegin','<button class="outline" onclick="allMatches()">Search all resources ↗</button>')}
 scrollTo(0,0)
}
search.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const first=$('#results .entry,#results .meta a,#results .rowtitle,#dirGrid a');if(first)first.click()}}
search.oncompositionend=()=>search.oninput({})
document.onkeydown=e=>{if(e.key==='Escape')menu(false);if(!dialog.open&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();focusSearch()}}


