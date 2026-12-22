const studioShots={
 0:[['phone','Travertine','Three-quarter',.462],['phone-chrome','Liquid metal','Overhead',.462],['phone-hand','Alpine air','Handheld',.462]],
 1:[['pad-desk','Walnut desk','Flat lay',1.33],['pad-sand','Sandstone','Portrait',.75],['pad-night','Blue hour','Landscape',1.33]],
 2:[['laptop','Morning sun','Front',1.66],['lap-loft','Concrete loft','Left angle',1.6],['lap-white','Pearl','Right angle',1.6]],
 3:[['monitor','Plinth','Low angle',16/9],['desk-night','Sound room','Front',16/9],['desk-day','Atelier','Daylight',16/9]],
 8:[['droid-stone','Obsidian','Front',.46],['droid-linen','Linen','Flat lay',.46],['droid-sunset','Copper','Side light',.46]]
}
function photoTexture(shot,src,art,fit,zoom,x,y){
 const ar=shot[3],canvas=document.createElement('canvas')
 const w=canvas.width=Math.round(1800*Math.min(ar,1)),h=canvas.height=Math.round(1800/Math.max(1,ar))
 const ctx=canvas.getContext('2d')
 ctx.imageSmoothingQuality='high'
 if(!art){ctx.drawImage(src,0,0,w,h);return canvas}
 const pad=fit===0&&ar<.6?.055:0
 const scale=fit===1?Math.max(w/art.width,h/art.height)*zoom:Math.min(w/art.width,h/art.height)*(1-pad)
 const W=fit===2?w:art.width*scale,H=fit===2?h:art.height*scale
 ctx.fillStyle='#101114';ctx.fillRect(0,0,w,h)
 if(fit===0){
 // Continue a typical flat UI background into any unused space without repeating edge text.
 ctx.drawImage(art,0,0,art.width,art.height,0,0,8,8)
 const p=ctx.getImageData(0,0,8,8).data
 let channels=[0,1,2].map(k=>Array.from({length:8},(_,i)=>p[i*4+k]).sort((a,b)=>a-b)[4])
 ctx.fillStyle='rgb('+channels.join(',')+')';ctx.fillRect(0,0,w,h)
 }
 ctx.drawImage(art,(w-W)*(fit===1?x:.5),(h-H)*(fit===1?y:.5),W,H)
 return canvas
}
function shotPicker(canvas,model,update){
 let selected=0,previous=-1,oldName,fx
 const presets=$('#presets'),panel=$('#sceneStrip'),info=$('#sceneInfo')
 const current=()=>studioShots[model.value]?.[selected]
 function choose(index){
 const list=studioShots[model.value];if(!list)return
 selected=(index+list.length)%list.length
 update()
 }
 function paint(photo){
 if(previous!==model.value){previous=model.value;selected=0;presets.innerHTML=''}
 panel.hidden=!photo
 if(!photo){oldName=null;return}
 const list=studioShots[model.value]
 if(!presets.childElementCount){
 for(let [i,[name,title,view]] of list.entries()){
 const b=document.createElement('button');b.innerHTML=`<img src="thumb-${name}.jpg" width="160" height="100" alt=""><b>${title}</b><small>${view}</small>`
 b.onclick=()=>choose(i);presets.append(b)
 }}
 ;[...presets.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===selected))
 info.textContent=current()[1]+'  /  '+(selected+1)+' of '+list.length
 }
 $('#lastScene').onclick=()=>choose(selected-1)
 $('#nextScene').onclick=()=>choose(selected+1)
 presets.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();choose(selected+(e.key==='ArrowLeft'?-1:1));presets.children[selected].focus()}}
 function reveal(name){
 if(oldName!==name&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 fx?.cancel()
 const effect=$('#sceneEffect').value
 const frames=[
 [{opacity:.2,filter:'blur(6px)'},{opacity:1,filter:'blur(0px)'}],
 [{clipPath:'inset(0 100% 0 0 round 18px)'},{clipPath:'inset(0 0 0 0 round 18px)'}],
 [{opacity:.15,translate:'0 12px'},{opacity:1,translate:'0 0'}]]
 if(frames[effect])fx=canvas.animate(frames[effect],{duration:480,easing:'cubic-bezier(.2,.82,.21,1)'})
 }
 oldName=name
 }
 return {paint,current,reveal,choose}
}
