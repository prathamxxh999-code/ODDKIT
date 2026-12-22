function ensureAsset(src,ready,target){
 main.innerHTML='<p role="status">Loading…</p>'
 const tag=document.createElement('script')
 tag.src=src
 tag.onload=()=>{if(page===target&&!by(location.hash.slice(1))&&!(target==='systems'&&q.trim()))ready()}
 tag.onerror=()=>{if(page===target){main.innerHTML='<button class="outline">Retry loading</button>';main.firstChild.onclick=ready}}
 document.head.append(tag)
}
function listHeader(){return '<div class="resourceRow columnNames" aria-hidden="true"><span>Resource</span><span class="rowtype">Category</span><span class="rowcount">Available</span><span>Actions</span></div>'}
function matchedTools(){return [['objects','3D studio'],['ideas','Idea studio'],['guide','Style guide'],['playground','Playground'],['heroes','Heroes'],['mockups','Mockups'],['favorites','Favorites'],['systems','Resource directory']].filter(([id,n])=>n.toLowerCase().includes(q.trim().toLowerCase()))}
function crossResults(){
 const box=$('#cross')
 if(!box||!q.trim())return
 const hits=items.filter(matchesItem)
 const local=mine.filter(x=>[x.title,x.author,x.summary].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 const tools=matchedTools()
 const list=[...tools,...hits.map(x=>[x.id,x.name]),...local.map(x=>['submissions',x.title])]
 if(list.length)box.innerHTML=`<div class="line"><strong>Marketplace</strong>${list.slice(0,4).map(([id,n])=>`<a class="btn outline" href="#${id}">${esc(n)}</a>`).join('')}<button onclick="allMatches()">All results ↗</button></div>`
}
function allMatches(){const value=search.value;history.pushState(null,'','#library');page='library';view='list';genre='All';type='All';cat=0;q=search.value=value;limit=18;browse();arrange();search.focus()}

let cleanupStudio=null
function objectsPage(){
 if(!window.THREE){ensureAsset('three.js',objectsPage,'objects');return}
 main.innerHTML='<div class="sectionhead"><h1>3D studio</h1><span>130 objects · Oddkit & Lucide</span></div><section id="objectHost"></section>'
 const host=$('#objectHost')
 if(typeof objectStudio==='function')cleanupStudio=objectStudio(host,0)
}
