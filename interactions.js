(()=>{
function motionUI(root,v,locale,state,id){
 const color=['#e3ff60','#ffb0da','#bda4ff'][v],speed=[350,650,900][v],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const play=(el,frames)=>{if(!reduce)el.animate(frames,{duration:speed,easing:'cubic-bezier(.18,.94,.35,1.15)'})}
 root.innerHTML=`<div class="col" style="align-items:center;gap:22px;--tone:${color}"><div class="row" style="position:relative;justify-content:center"></div><output aria-live="polite"></output></div>`
 const row=root.querySelector('.row'),msg=root.querySelector('output')
 function button(label){
 const b=document.createElement('button')
 b.textContent=label;b.style.cssText='border-radius:30px;background:var(--tone);color:#141219;border:0;padding:13px 24px;font-weight:650;position:relative'
 row.appendChild(b);return b
 }
 if(id==='heart-pop'){
 const b=button('♡ Save');b.setAttribute('aria-pressed','false')
 b.onclick=()=>{let on=b.getAttribute('aria-pressed')!=='true';b.textContent=on?'♥ Saved':'♡ Save';b.setAttribute('aria-pressed',on);play(b,[{transform:'scale(.84)'},{transform:'scale(1.12) rotate(-4deg)'},{transform:'none'}])
 if(on&&!reduce)for(let i=0;i<10;i++){const p=document.createElement('span');p.textContent='♥';p.style.cssText='position:absolute;color:var(--tone);pointer-events:none';p.setAttribute('aria-hidden','true');row.appendChild(p);p.animate([{transform:'scale(.2)'},{transform:'rotate('+i*36+'deg) translateY(-90px) scale(1.3)',opacity:0}],{duration:speed+250}).onfinish=()=>p.remove()}}
 }else if(id==='elastic-tabs'){
 const tabs=['Design','Build','Ship'].map(t=>button(t))
 const slide=document.createElement('div');slide.style.cssText='position:absolute;background:var(--tone);border-radius:32px;pointer-events:none';row.prepend(slide)
 let index=0;function activate(i,animate=true){let before=slide.getBoundingClientRect();index=i;tabs.forEach((b,j)=>{b.style.background='transparent';b.style.color=i===j?'#17141d':'var(--ink)';b.setAttribute('aria-pressed',i===j)})
 let b=tabs[i];Object.assign(slide.style,{width:b.offsetWidth+'px',height:b.offsetHeight+'px',left:b.offsetLeft+'px',top:b.offsetTop+'px'})
 const after=slide.getBoundingClientRect();if(animate)play(slide,[{transform:`translate(${before.left-after.left}px,${before.top-after.top}px)`},{transform:'none'}])
 msg.textContent=['Plan the experience.','Create the interface.','Release the project.'][i]}
 tabs.forEach((b,i)=>{b.onclick=()=>activate(i);b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();let j=(i+3+(e.key==='ArrowRight'?1:-1)*(document.dir==='rtl'?-1:1))%3;tabs[j].focus();activate(j)}}})
 activate(0,false);let ro=new ResizeObserver(()=>activate(index,false));ro.observe(row);return ()=>ro.disconnect()
 }else if(id==='magnet'){
 const b=button('✳ Get started')
 b.onpointermove=e=>{if(reduce||e.pointerType==='touch')return;const r=row.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.26}px,${(e.clientY-r.top-r.height/2)*.32}px)`}
 b.onpointerleave=()=>b.style.transform=''
 b.onclick=()=>{msg.textContent='Welcome aboard.';play(b,[{transform:'scale(.88)'},{transform:'scale(1)'}])}
 }else if(id==='hold'){
 const b=button('Hold to confirm');let timer
 const stop=()=>{clearTimeout(timer);b.style.background='var(--tone)'}
 const start=()=>{if(b.disabled)return;stop();let t=performance.now()
 function step(){const pct=Math.min((performance.now()-t)/(speed+550)*100,100)
 b.style.background=`linear-gradient(90deg,#6ee8b0 ${pct}%,var(--tone) ${pct}%)`
 if(pct<100)timer=setTimeout(step,20);else{b.disabled=true;b.textContent='Confirmed ✓';msg.textContent='Complete';timer=setTimeout(()=>{b.disabled=false;stop();b.textContent='Hold to confirm';msg.textContent=''},1600)}}
 step()}
 b.style.touchAction='none';b.style.userSelect='none';b.oncontextmenu=e=>e.preventDefault()
 b.onpointerdown=start;b.onpointerup=b.onpointercancel=b.onpointerleave=()=>{if(!b.disabled)stop()}
 b.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)start()}}
 b.onkeyup=b.onblur=()=>{if(!b.disabled)stop()};msg.textContent='Press and hold with a pointer, Space or Enter.';return stop
 }else if(id==='stack-swipe'){
 const data=['Start with a sketch','Test a prototype','Share your work'];let i=0
 const b=button(data[0]);b.style.cssText+=';height:150px;width:230px;border-radius:20px;box-shadow:6px 7px #916cf6,12px 14px #f7a4c2'
 b.onclick=()=>{i=(i+1)%3;b.textContent=data[i];msg.textContent=i+1+' of 3';play(b,[{transform:'translateX(40px) rotate(12deg)',opacity:.35},{transform:'none',opacity:1}])};msg.textContent='Select the card to advance.'
 }else{
 const b=button('Upload demo');let timer
 b.onclick=()=>{b.disabled=true;let i=0;timer=setInterval(()=>{i+=10;msg.textContent=i+'% uploaded';b.textContent='Uploading…';if(i===100){clearInterval(timer);b.textContent='✓ Uploaded';play(b,[{transform:'scale(.84)'},{transform:'scale(1)'}]);b.disabled=false}},speed/4)}
 return ()=>clearInterval(timer)
 }
}
for(let [id,n,desc] of [['heart-pop','Heart burst','Save an item with a spring effect and a spray of tiny hearts.'],['elastic-tabs','Sliding selector','Slide a pill between options using pointer input or the keyboard.'],['magnet','Magnetic button','Follow the pointer gently and return to center on exit.'],['hold','Hold to confirm','Fill the action as it is held. Release early to cancel.'],['stack-swipe','Card stack','Cycle through layered cards with a rotating entrance.'],['upload-motion','Upload transition','Animate a simulated upload into a success state.']]){
 add(3,id,n,desc,['Lime · quick','Rose · relaxed','Lavender · slow'],motionUI,[],'Trigger this animation using the component. Reduced motion follows your browser preference.')
 const x=by(id);x.type='Motion';x.key='microinteraction animated web UI transition';x.interactive=true
}
})()
