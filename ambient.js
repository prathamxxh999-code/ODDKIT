;(()=>{
add(0,'bg-aurora','Flux aurora','Drifting pools of colored light blend into a deep mesh gradient.',["Borealis","Papaya","Ultraviolet"],function(root,v){
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const full=root.parentElement?.tagName==='MAIN'&&root.parentElement.childElementCount===1
 canvas.style.cssText=full?'display:block;position:fixed;inset:0;width:100%;height:100%;pointer-events:none':'display:block;width:100%;aspect-ratio:16/9;pointer-events:none'
 root.replaceChildren(canvas)
 const g=canvas.getContext('2d',{alpha:false}),{sin,cos}=Math
 let w,h,elapsed=0,last=0,frame=0,visible=true,paused=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const colors=[['#020e2a','#1342e4','#08edc4','#8affcb','#8045fd'],['#23051f','#dc1275','#ff7a2b','#ffc777','#840471'],['#0e0726','#8248ff','#fa72c9','#ffd2ea','#2956ea']][v]
 function draw(t){
  g.fillStyle=colors[0];g.fillRect(0,0,w,h)
  function pool(x,y,a,b,rotation,c){
   g.save();g.translate(x*w,y*h);g.rotate(rotation);g.scale(a*w,b*h)
   const glow=g.createRadialGradient(0,0,0,0,0,1)
   glow.addColorStop(0,c);glow.addColorStop(.4,c+'9f');glow.addColorStop(1,c+'00')
   g.fillStyle=glow;g.fillRect(-1,-1,2,2);g.restore()
  }
  pool(.2+.21*sin(t),.64,.65,.74,-.3,colors[1])
  pool(.92+.08*cos(t),.28,.54,.85,-.1,colors[4])
  pool(.54+.14*cos(t),.54+.13*sin(t),.7,.24,-.5+.2*sin(t),colors[2])
  pool(.32+.12*sin(t),.56+.12*cos(t),.43,.12,-.65+.26*sin(t),colors[3])
  pool(.48+.14*sin(t),.98,.54,.48,-.56,colors[0])
 }
 function resize(){
  const rect=canvas.getBoundingClientRect()
  const scale=Math.min(1.6,devicePixelRatio,1152/Math.max(1,rect.width),800/Math.max(1,rect.height))
  canvas.width=w=Math.max(1,Math.round(rect.width*scale));canvas.height=h=Math.max(1,Math.round(rect.height*scale))
  draw(elapsed)
 }
 function tick(now){
  if(!last)last=now
  if(now-last>=40){
   elapsed+=Math.min(150,now-last)*.00075;last=now;draw(elapsed)
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame);last=0
  if(visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)
 }
 function message(e){
  if(e.source!==window.parent||typeof e.data?.oddkitPaused!=='boolean')return
  paused=e.data.oddkitPaused;sync()
 }
 const sizeObserver=new ResizeObserver(resize)
 const viewObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 sizeObserver.observe(canvas);viewObserver.observe(canvas)
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('message',message)
 resize();sync()
 return ()=>{
  cancelAnimationFrame(frame);sizeObserver.disconnect();viewObserver.disconnect()
  reduced.removeEventListener('change',sync)
  document.removeEventListener('visibilitychange',sync)
  window.removeEventListener('message',message)
 }
},[],'Decorative canvas. Motion stops offscreen and stays still when reduced motion is enabled. Keep text on a separate high-contrast surface.')
Object.assign(items.at(-1),{type:'Motion',key:'background ambient aurora mesh gradient blur glow light',genre:'Backgrounds',interactive:true})
add(0,'bg-afterglow','Analog sunset','A grainy print of a sun sinking behind layered hills.',["Vermilion","Cobalt","Orchid"],function(root,v){
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const full=root.parentElement?.tagName==='MAIN'&&root.parentElement.childElementCount===1
 canvas.style.cssText=full?'display:block;position:fixed;inset:0;width:100%;height:100%;pointer-events:none':'display:block;width:100%;aspect-ratio:16/9;pointer-events:none'
 root.replaceChildren(canvas)
 const g=canvas.getContext('2d',{alpha:false}),{sin,cos}=Math
 let w,h,elapsed=0,last=0,frame=0,visible=true,paused=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const [sky,rim,sun,hill]=[['#371631','#ff5533','#ffed95','#180c29'],['#001b49','#4b9bff','#befcff','#03032a'],['#2b0f63','#ee72c9','#fff0ca','#170d2d']][v]
 const noise=document.createElement('canvas');noise.width=noise.height=144
 const pixels=noise.getContext('2d'),dust=pixels.createImageData(144,144)
 for(let i=0;i<dust.data.length;i+=4){
  dust.data[i]=dust.data[i+1]=dust.data[i+2]=Math.random()<.5?0:255
  dust.data[i+3]=Math.random()*44
 }
 pixels.putImageData(dust,0,0)
 const grain=g.createPattern(noise,'repeat')
 function draw(t){
  const x=w*(.57+.1*sin(t*.7)),y=h*(.52+.08*sin(t)),r=Math.min(w,h)*.295
  const dusk=g.createLinearGradient(0,0,0,h)
  dusk.addColorStop(0,sky);dusk.addColorStop(.66,rim);dusk.addColorStop(1,sun)
  g.fillStyle=dusk;g.fillRect(0,0,w,h)
  const halo=g.createRadialGradient(x,y,r*.72,x,y,r*2)
  halo.addColorStop(0,sun+'aa');halo.addColorStop(1,rim+'00');g.fillStyle=halo;g.fillRect(0,0,w,h)
  const disk=g.createLinearGradient(0,y-r,0,y+r);disk.addColorStop(0,sun);disk.addColorStop(1,rim)
  g.fillStyle=disk;g.beginPath();g.arc(x,y,r,0,7);g.fill()
  for(let i=0;i<4;i++){
   g.fillStyle=[hill+'48',hill+'77',hill+'be',hill][i]
   g.beginPath();g.moveTo(0,h)
   for(let j=0;j<=120;j++){
    const k=j/120
    g.lineTo(w*k,h*(.6+i*.086+.068*sin(8*k+i*1.5+t*.8)+.05*sin(k*3.9-t+i*3)))
   }
   g.lineTo(w,h);g.fill()
  }
  g.save();g.translate(Math.floor(2*sin(t*15))-3,Math.floor(2*cos(t*11))-3)
  g.fillStyle=grain;g.fillRect(0,0,w+8,h+8);g.restore()
 }
 function resize(){
  const rect=canvas.getBoundingClientRect()
  const scale=Math.min(1.6,devicePixelRatio,1152/Math.max(1,rect.width),800/Math.max(1,rect.height))
  canvas.width=w=Math.max(1,Math.round(rect.width*scale));canvas.height=h=Math.max(1,Math.round(rect.height*scale))
  draw(elapsed)
 }
 function tick(now){
  if(!last)last=now
  if(now-last>=40){
   elapsed+=Math.min(150,now-last)*.00075;last=now;draw(elapsed)
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame);last=0
  if(visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)
 }
 function message(e){
  if(e.source!==window.parent||typeof e.data?.oddkitPaused!=='boolean')return
  paused=e.data.oddkitPaused;sync()
 }
 const sizeObserver=new ResizeObserver(resize)
 const viewObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 sizeObserver.observe(canvas);viewObserver.observe(canvas)
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('message',message)
 resize();sync()
 return ()=>{
  cancelAnimationFrame(frame);sizeObserver.disconnect();viewObserver.disconnect()
  reduced.removeEventListener('change',sync)
  document.removeEventListener('visibilitychange',sync)
  window.removeEventListener('message',message)
 }
},[],'Decorative canvas. Motion stops offscreen and stays still when reduced motion is enabled. Keep text on a separate high-contrast surface.')
Object.assign(items.at(-1),{type:'Motion',key:'background ambient grain film noise dusk solar landscape sunset',genre:'Backgrounds',interactive:true})
add(0,'bg-glyph','Glyph tide','A luminous wave travels through a field of monospace characters.',["Terminal","Bubblegum","Glacier"],function(root,v){
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const full=root.parentElement?.tagName==='MAIN'&&root.parentElement.childElementCount===1
 canvas.style.cssText=full?'display:block;position:fixed;inset:0;width:100%;height:100%;pointer-events:none':'display:block;width:100%;aspect-ratio:16/9;pointer-events:none'
 root.replaceChildren(canvas)
 const g=canvas.getContext('2d',{alpha:false}),{sin,cos}=Math
 let w,h,elapsed=0,last=0,frame=0,visible=true,paused=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const [base,ink,core]=[['#031915','#00e682','#e3ff87'],['#210821','#ff46b9','#fff2fc'],['#010824','#287eff','#6beeff']][v]
 const chars='  ·.:=+*#%@$'
 function draw(t){
  g.fillStyle=base;g.fillRect(0,0,w,h)
  const step=Math.max(8,w/51,h/32)
  g.font='bold '+step+'px monospace'
  for(let x=0;x<w;x+=step*.83){
   const u=x/w*7,middle=.49+.23*sin(u-t)+.09*sin(1.9*u+t)
   for(let y=0;y<h+step;y+=step){
    const d=Math.abs(y/h-middle)
    const energy=.22+.69*Math.exp(-d*d*32)+.14*cos(y/step*.94+u*3+t*2)+.09*sin(y/step*2+u*7-t*2)
    g.globalAlpha=Math.max(.18,Math.min(1,energy+.09));g.fillStyle=energy>.78?core:ink
    g.fillText(chars[Math.max(0,Math.min(chars.length-1,Math.floor(energy*chars.length)))],x,y)
   }
  }
  g.globalAlpha=1
 }
 function resize(){
  const rect=canvas.getBoundingClientRect()
  const scale=Math.min(1.6,devicePixelRatio,1152/Math.max(1,rect.width),800/Math.max(1,rect.height))
  canvas.width=w=Math.max(1,Math.round(rect.width*scale));canvas.height=h=Math.max(1,Math.round(rect.height*scale))
  draw(elapsed)
 }
 function tick(now){
  if(!last)last=now
  if(now-last>=75){
   elapsed+=Math.min(150,now-last)*.00075;last=now;draw(elapsed)
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame);last=0
  if(visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)
 }
 function message(e){
  if(e.source!==window.parent||typeof e.data?.oddkitPaused!=='boolean')return
  paused=e.data.oddkitPaused;sync()
 }
 const sizeObserver=new ResizeObserver(resize)
 const viewObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 sizeObserver.observe(canvas);viewObserver.observe(canvas)
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('message',message)
 resize();sync()
 return ()=>{
  cancelAnimationFrame(frame);sizeObserver.disconnect();viewObserver.disconnect()
  reduced.removeEventListener('change',sync)
  document.removeEventListener('visibilitychange',sync)
  window.removeEventListener('message',message)
 }
},[],'Decorative canvas. Motion stops offscreen and stays still when reduced motion is enabled. Keep text on a separate high-contrast surface.')
Object.assign(items.at(-1),{type:'Motion',key:'background ambient ascii text wave matrix terminal digital glow',genre:'Backgrounds',interactive:true})
add(0,'bg-pulse','Halftone pulse','Expanding ripples modulate a staggered field of printed dots.',["Poppy","Chartreuse","Porcelain"],function(root,v){
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const full=root.parentElement?.tagName==='MAIN'&&root.parentElement.childElementCount===1
 canvas.style.cssText=full?'display:block;position:fixed;inset:0;width:100%;height:100%;pointer-events:none':'display:block;width:100%;aspect-ratio:16/9;pointer-events:none'
 root.replaceChildren(canvas)
 const g=canvas.getContext('2d',{alpha:false}),{sin,cos}=Math
 let w,h,elapsed=0,last=0,frame=0,visible=true,paused=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const [base,ink]=[['#ff633c','#240d24'],['#d6ff54','#15160c'],['#efedff','#4210dc']][v]
 function draw(t){
  g.fillStyle=base;g.fillRect(0,0,w,h)
  const s=Math.max(8,w/38,h/25),cx=(.46+.17*sin(t*.8))*w,cy=(.44+.12*cos(t))*h
  g.fillStyle=ink;g.beginPath()
  for(let i=0;i<h/s+1;i++)for(let j=-1;j<w/s+1;j++){
   const x=(j+(i%2)*.5)*s,y=i*s,d=Math.hypot(x-cx,y-cy)/Math.min(w,h)
   const radius=s*(.3+.235*sin(20*d-t*2+.62*cos(6*x/w+t)+.5*sin(7*y/h-t)))
   g.moveTo(x+radius,y);g.arc(x,y,radius,0,Math.PI*2)
  }
  g.fill()
 }
 function resize(){
  const rect=canvas.getBoundingClientRect()
  const scale=Math.min(1.6,devicePixelRatio,1152/Math.max(1,rect.width),800/Math.max(1,rect.height))
  canvas.width=w=Math.max(1,Math.round(rect.width*scale));canvas.height=h=Math.max(1,Math.round(rect.height*scale))
  draw(elapsed)
 }
 function tick(now){
  if(!last)last=now
  if(now-last>=40){
   elapsed+=Math.min(150,now-last)*.00075;last=now;draw(elapsed)
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame);last=0
  if(visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)
 }
 function message(e){
  if(e.source!==window.parent||typeof e.data?.oddkitPaused!=='boolean')return
  paused=e.data.oddkitPaused;sync()
 }
 const sizeObserver=new ResizeObserver(resize)
 const viewObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 sizeObserver.observe(canvas);viewObserver.observe(canvas)
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('message',message)
 resize();sync()
 return ()=>{
  cancelAnimationFrame(frame);sizeObserver.disconnect();viewObserver.disconnect()
  reduced.removeEventListener('change',sync)
  document.removeEventListener('visibilitychange',sync)
  window.removeEventListener('message',message)
 }
},[],'Decorative canvas. Motion stops offscreen and stays still when reduced motion is enabled. Keep text on a separate high-contrast surface.')
Object.assign(items.at(-1),{type:'Motion',key:'background ambient halftone dots pattern print ripple radial retro',genre:'Backgrounds',interactive:true})
add(0,'bg-silk','Ribbon current','Fine luminous threads fold into a flowing sheet of color.',["Spectral","Ice","Rose gold"],function(root,v){
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const full=root.parentElement?.tagName==='MAIN'&&root.parentElement.childElementCount===1
 canvas.style.cssText=full?'display:block;position:fixed;inset:0;width:100%;height:100%;pointer-events:none':'display:block;width:100%;aspect-ratio:16/9;pointer-events:none'
 root.replaceChildren(canvas)
 const g=canvas.getContext('2d',{alpha:false}),{sin,cos}=Math
 let w,h,elapsed=0,last=0,frame=0,visible=true,paused=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const colors=[['#fb3d98','#ffad5c','#ab79ff','#32e7ff'],['#5631f4','#a2edff','#59f5e2','#497aff'],['#ff562d','#ffdaf6','#ffad57','#e6306d']][v]
 function draw(t){
  const light=g.createRadialGradient(w*.45,h*.45,0,w*.45,h*.45,w*.72)
  light.addColorStop(0,'#1c1234');light.addColorStop(1,'#03030c');g.fillStyle=light;g.fillRect(0,0,w,h)
  const thread=g.createLinearGradient(0,0,w,h*.6)
  colors.forEach((c,i)=>thread.addColorStop(i/3,c))
  g.strokeStyle=thread;g.lineWidth=Math.max(.68,h/390)
  g.globalCompositeOperation='lighter'
  for(let i=0;i<58;i++){
   const q=i/57
   g.globalAlpha=.3+.38*q;g.beginPath()
   for(let j=0;j<=100;j++){
    const x=j/100
    const y=.51+.215*sin(7*x-t+2.4*q)+.145*sin(4*x+t*1.2-2*q)+.115*cos(10*x+.6*t+4*q)
    g.lineTo(x*w,y*h)
   }
   g.stroke()
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over'
 }
 function resize(){
  const rect=canvas.getBoundingClientRect()
  const scale=Math.min(1.6,devicePixelRatio,1152/Math.max(1,rect.width),800/Math.max(1,rect.height))
  canvas.width=w=Math.max(1,Math.round(rect.width*scale));canvas.height=h=Math.max(1,Math.round(rect.height*scale))
  draw(elapsed)
 }
 function tick(now){
  if(!last)last=now
  if(now-last>=40){
   elapsed+=Math.min(150,now-last)*.00075;last=now;draw(elapsed)
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame);last=0
  if(visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)
 }
 function message(e){
  if(e.source!==window.parent||typeof e.data?.oddkitPaused!=='boolean')return
  paused=e.data.oddkitPaused;sync()
 }
 const sizeObserver=new ResizeObserver(resize)
 const viewObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 sizeObserver.observe(canvas);viewObserver.observe(canvas)
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('message',message)
 resize();sync()
 return ()=>{
  cancelAnimationFrame(frame);sizeObserver.disconnect();viewObserver.disconnect()
  reduced.removeEventListener('change',sync)
  document.removeEventListener('visibilitychange',sync)
  window.removeEventListener('message',message)
 }
},[],'Decorative canvas. Motion stops offscreen and stays still when reduced motion is enabled. Keep text on a separate high-contrast surface.')
Object.assign(items.at(-1),{type:'Motion',key:'background ambient silk ribbon lines mesh wave abstract gradient vector',genre:'Backgrounds',interactive:true})
add(0,'bg-orbit','Orbital contours','Nested contours trace a rotating tunnel with a shifting vanishing point.',["Lilac ink","Ink & cream","Tangerine"],function(root,v){
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const full=root.parentElement?.tagName==='MAIN'&&root.parentElement.childElementCount===1
 canvas.style.cssText=full?'display:block;position:fixed;inset:0;width:100%;height:100%;pointer-events:none':'display:block;width:100%;aspect-ratio:16/9;pointer-events:none'
 root.replaceChildren(canvas)
 const g=canvas.getContext('2d',{alpha:false}),{sin,cos}=Math
 let w,h,elapsed=0,last=0,frame=0,visible=true,paused=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const [a,b]=[['#1f0d36','#bfa4ff'],['#170f0b','#fff3d6'],['#331324','#ff8b4e']][v]
 function draw(t){
  g.fillStyle=a;g.fillRect(0,0,w,h)
  const size=Math.max(w,h)
  for(let i=40;i>=1;i--){
   const q=i/40,r=q**1.4*size*1.55
   g.save()
   g.translate(w*(.51+.19*sin(q*8+t)),h*(.51+.19*cos(q*9-t)))
   g.rotate(t*.34+q*2.2)
   g.beginPath();g.roundRect(-r,-r*.77,2*r,1.54*r,.46*r)
   g.fillStyle=i%2?b:a;g.fill()
   g.restore()
  }
 }
 function resize(){
  const rect=canvas.getBoundingClientRect()
  const scale=Math.min(1.6,devicePixelRatio,1152/Math.max(1,rect.width),800/Math.max(1,rect.height))
  canvas.width=w=Math.max(1,Math.round(rect.width*scale));canvas.height=h=Math.max(1,Math.round(rect.height*scale))
  draw(elapsed)
 }
 function tick(now){
  if(!last)last=now
  if(now-last>=40){
   elapsed+=Math.min(150,now-last)*.00075;last=now;draw(elapsed)
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame);last=0
  if(visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)
 }
 function message(e){
  if(e.source!==window.parent||typeof e.data?.oddkitPaused!=='boolean')return
  paused=e.data.oddkitPaused;sync()
 }
 const sizeObserver=new ResizeObserver(resize)
 const viewObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 sizeObserver.observe(canvas);viewObserver.observe(canvas)
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('message',message)
 resize();sync()
 return ()=>{
  cancelAnimationFrame(frame);sizeObserver.disconnect();viewObserver.disconnect()
  reduced.removeEventListener('change',sync)
  document.removeEventListener('visibilitychange',sync)
  window.removeEventListener('message',message)
 }
},[],'Decorative canvas. Motion stops offscreen and stays still when reduced motion is enabled. Keep text on a separate high-contrast surface.')
Object.assign(items.at(-1),{type:'Motion',key:'background ambient op art optical geometric abstract contours spiral tunnel',genre:'Backgrounds',interactive:true})
})();
