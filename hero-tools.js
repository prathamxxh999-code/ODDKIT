let heroKind='All',heroSort=0
const heroGenres={alpine:'Travel',travel:'Travel',sound:'Audio',mix:'Audio',event:'Events',pulse:'Events',orbit:'Events',agency:'Studio',form:'Studio',atelier:'Studio',finance:'Product',saas:'Product'}
function heroMatch(x){return heroKind==='All'||heroGenres[x.id.slice(5)]===heroKind}
function arrangeHeroes(data){
 const order=Object.keys(heroGenres)
 data.sort((a,b)=>heroSort===1?a.name.localeCompare(b.name):heroSort===2?b.name.localeCompare(a.name):order.indexOf(a.id.slice(5))-order.indexOf(b.id.slice(5)))
}
function heroTools(){
 return `<div class="sectionhead"><h1>Heroes</h1><span id="heroTotal"></span></div><div class="heroTools"><div class="deviceRail">${['All',...new Set(Object.values(heroGenres))].map(n=>`<button aria-pressed="${n===heroKind}" onclick="heroKind=this.textContent;browse()">${n}</button>`).join('')}</div><select aria-label="Sort heroes" onchange="heroSort=+this.value;results()">${opts(['Featured','Name A–Z','Name Z–A'],heroSort)}</select></div>`
}
function heroNav(x){
 const data=items.filter(t=>t.landing&&heroMatch(t));if(!data.includes(x)){data.splice(0,data.length,...items.filter(t=>t.landing))}
 arrangeHeroes(data)
 const i=data.indexOf(x)
 $('.detailNav').insertAdjacentHTML('beforeend',`<div class="heroNeighbors"><a class="outline btn" aria-label="Previous hero" href="#${data[(i+data.length-1)%data.length].id}">←</a><small>${i+1} / ${data.length}</small><a class="outline btn" aria-label="Next hero" href="#${data[(i+1)%data.length].id}">→</a></div>`)
 $('#variant').parentElement.firstChild.textContent='Layout'
}
