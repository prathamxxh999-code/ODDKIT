;(()=>{
function crafted(root,v,locale,state,id){
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 const small=document.documentElement.dataset.gallery==='yes'
 const bg={
 magnet:['#b9cafa','#ffd7bf','#c7eedf'],
 hold:['#112d38','#2a183f','#391c22'],
 'stack-swipe':['#d7cdb9','#bccacc','#e2ada4'],
 'heart-pop':['#fae6e9','#e5e4ff','#ffecc4'],
 'upload-motion':['#dae4ef','#e6e6e6','#e5dffb'],
 'elastic-tabs':['#e0ddf3','#dde6ed','#d5ded2'],
 ripple:['#10333b','#122c69','#45284d']
 }[id][v]
 const frame=root.parentElement
 frame.style.cssText='background:'+bg+';padding:0;overflow:hidden;position:relative;isolation:isolate;'+(frame.tagName==='MAIN'?'min-height:100dvh;':'min-height:320px;')
 root.style.cssText='display:grid;place-items:center;width:100%;max-width:100%;min-height:250px;color:#151820;font:500 16px/1.35 system-ui,sans-serif'
 const later=[],wait=(f,n)=>later.push(setTimeout(f,n))
 let repeat,stop=()=>{}
 const demo=(fn,period=3700)=>{if(!calm&&small){wait(()=>{if(!window.oddkitPaused)fn()},500);repeat=setInterval(()=>{if(!document.hidden&&!window.oddkitPaused)fn()},period)}}
 const animate=(el,frames,duration=650,delay=0)=>{if(!calm)return el.animate(frames,{duration,delay,easing:'cubic-bezier(.19,1,.26,1)'})}
 root.innerHTML=`<style>.piece{position:relative;display:grid;place-items:center;width:min(100%,400px);isolation:isolate}.piece button{letter-spacing:-.035em;position:relative;line-height:1.3;font-family:system-ui,sans-serif;transition:transform .28s cubic-bezier(.2,.8,.2,1.25);touch-action:manipulation}.piece svg{display:block}.piece button:focus-visible{outline:3px solid #9274ff;outline-offset:5px}.piece button:hover{filter:none}.piece small{color:inherit}.piece output{position:absolute;top:calc(100% + 20px);font-size:14px}.piece .halo{position:absolute;pointer-events:none;inset:-9px;border:1px solid #ffffff86;box-shadow:0 0 0 8px #ffffff20,0 0 0 18px #ffffff12;border-radius:80px}.piece .travel{padding:0;width:min(72%,245px);height:clamp(132px,49vh,173px);position:absolute;overflow:hidden;border-radius:13px;border:5px solid #fff9ed;box-shadow:0 8px 18px #23140020;transform-origin:50% 82%;text-align:left}.piece .travel svg{position:absolute;inset:0;height:100%;width:100%}.piece .travel span{position:absolute;left:15px;top:12px;font-weight:650;font-size:12px;letter-spacing:.14em}.piece .travel strong{position:absolute;bottom:8px;left:13px;font:italic bold 36px/1.2 Georgia,serif;letter-spacing:-1.5px;color:#fff}.piece .travel:hover{box-shadow:0 10px 18px #2314002e}
 @media(max-width:350px){.piece .travel{width:73%}.piece .bar-label{display:none}}</style><div class="piece"><output role="status"></output></div>`
 const piece=root.lastChild,out=piece.firstChild
 const make=(cls,html,styles)=>{let b=document.createElement('button');b.className=cls;b.innerHTML=html;b.style.cssText=styles;piece.append(b);return b}
 if(id==='magnet'){
 frame.style.backgroundImage='radial-gradient(#1a235d2d 1.45px,transparent 1.5px)';frame.style.backgroundSize='18px 18px'
 const b=make('','<span class="halo"></span><span>Let’s talk</span><svg viewBox="0 0 42 42" width="42" height="42"><circle cx="21" cy="21" r="21" fill="'+['#d7ff61','#ffc487','#80e0d1'][v]+'"/><path d="M14 28L28 14M15 14H28V27" stroke="#191924" stroke-width="2.5" fill="none"/></svg>','display:flex;align-items:center;gap:28px;background:#16191e;border:1px solid #171923;color:#fff;font-size:23px;font-weight:550;padding:9px 10px 9px 28px;border-radius:52px;box-shadow:0 10px 18px #0f1d6240,inset 0 2px 1px #fff3')
 b.onclick=()=>{out.textContent='Conversation started';animate(b,[{scale:'.92'},{scale:'1.075'},{scale:'1'}]);wait(()=>out.textContent='',1900)}
 frame.onpointermove=e=>{if(calm||e.pointerType==='touch')return;const box=piece.getBoundingClientRect(),x=e.clientX-box.left-box.width/2,y=e.clientY-box.top-box.height/2
 const f=Math.max(0,1-Math.hypot(x,y)/240);b.style.transform=`translate(${x*f*.55}px,${y*f*.52}px) rotate(${x*f*.055}deg)`}
 frame.onpointerleave=()=>b.style.transform=''
 stop=()=>{frame.onpointermove=frame.onpointerleave=null}
 if(small&&!calm){
 const cursor=document.createElement('div');cursor.style.cssText='position:absolute;left:55%;top:40%;pointer-events:none;filter:drop-shadow(0 3px 4px #0003)'
 cursor.innerHTML='<svg viewBox="0 0 32 34" width="36"><path d="M3 3L29 20L17 21L11 31Z" stroke-width="2.2" stroke="white" fill="#15141d"/></svg>';piece.append(cursor)
 const loop={duration:3900,iterations:Infinity,easing:'ease-in-out'}
 cursor.animate(['translate(95px,65px)','translate(50px,12px)','translate(-52px,6px)','translate(-80px,-41px)','translate(95px,65px)'].map(transform=>({transform})),loop)
 b.animate(['none','translate(27px,7px) rotate(3deg)','translate(-18px,2px)','translate(-24px,-10px) rotate(-3deg)','none'].map(transform=>({transform})),loop)
 }
 }else if(id==='hold'){
 const tone=['#78f6ce','#d1aaff','#ff987a'][v]
 frame.style.backgroundImage=`radial-gradient(ellipse at 50% 100%,${tone}24,transparent 70%),linear-gradient(35deg,#0006,transparent)`
 const b=make('',`<svg width="102" height="102" viewBox="0 0 104 104" fill="none" stroke-linecap="round"><circle cx="52" cy="52" r="49" stroke="#ffffff22" stroke-width="3"/><circle class="amount" cx="52" cy="52" r="49" transform="rotate(-90 52 52)" stroke="${tone}" stroke-dasharray="308" stroke-dashoffset="308" stroke-width="4"/><g stroke="${tone}" stroke-width="2.6"><path d="M32 48A20 20 0 0 1 71 44M34 36Q52 14 73 35M38 61Q42 51 40 48C43 32 65 36 65 51Q66 60 63 67M46 68Q51 57 47 50C46 43 57 41 58 50Q60 61 54 72M52 50Q55 57 50 65M33 54L31 58M72 50V57"/></g></svg><span>Hold to confirm</span>`,'display:grid;gap:14px;justify-items:center;background:transparent;color:white;border:0;font-size:18px;font-weight:500;touch-action:none;user-select:none;box-shadow:none')
 const arc=b.querySelector('.amount'),label=b.lastChild
 let running=false,timer,complete=false
 function start(){if(running||complete)return;running=true;label.textContent='Keep holding…';arc.style.transition=calm?'none':'stroke-dashoffset 1.35s linear';arc.style.strokeDashoffset=0
 timer=setTimeout(()=>{complete=true;running=false;label.textContent='Confirmed ✓';animate(b.firstChild,[{scale:'.88'},{scale:'1.07'},{scale:'1'}]);wait(()=>{complete=false;clear()},1050)},1350)}
 function clear(){if(complete)return;running=false;clearTimeout(timer);label.textContent='Hold to confirm';arc.style.transition='none';arc.style.strokeDashoffset=308}
 b.onpointerdown=start;b.onpointercancel=b.onpointerleave=b.onpointerup=b.onblur=clear;b.oncontextmenu=e=>e.preventDefault()
 b.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)start()}};b.onkeyup=clear;stop=clear;demo(start,3300)
 }else if(id==='stack-swipe'){
 frame.style.backgroundImage='linear-gradient(115deg,#fff4,transparent 38%,#30241818)'
 const names=['Kyoto','Alpine','Capri'],hues=[['#ff7755','#ffceb2','#521f38','#461d2e'],['#89aea0','#e5edc3','#123f38','#102b30'],['#74b7ec','#ffe0ac','#27599b','#0b325f']]
 let active=v
 const cards=names.map((name,i)=>{
 const [sky,light,mountain,dark]=hues[i]
 const el=make('travel',`<svg aria-hidden="true" viewBox="0 0 240 170" preserveAspectRatio="xMidYMid slice"><rect width="240" height="170" fill="${sky}"/><circle cx="167" cy="62" r="36" fill="${light}"/><path d="M0 99L24 89L73 39L103 74L130 67L180 105L218 80L240 66V170H0" fill="${mountain}"/><path d="M46 67L73 39L96 66L79 58L72 65L64 58Z" fill="${light}"/><path d="M0 78Q89 145 240 96V170H0Z" fill="${dark}"/><path d="M114 111Q260 119 168 131T216 172" stroke="${light}" stroke-width="5" fill="none"/></svg><span>FIELD NOTES  /  0${i+1}</span><strong>${name}</strong><span style="clip-path:inset(50%);width:1px;height:1px;overflow:hidden">Next postcard</span>`,`background:${sky};color:${dark}`)
 el.onclick=()=>{let prev=el.style.transform;active=(active+1)%3;arrange();animate(el,[{transform:prev},{transform:'translate(62%,-20%) rotate(20deg)',offset:.48},{transform:el.style.transform}],900);if(!small)cards[active].focus({preventScroll:true})}
 return el
 })
 function arrange(){cards.forEach((el,i)=>{const n=(i-active+3)%3;el.style.zIndex=3-n;el.style.transform='rotate('+[-5,7,-15][n]+'deg) translateY('+[-2,-10,-16][n]+'px)';el.inert=n>0;el.title='Next postcard'})}
 piece.style.height='215px';arrange();demo(()=>cards[active].click(),2800)
 }else if(id==='heart-pop'){
 const color=['#f23e68','#9c4ef8','#fe6a33'][v]
 const b=make('',`<svg width="36" height="36" viewBox="0 0 32 32"><path d="M16 28C-13 9 10-1 16 9C23-1 44 10 16 28Z" fill="none" stroke="${color}" stroke-width="2.4"/></svg><span>248</span>`,'background:#fff;color:#321a2a;border:1px solid #ffffff80;display:flex;gap:12px;padding:16px 27px;align-items:center;border-radius:44px;font-size:26px;font-variant-numeric:tabular-nums;box-shadow:0 10px 30px '+color+'38,inset 0 -3px 2px #48003110')
 let on=false;b.setAttribute('aria-pressed',false)
 b.onclick=()=>{on=!on;b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'249':'248';b.querySelector('path').setAttribute('fill',on?color:'none');animate(b.firstChild,[{scale:'.7'},{scale:'1.45',rotate:'-10deg'},{scale:'1',rotate:'0deg'}])
 if(on&&!calm)for(let i=0;i<12;i++){let s=document.createElement('span');s.setAttribute('aria-hidden','true');s.style.cssText='position:absolute;pointer-events:none;left:29px;font-size:23px;color:'+color;s.textContent=i%2?'✦':'♥';b.append(s);s.animate([{transform:'scale(.1)'},{transform:'rotate('+i*30+'deg) translateY(-76px)',opacity:1},{transform:'rotate('+i*30+'deg) translateY(-112px)',opacity:0}],{duration:840,easing:'ease-out'}).onfinish=()=>s.remove()}}
 demo(()=>b.click(),1800)
 }else if(id==='elastic-tabs'){
 const labels=['Week','Month','Year'];let current=v
 piece.style.cssText='display:flex;padding:6px;background:#fff;border-radius:16px;width:min(94%,327px);box-shadow:0 8px 25px #1c204525'
 const slide=document.createElement('i');slide.style.cssText='position:absolute;border-radius:12px;background:#282738;pointer-events:none';piece.appendChild(slide)
 const buttons=labels.map((s,i)=>{let b=make('',s,'flex:1;font-weight:550;background:transparent;padding:0;border:0;box-shadow:none;font-size:17px');b.onclick=()=>select(i);b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){let next=(current+(e.key==='ArrowRight'?1:2))%3;buttons[next].focus();select(next)}};return b})
 function select(i){current=i;const x=slide.getBoundingClientRect().left,b=buttons[i];buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.style.color=i===j?'white':'#4c4a61'});Object.assign(slide.style,{left:b.offsetLeft+'px',width:b.offsetWidth+'px',height:b.offsetHeight+'px'});animate(slide,[{transform:'translateX('+(x-slide.getBoundingClientRect().left)+'px)'},{transform:'none'}])}
 const resize=new ResizeObserver(()=>select(current));resize.observe(piece);stop=()=>resize.disconnect();select(v);demo(()=>select((current+1)%3),1600)
 }else{
 piece.style.cssText='width:min(88%,310px);padding:22px;border-radius:22px;background:white;box-shadow:0 22px 38px #1424451e'
 const b=make('',`<span style="font-size:28px;background:#e9ebff;color:#374dde;border-radius:15px;padding:12px">⇧</span><span style="display:grid;gap:4px">${['Project archive.zip','Presentation.pdf','Field notes.txt'][v]}<small style="font-weight:450;letter-spacing:0">Upload · 12 MB</small></span>`,'display:flex;gap:12px;align-items:center;text-align:start;background:transparent;color:#171c26;padding:0;border:none;box-shadow:none;font-size:17px')
 const bar=document.createElement('div');bar.style.cssText='margin-top:17px;height:8px;background:#e5e8f1;border-radius:8px;overflow:hidden;width:100%';bar.innerHTML='<div style="height:100%;width:0;background:#4155ef"></div>';piece.appendChild(bar)
 if(v===1)b.style.flexDirection='column';if(v===2)b.style.flexDirection='row-reverse';let timer;b.onclick=()=>{let n=0;bar.firstChild.style.background='#4155ef';clearInterval(timer);timer=setInterval(()=>{n+=2;bar.firstChild.style.width=n+'%';b.querySelector('small').textContent=n+'% uploaded';if(n===100){clearInterval(timer);b.querySelector('small').textContent='Complete ✓';bar.firstChild.style.background='#0c936d';animate(piece,[{scale:'.97'},{scale:'1'}])}},[40,55,30][v])};stop=()=>clearInterval(timer);demo(()=>b.click(),3800)
 }
 return ()=>{clearInterval(repeat);later.forEach(clearTimeout);stop()}
}
for(const id of ['magnet','hold','heart-pop','elastic-tabs','stack-swipe','upload-motion']){
 const x=by(id);x.fn=crafted;x.variants=({'stack-swipe':['Kyoto','Alpine','Capri'],magnet:['Periwinkle','Apricot','Mint'],hold:['Jade','Lilac','Coral'],'heart-pop':['Rose','Iris','Tangerine'],'elastic-tabs':['Week','Month','Year'],'upload-motion':['Cloud','Silver','Lilac']})[id]
}
by('stack-swipe').name='Postcard stack'
by('stack-swipe').desc='Cycle through illustrated travel cards with layered rotation.'
by('hold').desc='Hold the fingerprint until the ring closes. Release early to cancel.'
})()
