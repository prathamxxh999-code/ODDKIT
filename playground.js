function playground(){
 const priority=['hold','toggle','slider','shell','heart-pop','section','joy-orbit','stack','button-group','date-picker','footer','rating','joy-wave','grid','header','loading-button','gauge','joy-plane','empty-state','fab','stepper','color','joy-swatches','tabs','split','checkbox','elastic-tabs','button','magnet','joy-inbox','reel-dial','joy-reaction','reel-island','stack-swipe','upload-motion','container'];const rest=items.filter(x=>liveControls[x.id]&&!priority.includes(x.id))
 // Interleave categories and avoid a run of similar controls.
 for(let i=0;i<rest.length;i++)priority.push(rest[(i*29)%rest.length].id)
 const list=items.filter(x=>liveControls[x.id]||x.interactive&&x.type==='Motion'&&kind(x)==='Interactions').sort((a,b)=>(priority.includes(a.id)?priority.indexOf(a.id):99)-(priority.includes(b.id)?priority.indexOf(b.id):99))
 main.innerHTML=`<div class="sectionhead"><h1>Playground</h1><span>${list.length} live examples</span></div><p style="margin:0 0 16px">Tap, drag or type directly into each preview. Open any example to inspect it and download its React code.</p><div class="line" style="margin-bottom:16px"><select id="playFilter" aria-label="Control group">${opts(['All controls',...cats.slice(1),'Interactions'],0)}</select><button class="outline" id="restartPlay">Reset demos</button></div><div class="playGrid"></div>`
 let offset=0;const more=document.createElement('div');more.className='line intro';main.append(more);const holder=$('.playGrid'),filter=$('#playFilter')
 const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.target.isConnected){let x=by(e.target.dataset.demo);e.target.srcdoc=oldDoc(playItem(x),0,'en-US','default',true).replace('</body>', '<style>body{background:transparent}body main{min-height:100vh!important}</style><script>new ResizeObserver(()=>parent.postMessage({oddHeight:Math.ceil(document.querySelector(".kit").getBoundingClientRect().height)+40},"*")).observe(document.querySelector(".kit"))<\/script></body>');observer.unobserve(e.target)}}),{rootMargin:'120px'})
 function paint(){
 observer.disconnect();const rows=list.filter(x=>!+filter.value||+filter.value===(x.cat||14))
 holder.innerHTML=rows.slice(offset,offset+12).map(x=>`<article><div><a href="#${x.id}" onclick="event.preventDefault();inspectPlay('${x.id}')">${esc(playLabel(x))} ↗</a><button class="outline" aria-label="Copy React for ${esc(playLabel(x))}" onclick="copy(playCode('${x.id}'))">${ico('copy',15)} React</button></div><iframe sandbox="allow-scripts allow-downloads" allow="clipboard-write" title="${esc(playLabel(x))} interactive control" data-demo="${x.id}"></iframe></article>`).join('')
 holder.querySelectorAll('iframe').forEach(e=>observer.observe(e))
 more.innerHTML=rows.length<=12?'':'<button class="outline" '+(!offset?'disabled':'')+'>Previous</button><span>'+(offset+1)+'–'+Math.min(offset+12,rows.length)+' of '+rows.length+'</span><button class="outline" '+(offset+12>=rows.length?'disabled':'')+'>Next</button>'
 if(more.children.length){more.firstChild.onclick=()=>{offset-=12;paint();filter.focus();scrollTo(0,0)};more.lastChild.onclick=()=>{offset+=12;paint();filter.focus();scrollTo(0,0)}}
 }
 function update(){
 offset=0;paint()
 }
 filter.onchange=update;$('#restartPlay').onclick=paint;function fit({source,data}){
 if(!Number.isFinite(data?.oddHeight))return
 const child=Array.from(holder.querySelectorAll('iframe')).find(el=>el.contentWindow===source)
 if(child)child.style.height=Math.max(258,Math.min(680,data.oddHeight))+'px'
 }
 window.addEventListener('message',fit)
 cleanupStudio=()=>{window.removeEventListener('message',fit);observer.disconnect()};paint()
}

function playLabel(x){return ({color:'Palette mixer','joy-swatches':'Color orbit',section:'Oscillator',footer:'Radio footer',shell:'Field recorder',grid:'Pad grid',stack:'Mixer stack',container:'Width ruler',header:'World clock',stepper:'Seat counter',split:'Format selector',slider:'Gain dial'})[x.id]||x.name}
function inspectPlay(id){
 const item=by(id)
 popup(esc(playLabel(item)), '<iframe title="Expanded Playground example" style="width:100%;height:52vh;border:0;border-radius:14px;margin:16px 0" sandbox="allow-scripts allow-downloads" allow="clipboard-write"></iframe><div class="line"><button class="outline" id="demoCopy">Copy React</button><button class="solid" id="demoSave">Download JSX</button><a id="baseLink">Library ↗</a></div>')
 dialog.querySelector('iframe').srcdoc=oldDoc(playItem(item),0,'en-US','default',true).replace('</head>','</head>').replace('<body>','<body><style>body main{min-height:100dvh!important}</style>')
 $('#demoCopy').onclick=()=>copy(playCode(id))
 $('#demoSave').onclick=()=>download(nameOf(item)+'.jsx',playCode(id))
 $('#baseLink').href='#'+id
 dialog.addEventListener('close',()=>dialog.querySelector('iframe[title="Expanded Playground example"]')?.remove(),{once:true})
}
