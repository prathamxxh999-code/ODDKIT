function playground(){
 const priority=['toggle','slider','heart-pop','rating','hold','button-group','elastic-tabs','checkbox','date-picker','stepper','split','button'];const list=items.filter(x=>liveControls[x.id]||x.interactive&&x.type==='Motion'&&kind(x)==='Interactions').sort((a,b)=>(priority.includes(a.id)?priority.indexOf(a.id):99)-(priority.includes(b.id)?priority.indexOf(b.id):99))
 main.innerHTML=`<div class="sectionhead"><h1>Playground</h1><span>${list.length} live examples</span></div><p style="margin:0 0 16px">Tap, drag or type directly into each preview. Open its title for variants and React code.</p><div class="line" style="margin-bottom:16px"><select id="playFilter" aria-label="Control group">${opts(['All controls',...cats.slice(1),'Interactions'],0)}</select><button class="outline" id="restartPlay">Reset demos</button></div><div class="playGrid"></div>`
 let offset=0;const more=document.createElement('div');more.className='line intro';main.append(more);const holder=$('.playGrid'),filter=$('#playFilter')
 const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.target.isConnected){let x=by(e.target.dataset.demo);e.target.srcdoc=doc(x,0,'en-US','default',true);observer.unobserve(e.target)}}),{rootMargin:'120px'})
 function paint(){
 observer.disconnect();const rows=list.filter(x=>!+filter.value||+filter.value===(x.cat||14))
 holder.innerHTML=rows.slice(offset,offset+12).map(x=>`<article><div><a href="#${x.id}">${esc(x.name)} ↗</a><button class="outline" aria-label="Copy React for ${esc(x.name)}" onclick="copy(react(by('${x.id}')))">${ico('copy',15)} React</button></div><iframe sandbox="allow-scripts allow-downloads" title="${esc(x.name)} interactive control" data-demo="${x.id}"></iframe></article>`).join('')
 holder.querySelectorAll('iframe').forEach(e=>observer.observe(e))
 more.innerHTML=rows.length<=12?'':'<button class="outline" '+(!offset?'disabled':'')+'>Previous</button><span>'+(offset+1)+'–'+Math.min(offset+12,rows.length)+' of '+rows.length+'</span><button class="outline" '+(offset+12>=rows.length?'disabled':'')+'>Next</button>'
 if(more.children.length){more.firstChild.onclick=()=>{offset-=12;paint();filter.focus();scrollTo(0,0)};more.lastChild.onclick=()=>{offset+=12;paint();filter.focus();scrollTo(0,0)}}
 }
 function update(){
 offset=0;paint()
 }
 filter.onchange=update;$('#restartPlay').onclick=paint;cleanupStudio=()=>observer.disconnect();paint()
}
