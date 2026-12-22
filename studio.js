const paths=[
'M12 20C-5 9 5 0 12 7C19 0 29 9 12 20Z','M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',
'M4 17Q6 14 6 9A6 6 0 0 1 18 9Q18 14 20 17ZM10 20Q12 23 14 20',
'M3 7V5Q3 4 5 4H10L13 7H19Q21 7 21 9V18Q21 20 19 20H5Q3 20 3 18Z',
'M20 15A9 9 0 0 1 9 4A9 9 0 1 0 20 15Z',
'M3 5H21V19H3ZM3 6L12 13L21 6',
'M3 4H21V20H3ZM3 17L10 10L15 15L18 12L21 15M16 8h.5',
'M10 2H14L15 5L18 4L21 8L19 11V13L21 16L18 20L15 19L14 22H10L9 19L6 20L3 16L5 13V11L3 8L6 4L9 5ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12Z',
'M3 10L12 3L21 10V21H15V14H9V21H3Z','M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21','M3 12H21M12 3V21','M4 12L10 18L21 6','M6 3H18V21L12 16L6 21Z','M12 15V2M7 7L12 2L17 7M4 13V21H20V13','M7 19A5 5 0 1 1 6 9A7 7 0 0 1 19 10Q25 17 18 19Z','M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7','M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 2V4M12 20V22M2 12H4M20 12H22M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4','M2 7H7L9 4H15L17 7H22V20H2ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13','M6 3L21 12L6 21Z','M6 4H10V20H6ZM14 4H18V20H14Z','M4 5H20M4 12H20M4 19H20','M5 5L19 19M19 5L5 19','M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21C4 11 20 11 20 21Z','M5 11H19V21H5ZM8 11V7A4 4 0 1 1 16 7V11M12 15V17']
const vector=(i,color='currentColor',size=24,stroke=1.8)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${by('outline').variants[i]}"><path d="${paths[i]}"/></svg>`
const collections=[
['store','Storefront kit','Commerce',['pricing-table','cart-line','checkout-steps','rating','coupon']],
['identity','Account UI kit','Authentication',['login','sign-up','otp-verification','password-reset','profile-menu','permission-button']],
['insights','Analytics kit','Dashboard',['stat','line','bar','donut','heatmap','date-range','filter-bar','table']],
['launch','Launch page kit','Marketing',['hero','features','testimonial','logos','cta','faq','site-footer']],
['navigation-kit','Navigation kit','Navigation',['navbar','sidebar','tabs','breadcrumbs','pagination','stepper','command-palette','skip-links','mega-menu']]]
for(const [id,name,k,list] of collections){
special(id,name,'UI kits',list,k+' patterns in one React collection.')
let x=by(id);x.bg=['#fff1d8','#eeebff','#dcf1fe','#ffe5f0','#e4f6ed'][collections.findIndex(c=>c[0]===id)]
x.cover=`<div class="cover">${ico('layers',32)}<br>${k}</div>`
}
function animate(root,v,locale,state,id){
 const type=['orbit','typewave','burst','flip','aurora','bounce','reveal','ripple'].indexOf(id)
 const titles=['Orbit','Create.','Saved!','Pass','Polar','Loading','Studio','Tap']
 root.innerHTML=`<style>.scene{border-radius:20px;background:radial-gradient(circle at 60% 30%,#402878,#100d21 80%);height:240px;overflow:hidden;display:grid;place-items:center;isolation:isolate;position:relative;color:white;perspective:600px}.scene i{position:absolute;display:block;background:linear-gradient(130deg,#fbebff,#a763ff 38%,#5833db 63%,#aaf);border-radius:100%;width:24px;height:24px}.scene strong{font-size:clamp(1.6rem,8vw,3rem);letter-spacing:-.04em}.scene button{position:absolute;inset:0;width:100%;height:100%;background:transparent;border:none}.scene button:focus-visible{outline-offset:-4px}</style><div class="col"><div class="scene"><strong>${titles[type]}</strong><button aria-label="Replay motion"></button></div><div class="row" style="justify-content:center"><button>Replay</button><button>Pause</button><select aria-label="Speed"><option value=".5">0.5×</option><option selected value="1">1×</option><option value="2">2×</option></select></div></div>`
 const scene=root.querySelector('.scene'),title=scene.firstChild,[tap,replay,pause]=root.querySelectorAll('button'),speed=root.querySelector('select'),duration=v?3600:1800
 let animations=[]
 if(v){title.style.fontFamily="Georgia";title.style.fontStyle="italic";title.style.letterSpacing="-.05em";scene.style.background="radial-gradient(ellipse at 30% 80%,#235b63,#101622)"}
 function run(el,frames,delay=0){const a=el.animate(frames,{duration,iterations:Infinity,easing:'cubic-bezier(.45,0,.2,1)',delay});animations.push(a)}
 if(type===1||type===6){
 title.innerHTML=Array.from(title.textContent).map(c=>'<span style="display:inline-block">'+c+'</span>').join('')
 Array.from(title.children).forEach((s,i)=>run(s,[{transform:type===1?'translateY(0)':'rotateY(90deg)',opacity:type===1?1:0},{transform:type===1?'translateY(-24px)':'rotateY(0)',opacity:1},{transform:'none',opacity:1}],i*110))
 }else if(type===3){
 title.style.cssText+=';padding:28px 48px;background:linear-gradient(145deg,#ea99ff,#6332ec);border-radius:16px;box-shadow:inset 1px 2px 1px #fff8'
 run(title,[{transform:'rotateY(-32deg) rotateZ(5deg)'},{transform:'rotateY(32deg) rotateZ(-5deg)'},{transform:'rotateY(-32deg) rotateZ(5deg)'}])
 }else{
 const count=[12,0,22,0,5,3,0,4][type]
 for(let i=0;i<count;i++){
 let p=document.createElement('i');scene.prepend(p);let deg=360*i/count
 p.style.zIndex=-1
 if(v&&type===0)p.style.scale=.55+i*.06;if(v&&type===2)p.style.translate=(i%2?30:-30)+'px 0';if(v&&type===4)p.style.scale='1.5 .5';if(type===0){p.style.cssText+=';width:80px;height:80px;background:transparent;border:6px solid #b591ff;box-shadow:0 0 9px #a879ee66,inset 0 0 6px #fff7';run(p,[0,180,360].map(a=>({transform:'rotate('+(deg+a)+'deg) translate(48px) rotateX(48deg)'})))}
 if(type===2){p.style.cssText+=';border-radius:2px;background:hsl('+deg+' 85% 70%);width:8px;height:14px';run(p,[{transform:'scale(0)'},{transform:'rotate('+deg+'deg) translateY(92px)',opacity:1},{transform:'rotate('+deg+'deg) translateY(130px)',opacity:0}])}
 if(type===4){p.style.cssText+=';width:55%;height:70%;filter:blur(25px);background:hsl('+(180+35*i)+' 85% 50%)';run(p,[0,180,360].map(a=>({transform:'rotate('+(a+deg)+'deg) translateX(50%)'})))}
 if(type===5){p.style.marginLeft=(i-1)*64+'px';title.style.marginTop='110px';run(p,[{transform:'translateY(0)'},{transform:'translateY(-48px)'},{transform:'translateY(0)'}],i*175)}
 if(type===7){p.style.cssText+=';background:transparent;border:1px solid #cebbff;width:120px;height:120px';run(p,[{transform:'scale(.5)'},{transform:'scale(2)',opacity:0}],i*duration/count)}
 }}
 function play(on){animations.forEach(a=>on?a.play():a.pause());pause.textContent=on?'Pause':'Play'}
 speed.onchange=()=>animations.forEach(a=>a.playbackRate=Number(speed.value))
 tap.onclick=replay.onclick=()=>{animations.forEach(a=>a.currentTime=0);play(true)}
 pause.onclick=()=>play(pause.textContent==='Play')
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){animations.forEach(a=>a.currentTime=duration*.45);play(false)}
 return ()=>animations.forEach(a=>a.cancel())
}
for(let [id,name,desc] of [
['orbit','Orbital rings','Orbit twelve fine lilac glass rings around a centered wordmark. Tilt each ring 48 degrees in depth and stagger their angles by 30 degrees.'],
['typewave','Kinetic type','Lift each letter of “Create.” by 24px in sequence with 110ms between letters, then ease them back onto the baseline.'],
['burst','Confetti burst','Celebrate a successful save with 22 multicolor paper strips that burst out from the center and disappear at the edges.'],
['flip','Floating pass','Rock a thick iridescent membership pass from −32 to 32 degrees on its Y axis, with a subtle counter-rotation on Z.'],
['aurora','Aurora background','Blend five blurred circles in cool cyan, violet and pink behind a still headline. Rotate each color around a common center.'],
['bounce','Elastic loader','Animate three glossy purple spheres with a staggered vertical bounce above a loading label.'],
['reveal','Studio reveal','Reveal the word Studio one glyph at a time with a 90-degree rotation and a gradual opacity ramp.'],
['ripple','Touch ripple','Send four concentric lavender outlines outward from a central touch target and fade them as they expand.']]){
 add(0,id,name,desc,['Snappy','Cinematic'],animate)
 const x=by(id);x.type='Motion';x.key='animation prompt microinteraction 3D '+name;x.bg='radial-gradient(ellipse at 55% 40%,#462969,#151129 75%)'
 x.cover=id==='orbit'?`<div class="rings">${Array.from({length:16},(_,i)=>`<i style="--r:${i*22.5}deg"></i>`).join('')}</div>`:`<div style="color:white" class="cover pulse">${name}</div>`
}
