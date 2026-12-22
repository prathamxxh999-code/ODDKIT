;(function(){
function heroScene(root,v,locale,state,id,html,detail){
 const small=document.documentElement.dataset.gallery==='yes'
 root.parentElement.style.cssText='padding:0;display:grid;grid-template-columns:minmax(0,1fr);place-items:center'
 root.style.cssText='width:100%;max-width:none;container-type:inline-size'
 root.innerHTML=`<style>
 .landing{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;min-height:61cqw;gap:4cqw;padding:4cqw 5cqw;font:500 max(12px,1.7cqw)/1.3 Arial,sans-serif;letter-spacing:-.025em;color:var(--fg);background:var(--back)}
 .landing :is(h2,p,div,button){margin:0;color:inherit}
 .landing h2{font:700 9.5cqw/.92 Arial,sans-serif;letter-spacing:-.075em;text-wrap:balance;animation:heroRise .8s both}
 .landing p{max-width:36ch;line-height:1.45}
 .landing .barHero{display:flex;align-items:center;justify-content:space-between;gap:1em}
 .landing .barHero b{font-size:1.5em;letter-spacing:-.065em}
 .landing button{display:inline-flex;align-items:center;border:0;border-radius:50px;background:var(--fg);color:var(--back);padding:1em 1.55em;font:inherit;font-weight:bold;cursor:pointer;min-height:42px;transition:translate .26s;white-space:normal}
 .landing button:hover{translate:0 -3px}.landing button:focus-visible{outline:3px double currentColor;outline-offset:-6px}
 .landing .heroArt{position:absolute;pointer-events:none;z-index:-1;animation:heroDrift 6s ease-in-out infinite alternate}
 .landing .heroMore{padding:1em 0;border-top:1px solid;animation:heroRise .35s both}
 .landing [hidden]{display:none}
 @keyframes heroRise{from{clip-path:inset(100% 0 0);translate:0 10px}to{clip-path:inset(0);translate:0}}
 @keyframes heroDrift{to{translate:0 -2cqw;rotate:4deg}}
 @keyframes heroScroll{to{translate:-50%}}
 @media(prefers-reduced-motion:reduce){.landing,.landing *{animation:none!important;transition:none!important}}
 @container(max-width:450px){.landing{min-height:340px;padding:6cqw;gap:7cqw}.landing h2{font-size:11cqw}.landing .barHero.end{align-items:start;flex-direction:column}.landing .heroArt{opacity:.76}.landing p{max-width:27ch}}
 </style>`+html
 const btn=root.querySelector('button'),box=document.createElement('p'),caption=btn.textContent
 box.className='heroMore';box.hidden=true;box.textContent=detail;btn.closest('section').append(box);btn.setAttribute('aria-expanded',false)
 btn.onclick=()=>{box.hidden=!box.hidden;btn.textContent=box.hidden?caption:'Close ×';btn.setAttribute('aria-expanded',!box.hidden);if(!box.hidden)box.scrollIntoView({block:'nearest'})}
}
function add(slug,name,desc,bg,fg,brand,issue,content,more){
 let id='hero-'+slug,html=`<section class="landing" style="--back:${bg};--fg:${fg}"><div class="barHero"><b>${brand}</b><span>${issue}</span></div>${content}</section>`
 function fn(...args){return heroScene(...args,html,more)}
 fn.toString=()=> 'function(root,v,locale,state,id){return ('+heroScene+')(root,v,locale,state,id,'+JSON.stringify(html)+','+JSON.stringify(more)+')}'
 items.push({id,landing:true,name,desc,author:'Oddkit',license:'MIT',states:['default'],variants:[brand],type:'Components',cat:13,fn,key:'hero landing page website banner '+slug,info:'Hero section',notes:'Select the call to action to reveal more information. The section adapts to its container and respects reduced motion.'})
}
add('sound','Analog audio','A record-store release with a rotating vinyl label and track list.','#ff622c','#1b1514','Tempo®','NEW RELEASE   /   07',`<div class="heroArt" style="width:58cqw;aspect-ratio:1;right:-9%;top:14%;border-radius:50%;background:conic-gradient(#fff4,transparent 20%,#fff3,transparent 70%,#fff4),repeating-radial-gradient(#151515 0 2px,#282828 3px 4px);box-shadow:0 3cqw 5cqw #6c1d1255"><div style="position:absolute;inset:34%;border-radius:50%;background:radial-gradient(#171715 5%,#fbe6bf 6%)"></div></div><h2>Sound<br>in motion.</h2><div class="barHero"><button>Track list ↗</button></div>`,'01  Low tide   /   02  Long play   /   03  Orange grove')
add('travel','Mountain journal','Layered landscape with an editorial travel headline and itinerary.','#bddbd4','#113533','Fieldwork','THE ALPINE ISSUE',`<div class="heroArt" style="inset:0 -12% -14%;background:radial-gradient(circle at 73% 36%,#fff0ae 0 12%,transparent 12.2%)"><svg viewBox="0 0 600 270" style="position:absolute;width:100%;bottom:0" preserveAspectRatio="none"><path fill="#86b6ae" d="M0 119L98 69L194 113L357 24L490 90L600 31V270H0Z"/><path fill="#467972" d="M0 111L172 172L316 118L427 124L600 58V270H0Z"/><path fill="#123e39" d="M0 134L187 210L335 154L490 163L600 110V270H0Z"/></svg></div><h2 style="font:italic 10cqw/.92 Georgia;letter-spacing:-.06em">Into the<br>Dolomites</h2><div class="barHero" style="color:white"><span>46° N · 12° E</span><button style="background:#fff4cc;color:#113533">Itinerary ↗</button></div>`,'Day one · Cortina valley. Day two · Tre Cime. Day three · Lake Misurina.')
add('saas','Cloud workspace','Centered SaaS launch with a staggered project timeline.','#19172b','#f4f2ff','Align /','WORKSPACE 2.0',`<div style="text-align:center"><h2 style="font-size:8cqw">Move as one.</h2><button style="margin-top:3cqw;background:#c4b4ff">See workflow →</button></div><div style="padding:2cqw;border:1px solid #ffffff24;border-radius:2cqw;background:repeating-linear-gradient(90deg,#ffffff10 0 1px,transparent 1px 12cqw)">${['Research','Prototype','Launch'].map((n,i)=>`<div style="animation:heroRise .6s ${i*.18}s both;background:${['#e5ff97','#c8b5ff','#ffaa8c'][i]};padding:.6em 1em;border-radius:.8em;color:#171624;margin-left:${i*27}%;width:38%">${n}</div>`).join('')}</div>`,'Collect feedback, assign an owner and publish your next milestone from the same board.')
add('agency','Studio index','Oversized type, moving project ticker and a geometric identity.','#e5f65d','#191c0b','Index Office','INDEPENDENT DESIGN',`<div class="heroArt" style="right:18%;top:39%">${Array.from({length:9},(_,i)=>`<i style="position:absolute;background:#191c0b;width:4cqw;height:30cqw;transform:rotate(${i*20}deg);top:-12cqw"></i>`).join('')}</div><h2 style="font-size:14cqw">Form<br>unit®</h2><div style="white-space:nowrap;display:flex;width:max-content;animation:heroScroll 14s linear infinite;font-size:3cqw;border-block:1px solid;padding:.5em 0">${'<span>Identity　→　Digital　→　Packaging　→　Motion　→　</span>'.repeat(4)}</div><div><button>Selected projects +</button></div>`,'Orbit Records · Visual identity / Archive 24 · Digital experience / Outline · Packaging')
add('finance','Personal finance','Layered bank cards with a metal finish and an expandable feature summary.','#112f28','#e3f4d4','Grove.','PERSONAL BANKING',`<div class="heroArt" style="top:39%;right:3%;width:42%;rotate:-14deg">${['#8eada3','#529d88','#e2f9bc'].map((n,i)=>`<div style="position:absolute;inset:0 0 auto;aspect-ratio:1.65;border-radius:2cqw;translate:0 ${i*6-12}cqw;background:linear-gradient(120deg,#fff7,transparent),${n};color:#172d26;box-shadow:0 1cqw 3cqw #0003;padding:3cqw;font-size:3cqw">Grove.<br><br>•••• 1038</div>`).join('')}</div><h2 style="font:normal 9cqw/1 Georgia">Grow at<br>your pace.</h2><div><button>Card benefits ↗</button></div>`,'Set spending limits, review recurring charges and freeze your card from one place.')
add('event','After hours','Immersive event announcement with a sculptural wireframe and schedule.','#180f25','#fff1d7','Off Grid','BERLIN   /   18 OCT',`<div class="heroArt" style="inset:5% 0;display:grid;place-items:center">${Array.from({length:27},(_,j)=>`<i style="grid-area:1/1;border:1px solid #ff947e;width:54cqw;height:22cqw;rotate:${j*6}deg;border-radius:50%;translate:${Math.cos(j/5)*9}cqw 0"></i>`).join('')}</div><h2 style="text-align:center;font-size:10cqw;text-shadow:0 3px 15px #170e22">After Hours</h2><div class="barHero"><span>18:00 — 03:00</span><button>Lineup ↗</button></div>`,'18:00 Doors / 19:00 Paper Forms / 21:30 Low Field / 00:30 Binary')
})()
