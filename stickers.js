function stickerStudio(host,index=0){
 const names=['Star','Heart','Message','Folder','Flame','Check','Wand','Cloud','Lightning']
 const order=[0,1,2,7,3,5,4,8,6]
 const presets=['Cluster','Orbit','Grid','Duet','Solo']
 const initial=Number.isInteger(index)&&names[index]?index:0
 let lead=initial,others=order.slice(),loaded=false,pending
 const controls=[['size','Size',55,140,100,'%'],['spacing','Spacing',35,135,100,'%'],['tilt','Rotation',-180,180,-8,'°'],['hue','Hue',-180,180,0,'°']]
 host.innerHTML=`<section class="stickEdit" aria-label="Candy sticker studio">
 <style>
 .stickEdit{container-type:inline-size;display:block;margin:28px 0 12px;color:#f7f7fa;font:400 1rem/1.5 Inter,system-ui,sans-serif;text-align:start;min-width:0;color-scheme:dark}
 .stickEdit *{box-sizing:border-box;min-width:0}.stickEdit h2{color:inherit;font:650 clamp(1.22rem,3.2cqi,1.6rem)/1.2 Inter,system-ui,sans-serif;letter-spacing:-.035em;margin:0}
 .stickEdit p{margin:.45rem 0 0;font-size:.91rem;color:#c0bec8}.stickBar,.stickBtns{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
 .stickEdit button,.stickEdit select{background:#29292f;color:inherit;font:550 .9rem/1.3 Inter,system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 14px;min-height:44px;border:1px solid #ffffff24;border-radius:12px;cursor:pointer}
 .stickEdit button:hover,.stickEdit select:hover{background:#3b3a42}.stickEdit :focus-visible{outline:3px solid #e3ff60;outline-offset:2px}
 .stickEdit button:disabled{opacity:.5;cursor:wait}.stickEdit .stickSave{background:#e3ff60;color:#161619}.stickEdit .stickSave:hover{background:#f2ffb1}
 .stickLayout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(295px,1fr);gap:clamp(16px,3cqi,32px);margin-top:20px;padding:clamp(12px,2cqi,24px);border-radius:22px;border:1px solid #ffffff20;background:#19191e}
 .stickBoard{align-self:center}.stickClip{background:repeating-conic-gradient(#3e3e46 0% 25%,#33333a 0% 50%) center / 20px 20px;border-radius:16px;overflow:hidden}
 .stickEdit canvas{display:block;width:100%;height:auto;aspect-ratio:1}.stickEdit small{display:block;font-size:.813rem;color:#c3c1cc}
 .stickTools{display:flex;flex-direction:column;gap:14px;justify-content:center;font-size:.91rem}
 .stickEdit .stickGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(46px,1fr));gap:7px;margin-top:7px}
 .stickGrid button{padding:4px;min-height:46px;border:2px solid transparent}
 .stickGrid button[aria-pressed=true]{border-color:#e3ff60;background:#3e4224}
 .stickEdit .stickGrid img{width:100%;height:auto;max-width:52px}
 .stickEdit .stickPair{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
 .stickPair output{color:#e3ff60;font-variant-numeric:tabular-nums}.stickPair select{width:58%;max-width:100%;padding-inline:10px;appearance:auto;background-image:none}
 .stickPair input[type=range]{display:block;width:100%;height:28px;accent-color:#e3ff60;margin:-3px 0 0;cursor:pointer;padding:0;border:0}
 .stickEdit input:disabled{opacity:.4;cursor:default}.stickEdit .stickInfo{margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
 @container(max-width:600px){.stickLayout{grid-template-columns:minmax(0,1fr)}.stickEdit .stickBtns{width:100%}.stickBtns button{flex:auto}.stickBoard{width:100%;max-width:410px;justify-self:center}.stickPair select{font-size:1rem}}
 </style>
 <div class="stickBar"><div><h2>Sticker studio</h2><p>Choose a lead icon and mix your own Candy composition.</p></div>
 <div class="stickBtns"><button type="button" data-change>Shuffle</button><button type="button" class="stickSave" disabled>${typeof ico==='function'?ico('download',17):''}Export PNG</button></div></div>
 <div class="stickLayout">
 <div class="stickBoard"><div class="stickClip"><canvas width="1024" height="1024" role="img" aria-label="Sticker preview"></canvas></div>
 <div class="stickInfo"><small role="status">Preparing icons…</small><button type="button" data-reset>Reset</button></div></div>
 <div class="stickTools">
 <div role="group" aria-label="Choose a lead icon"><div class="stickPair">Lead icon <output></output></div>
 <div class="stickGrid">${names.map((n,i)=>`<button type="button" aria-label="${n}" title="${n}" data-icon="${i}"><img src="${i}.png" alt=""></button>`).join('')}</div></div>
 <label class="stickPair">Layout<select name="layout">${presets.map(p=>'<option>'+p+'</option>').join('')}</select></label>
 <label class="stickPair">Backdrop<select name="backdrop">${['Lilac','Apricot','Midnight','Mint','White','Transparent'].map(p=>'<option>'+p+'</option>').join('')}</select></label>
 ${controls.map(([k,n,min,max,value])=>`<label class="stickPair">${n}<output aria-hidden="true"></output><input aria-label="${n}" type="range" name="${k}" min="${min}" max="${max}" value="${value}"></label>`).join('')}
 </div></div></section>`
 const find=s=>host.querySelector(s),field=n=>find('[name="'+n+'"]')
 const canvas=find('canvas'),g=canvas.getContext('2d'),save=find('.stickSave'),status=find('[role=status]'),picks=Array.from(host.querySelectorAll('[data-icon]'))
 const art=[],masks=[]
 const bg=[['#fff4ff','#a999ff'],['#fff2c7','#ff8a91'],['#534692','#100e22'],['#f4ffd3','#6bd8c5'],['#ffffff','#ffffff']]
 const note='1024 × 1024 px · PNG'
 // Flood only the edge-connected paper to keep white gloss and interior details.
 function cutout(img){
  const w=img.naturalWidth,h=img.naturalHeight,c=document.createElement('canvas')
  c.width=w;c.height=h
  const ctx=c.getContext('2d');ctx.drawImage(img,0,0)
  const pixels=ctx.getImageData(0,0,w,h),a=pixels.data
  const queue=new Uint32Array(w*h),seen=new Uint8Array(w*h)
  let head=0,tail=0
  function seed(p){
   if(seen[p])return
   seen[p]=1
   const i=p*4,r=a[i],b=a[i+2],green=a[i+1]
   const low=Math.min(r,b,green),high=Math.max(r,b,green)
   const shadow=p>w*h*.8&&high<236&&high-low<62&&low>125
   const distance=shadow?0:Math.max(236-low,(high-low)*1.45)
   if(distance>51)return
   a[i+3]=Math.max(0,Math.min(255,(distance-29)*11.6))
   queue[tail++]=p
  }
  for(let x=0;x<w;x++){seed(x);seed((h-1)*w+x)}
  for(let y=0;y<h;y++){seed(y*w);seed(y*w+w-1)}
  while(head<tail){
   const p=queue[head++]
   if(p%w)seed(p-1)
   if(p%w<w-1)seed(p+1)
   if(p>=w)seed(p-w)
   if(p<w*(h-1))seed(p+w)
  }
  ctx.putImageData(pixels,0,0)
  return c
 }
 // Rotate the color axis in pixel data as a fallback for browsers without canvas filters.
 function recolor(img,angle){
  if(!angle)return img
  const c=document.createElement('canvas');c.width=img.width;c.height=img.height
  const ctx=c.getContext('2d')
  if('filter' in ctx){ctx.filter='hue-rotate('+angle+'deg)';ctx.drawImage(img,0,0);return c}
  ctx.drawImage(img,0,0)
  const pixels=ctx.getImageData(0,0,c.width,c.height),a=pixels.data
  const rad=angle*Math.PI/180,k=Math.cos(rad),s=Math.sin(rad)
  for(let i=0;i<a.length;i+=4){
   if(!a[i+3])continue
   const r=a[i],green=a[i+1],b=a[i+2],y=.213*r+.715*green+.072*b
   a[i]=y+k*(r-y)+s*(b-y)
   a[i+1]=y+k*(green-y)+s*(.143*r+.14*green-.283*b)
   a[i+2]=y+k*(b-y)+s*(y-r)
  }
  ctx.putImageData(pixels,0,0)
  return c
 }
 let currentHue=0
 function paint(){
  pending=null
  if(!host.contains(canvas))return
  const layout=field('layout').value,back=field('backdrop').selectedIndex
  const size=+field('size').value/100,spread=+field('spacing').value/100,tilt=+field('tilt').value,hue=+field('hue').value
  field('spacing').disabled=layout==='Solo'
  controls.forEach(([name,,,,suffix])=>{
   const input=field(name),text=input.value+suffix
   input.previousElementSibling.value=input.disabled?'—':text
   input.setAttribute('aria-valuetext',text)
  })
  picks.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===lead)))
  find('.stickPair output').value=names[lead]
  canvas.setAttribute('aria-label',names[lead]+' · '+layout+' layout · '+field('backdrop').value+' backdrop')
  if(!loaded)return
  const sequence=[lead,...others.filter(i=>i!==lead)]
  if(currentHue!==hue){masks.length=0;currentHue=hue}
  g.clearRect(0,0,1024,1024)
  if(bg[back]){
   const gradient=g.createLinearGradient(170,0,760,1024)
   gradient.addColorStop(0,bg[back][0]);gradient.addColorStop(1,bg[back][1])
   g.fillStyle=gradient;g.fillRect(0,0,1024,1024)
  }
  g.save();g.translate(512,512);g.rotate(tilt*Math.PI/180)
  g.imageSmoothingQuality='high'
  function place(n,x,y,w,angle){
   const image=sequence[n],d=w*size
   const sprite=masks[image]||(masks[image]=recolor(art[image],hue))
   g.save();g.translate(x*spread,y*spread);g.rotate(angle*Math.PI/180)
   g.shadowOffsetY=d*.032;g.shadowBlur=d*.04;g.shadowColor='rgba(30,10,66,.19)'
   g.drawImage(sprite,-d/2,-d/2,d,d);g.restore()
  }
  if(layout==='Solo')place(0,0,0,860,0)
  if(layout==='Duet'){place(1,155,-124,610,24);place(0,-154,122,655,-14)}
  if(layout==='Cluster'){
   place(4,-260,224,287,18);place(3,227,-265,264,29)
   place(2,-235,-204,412,-18);place(1,246,206,413,24)
   place(0,-8,-15,569,5)
  }
  if(layout==='Orbit'){
   for(let n=1;n<9;n++){
    const a=n*Math.PI/4
    place(n,360*Math.cos(a),360*Math.sin(a),255,24*Math.cos(a))
   }
   place(0,0,0,470,0)
  }
  if(layout==='Grid'){
   const grid=[1,2,3,4,0,5,6,7,8]
   grid.forEach((n,i)=>place(n,(i%3-1)*304,(Math.floor(i/3)-1)*304,308,0))
  }
  g.restore()
  status.textContent=note
 }
 function change(){
  if(!pending)pending=requestAnimationFrame(paint)
 }
 host.querySelectorAll('input,select').forEach(input=>input.oninput=change)
 picks.forEach((b,i)=>b.onclick=()=>{lead=i;change()})
 find('[data-reset]').onclick=()=>{
  lead=initial;others=order.slice()
  field('layout').selectedIndex=field('backdrop').selectedIndex=0
  controls.forEach(([key,,,value])=>field(key).value=value)
  change()
 }
 find('[data-change]').onclick=()=>{
  const random=n=>Math.floor(Math.random()*n)
  for(let i=8;i>0;i--){const j=random(i+1);[others[i],others[j]]=[others[j],others[i]]}
  lead=(lead+1+random(8))%9
  field('layout').selectedIndex=random(5);field('backdrop').selectedIndex=random(bg.length)
  field('size').value=85+random(22);field('spacing').value=78+random(26)
  field('tilt').value=random(31)-15;field('hue').value=random(121)-60
  change()
 }
 save.onclick=()=>{
  if(!loaded)return
  if(pending){cancelAnimationFrame(pending);paint()}
  const filename='oddkit-'+names[lead].toLowerCase()+'-'+field('layout').value.toLowerCase()+'.png'
  save.disabled=true
  canvas.toBlob(blob=>{
   save.disabled=false
   if(!blob){status.textContent='Export failed. Try again.';return}
   if(typeof download==='function')download(filename,blob,'image/png')
   else{
    const link=document.createElement('a');link.download=filename;link.href=URL.createObjectURL(blob)
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
   }
   status.textContent='PNG prepared · 1024 × 1024 px'
  },'image/png')
 }
 paint()
 Promise.all(picks.map(async (b,i)=>{
  const img=b.querySelector('img');await img.decode()
  art[i]=cutout(img)
  img.src=art[i].toDataURL()
 })).then(()=>{
  loaded=true;paint();save.disabled=false
 }).catch(()=>{status.textContent='Could not load Candy images. Reload the page to retry.'})
}
