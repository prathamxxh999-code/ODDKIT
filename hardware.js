function instrument(root,v,locale,state,id){
 const el=s=>root.querySelector(s),motion=!matchMedia('(prefers-reduced-motion:reduce)').matches
 root.parentElement.style.cssText='padding:14px;min-height:258px;display:grid;place-items:center;background:radial-gradient(ellipse at 50% -45%,#373839,#1b1c1f 75%);color:#efeeeb'
 root.style.cssText='width:100%;max-width:340px;min-width:0'
 const style=`<style>
 .deck{display:flex;flex-direction:column;align-items:center;gap:22px;font-family:Arial,sans-serif;color:#e4e4e6;--glow:#ff743b;user-select:none}
 .deck *{box-sizing:border-box}
 .deck output{font:11px monospace;letter-spacing:.14em;color:#c9c9cc;text-transform:uppercase}
 .tray{display:flex;align-items:center;gap:5px;border-radius:22px;padding:6px;background:linear-gradient(#080808,#141415);box-shadow:0 1px 1px #ffffff45,inset 0 3px 7px #000,0 -1px 1px #000;max-width:100%}
 .deck button,.deck .metal{touch-action:manipulation;display:grid;place-items:center;cursor:pointer;position:relative;font:600 13px Arial;color:#cbcacc;min-width:44px;min-height:48px;line-height:1;padding:0 14px;border:0;border-radius:16px;box-shadow:inset 0 1px 1px #ffffff5c,inset 0 -2px 1px #111,0 3px 5px #0009,0 1px 2px black;background:linear-gradient(170deg,#48494a,#2e2f31 52%,#222326);transition:.26s}
 .deck button:active,.deck button[aria-pressed=true]{transform:translateY(2px);color:var(--glow);text-shadow:0 0 10px var(--glow);background:#1c1d1f;box-shadow:inset 0 3px 8px black,0 1px #ffffff30}
 .deck :focus-visible{outline:2px solid white;outline-offset:5px}
 .deck .rock{width:136px;height:63px;border-radius:40px;display:flex;justify-content:space-between;background:#111214;box-shadow:inset 0 4px 8px black,0 1px #ffffff3d;padding:8px}
 .rock:before,.rock:after{content:'';width:9px;height:9px;background:#525355;border-radius:50%;margin:0 17px;box-shadow:inset 0 2px 2px #111}
 .deck .rock[aria-pressed=true]:before{background:var(--glow);box-shadow:0 0 20px var(--glow),0 0 6px var(--glow)}
 .rock span,.deck .dial{position:absolute;width:59px;height:49px;border-radius:30px;background:repeating-linear-gradient(90deg,#0000 0 2px,#fff1 2px 3px),linear-gradient(#656668,#292a2b);box-shadow:inset 0 1px 1px #eee9,0 4px 5px #000b;transition:transform .46s cubic-bezier(.2,.93,.23,1.18)}
 .rock[aria-pressed=true] span{transform:translateX(61px)}
 .deck .dial{border-radius:100%;width:101px;height:101px;position:relative;background:repeating-conic-gradient(#fff3 0deg 1deg,transparent 1deg 4deg),#111;touch-action:none;cursor:ns-resize;transition:none}
 .dial:before{content:'';position:absolute;inset:5px;border-radius:100%;background:conic-gradient(#494a4c,#242426,#555658,#27282a,#494a4c);box-shadow:inset 0 0 1px white}
 .dial:after{content:'';position:absolute;top:12px;width:4px;height:15px;border-radius:5px;background:var(--glow);box-shadow:0 0 9px var(--glow)}
 .meter{background:repeating-conic-gradient(#141416 0deg 2deg,transparent 2deg 5deg),conic-gradient(from 220deg,#ffa669 var(--pct),#555 0deg 280deg,transparent 0);padding:12px;border-radius:50%;box-shadow:0 6px 10px #0009}
 .deck .scan{width:110px;height:110px;touch-action:none;border-radius:32px;overflow:hidden;background:linear-gradient(#303134,#19191a);padding:0}
 .scan svg{width:72px;height:72px;color:#808187}
 .scan .lit{position:absolute;color:var(--glow);filter:drop-shadow(0 0 4px var(--glow));clip-path:inset(0 0 calc(100% - var(--p)) 0)}
 .scan i{position:absolute;top:var(--p);width:90%;height:2px;background:linear-gradient(90deg,transparent,var(--glow),transparent);box-shadow:0 0 14px var(--glow)}
 .deck .led{width:72px;text-align:center;font:26px monospace;color:var(--glow);text-shadow:0 0 14px #ff804885}
 .deck .pad{font-size:21px;padding:0;min-width:clamp(38px,13vw,48px)}
 .deck .heart{font-size:36px;width:90px;height:76px;--glow:#ff5074}
 .deck .key{padding:0 24px;min-height:64px;font-size:16px;border-bottom:5px solid #151515}
 .deck .key:after{content:'';width:14px;height:3px;background:currentColor;border-radius:4px;position:absolute;right:12px;top:10px}
 @media(prefers-reduced-motion:reduce){.deck *{transition:none!important}}
 </style>`
 const btn=(t,c='')=>`<button type="button" class="${c}">${t}</button>`
 const finger=`<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">${Array.from({length:8},(_,i)=>{let r=30-i*3.8;return `<path d="M${40-r} ${40+i*2}v-5a${r} ${r} 0 1 1 ${2*r} 0q0 16 ${-i*1.8} ${18+Math.min(9,i*3)}"/>`}).join('')}</svg>`
 const choices={'elastic-tabs':['Day','Week','Year'],'button-group':['Left','Center','Right'],rating:['★','★','★','★','★'],checkbox:['Mail','Push','SMS']}
 const now=new Date()
 let n=id==='stepper'?1:0,raf,hold=false
 const markup={
 hold:btn(finger+finger.replace('<svg','<svg class="lit"')+'<i></i>','scan'),
 toggle:btn('<span></span>','rock'),
 slider:'<div class="meter"><button class="dial" role="slider" aria-label="Gain" aria-valuemin="0" aria-valuemax="100"></button></div>',
 'heart-pop':btn('♥','heart'),button:btn('Power','key'),
 stepper:btn('−')+'<span class="led"></span>'+btn('+'),
 'date-picker':btn('‹')+'<time style="padding:0 10px;font:15px monospace"></time>'+btn('›'),
 split:btn('Export')+btn('⌄')
 }
 root.innerHTML=style+'<div class="deck"><div class="tray" style="'+(id==='hold'?'border-radius:38px':id==='slider'||id==='toggle'?'border-radius:80px':'')+'">'+(markup[id]||choices[id].map(t=>btn(t,id==='rating'?'pad':'')).join(''))+'</div><output aria-live="polite"></output></div>'
 const buttons=[...root.querySelectorAll('button')],b=buttons[0],out=s=>el('output').textContent=s
 function pulse(target){if(motion)target.animate([{scale:'.88'},{scale:'1.09'},{scale:'1'}],{duration:330})}
 if(id==='hold'){
 b.setAttribute('aria-label','Hold to confirm')
 let start
 function reset(){hold=false;cancelAnimationFrame(raf);b.style.setProperty('--p','0%');b.style.setProperty('--glow','#ff7939');out('Hold to confirm')}
 function run(){if(hold)return;reset();hold=true;start=performance.now();out('Scanning…')
 const tick=()=>{let p=Math.min(100,(performance.now()-start)/12);b.style.setProperty('--p',p+'%');if(p<100)raf=requestAnimationFrame(tick);else{hold=false;out('Verified');pulse(b);b.style.setProperty('--glow','#86ffd0')}}
 tick()}
 b.onpointerdown=e=>{if(e.button===0){b.setPointerCapture(e.pointerId);run()}}
 b.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)run()}}
 b.onkeyup=b.onpointerup=b.onpointercancel=b.onlostpointercapture=b.onblur=()=>{if(hold)reset()}
 b.oncontextmenu=e=>e.preventDefault();reset()
 }else if(id==='slider'){
 const set=i=>{n=Math.min(100,Math.max(0,Math.round(i)));b.style.transform='rotate('+(2.8*n-140)+'deg)';el('.meter').style.setProperty('--pct',2.8*n+'deg');b.setAttribute('aria-valuenow',n);out('Gain  /  '+n+'%')}
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);let start=e.clientY-e.clientX+n;b.onpointermove=e=>{if(b.hasPointerCapture(e.pointerId))set(start-e.clientY+e.clientX)}}
 b.onkeydown=e=>{if(e.key.startsWith('Arrow')||['Home','End'].includes(e.key)){e.preventDefault();set(e.key==='Home'?0:e.key==='End'?100:n+(/Up|Right/.test(e.key)?1:-1))}}
 set(62)
 }else if(choices[id]){
 function update(){buttons.forEach((t,i)=>{t.setAttribute('aria-pressed',id==='rating'?i<=n:id==='checkbox'?!!(n&(1<<i)):i===n);if(id==='rating')t.setAttribute('aria-label',(i+1)+' stars')});out(id==='rating'?n+1+' of 5':id==='checkbox'?'Notifications':id==='elastic-tabs'?'Time range':'Alignment')}
 buttons.forEach((t,i)=>t.onclick=()=>{n=id==='checkbox'?n^(1<<i):i;pulse(t);update()});n=id==='rating'?3:1;update()
 }else if(id==='stepper'||id==='date-picker'){
 function update(){if(id==='stepper'){el('.led').textContent=String(n).padStart(2,'0');b.disabled=n===0;buttons[1].disabled=n===99;out('Quantity')}else{let d=new Date(now);d.setDate(d.getDate()+n);el('time').textContent=d.toLocaleDateString(locale,{month:'short',day:'numeric'});out(d.toLocaleDateString(locale,{weekday:'long',year:'numeric'}))}}
 buttons.forEach((t,i)=>{t.setAttribute('aria-label',i?'Next':'Previous');t.onclick=()=>{n+=i?1:-1;update();pulse(el('.led')||el('time'))}});update()
 }else if(id==='split'){
 const formats=['SVG','PNG','JPEG'];const set=()=>{b.textContent='Export '+formats[n];out('Choose format')};set();buttons[1].setAttribute('aria-label','Next format');buttons[1].onclick=()=>{n=(n+1)%3;set()};b.onclick=()=>{out(formats[n]+' ready · demo');pulse(b)}
 }else{
 const label=id==='heart-pop'?'Like':id==='button'?'Power':'Monitor'
 b.setAttribute('aria-label',label);function set(){b.setAttribute('aria-pressed',!!n);out(label+(n?' on':' off'))}
 b.onclick=()=>{n=1-n;set();pulse(b)};set()
 }
 return ()=>cancelAnimationFrame(raf)
}
const hardwareIds=['hold','toggle','slider','stepper','button-group','heart-pop','rating','checkbox','date-picker','elastic-tabs','split','button']
function playItem(x){
 if(hardwareIds.includes(x.id))return {...x,fn:instrument,variants:['Hardware']}
 const accent=['#ff976a','#a0e8ca','#8fbfff','#ffbd77','#dcc1ff','#ff9f83'][x.cat%6]||'#ff9966'
 const css=`main,.kit-stage{background:radial-gradient(ellipse at top,#333436,#1b1c1f 84%)!important;min-height:258px;padding:17px!important}
 .kit{--accent:${accent};--soft:#393b3e;--paper:#27292c;--muted:#c5c5c5;--line:#484a4c;--shadow:inset 0 1px #ffffff15,0 6px 15px #0004;color:#f3f2ef;font:14px/1.5 system-ui}
 .kit .box{background:linear-gradient(150deg,#323437,#242528);border-color:#ffffff1a;box-shadow:var(--shadow)}
 .kit button{background:linear-gradient(#46484c,#28292c);border-color:#171819;box-shadow:inset 0 1px 1px #ffffff38,0 3px 6px #0005;transition:transform .22s,box-shadow .2s}
 .kit button:active,.kit button[aria-pressed=true]{transform:translateY(2px);box-shadow:inset 0 2px 5px #0007}
 .kit button.primary,.kit .primary,.kit button[aria-selected=true]{color:#171819;background:linear-gradient(#ffffff45,transparent),var(--accent)}
 .kit :is(input:not([type=checkbox],[type=radio],[type=range]),textarea,select){background:#191a1c;box-shadow:inset 0 2px 6px #0006,0 1px #fff2;transition:box-shadow .3s}
 .kit :focus-visible{outline:2px solid var(--accent);outline-offset:3px}
 .kit code{font-size:12px}
 .kit .row:has(>code){padding:4px 8px;cursor:pointer;border-radius:9px;transition:background .25s}
 .kit .row:has(>code):hover{background:#ffffff17}
 .kit .row>code+span{box-shadow:inset 0 1px #ffffff66,0 3px 8px #0003}
 @media(prefers-reduced-motion:no-preference){.kit .col>*{animation:liftIn .45s both}.kit .col>:nth-child(2){animation-delay:.05s}.kit .col>:nth-child(3){animation-delay:.1s}.kit .col>:nth-child(n+4){animation-delay:.14s}@keyframes liftIn{from{opacity:0;translate:0 8px}}}`
 return {...x,fn:{toString:()=>`function(root,...args){let off=(${x.fn})(root,...args);let s=document.createElement('style');s.textContent=${JSON.stringify(css)};root.append(s);root.querySelectorAll('.row:has(>code)').forEach(row=>{const code=row.querySelector('code');row.tabIndex=0;row.setAttribute('role','button');row.setAttribute('aria-label','Select '+code.textContent);row.onclick=()=>{const sel=window.getSelection();sel.removeAllRanges();sel.selectAllChildren(code)};row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();row.click()}}});return off}`}}
}
function playCode(id){return oldReact(playItem(by(id)),0,'en-US','default',true)}
