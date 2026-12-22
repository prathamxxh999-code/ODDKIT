;(function(){
const sets=[
['travel','Travel',48,'#c3e6ee','hero-travel date-range combobox carousel rating card checkout-steps'],
['finance','Banking',9,'#c3e7d0','hero-finance stat table line otp-verification date-range toast'],
['audio','Audio',53,'#f7b08b','hero-sound slider icon-button carousel search tabs reel-sonic'],
['projects','Workspace',3,'#c7baff','hero-saas sidebar tree command-palette table dialog file-upload'],
['culture','Events',54,'#ffcbce','hero-event date-picker timeline cart-line coupon checkout-steps reel-ticket'],
['studio','Portfolio',49,'#e4ed9f','hero-agency navbar image testimonial accordion cta site-footer'],
['learning','Learning',56,'#ffe2b8','video progress-bar accordion list breadcrumb tabs editor'],
['social','Community',20,'#bfcfff','sign-up avatar profile-menu toast textarea badge tag'],
['realty','Property',52,'#e2cfb3','carousel filter-bar card price slider date-picker form-validation map'],
['wellness','Wellness',50,'#abdcd4','stepper radio date-picker phone-input toggle alert timeline']
]
for(const [id,name,kitArt,bg,refs] of sets){
 const variants=refs.replace(' search ',' text-input ').replace(' breadcrumb ',' breadcrumbs ').replace(' price ',' pricing-table ').replace(' map',' details').split(' ').filter(id=>by(id)?.fn)
 items.push({id:'collection-'+id,name:name+' UI kit',type:'UI kits',kitArt,bg,author:'Oddkit',license:'MIT',variants,info:variants.length+' components',key:'React design system template '+id,desc:'A coordinated selection of React examples for '+name.toLowerCase()+' products.'})
}
})()
function kitThumb(x){return `<div class="thumb kitDisplay" style="--kitBg:${x.bg};--kitInk:#1a1c23"><div><small>UI KIT   /   0${x.variants.length}</small><strong>${x.name.replace(' UI kit','')}</strong></div><img alt="" src="still-${x.kitArt}.png" loading="lazy"></div>`}
function mockupPage(){
 main.innerHTML=`<div class="sectionhead"><h1>Mockups</h1><span>Local editor · PNG export</span></div>
 <div class="mockWrap"><canvas id="mockCanvas" aria-label="Mockup preview" width="1600" height="1200"></canvas><div class="mockFields">
 <label class="wide">Screenshot<input id="mockInput" type="file" accept="image/png,image/jpeg,image/webp"></label>
 <label>Frame<select id="mockKind"><option>Browser</option><option>Phone</option><option>Tablet</option><option>Laptop</option><option>Art print</option></select></label>
 <label>Image fit<select id="mockFit"><option>Fit</option><option>Fill</option></select></label>
 <label>Background<input id="mockColor" type="color" value="#cfc6ee"></label>
 <label>Angle<input type="range" min="-10" max="10" value="-4" id="mockAngle"></label>
 <button id="mockSave" class="solid">Save PNG</button><button class="outline" id="mockReset">Reset</button>
 <small class="wide" id="mockStatus" role="status">Images stay in this browser. Choose a PNG, JPEG or WebP up to 12 MB.</small></div></div><div class="intro"><h2>More resources</h2><a class="btn outline" href="https://ui8.net/category/mockups" target="_blank" rel="noopener">UI8 mockups ↗</a> <a class="btn outline" href="https://ui8.net/category/ui-kits" target="_blank" rel="noopener">UI8 kits ↗</a> <a class="btn outline" href="https://ui8.net/electric/" target="_blank" rel="noopener">Electric ↗</a></div>`
 const canvas=$('#mockCanvas'),c=canvas.getContext('2d'),kind=$('#mockKind'),fit=$('#mockFit'),color=$('#mockColor'),angle=$('#mockAngle'),status=$('#mockStatus'),input=$('#mockInput')
 let photo=null,request=0
 function rect(x,y,w,h,r,fill){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function draw(){
 const i=kind.selectedIndex,[w,h,edge,top,r]=[[1270,800,12,66,30],[500,990,18,18,67],[790,970,26,26,42],[1210,754,26,26,33],[745,916,49,49,0]][i]
 rect(0,0,1600,1200,0,color.value);c.save();c.translate(800,600);c.rotate(+angle.value*Math.PI/180);c.translate(-w/2,-h/2)
 c.shadowColor='#15152755';c.shadowBlur=65;c.shadowOffsetY=42;rect(0,0,w,h,r,i===4?'white':'#17171b');c.shadowColor='transparent'
 if(!i){for(let k=0;k<3;k++)rect(29+k*30,25,17,17,9,['#fc755f','#f7d66d','#93cc8e'][k]);rect(338,16,590,33,16,'#39393f')}
 if(i===3)rect(-111,h-3,w+222,43,20,'#c4c5cf')
 c.translate(edge,top);const W=w-edge*2,H=h-top-edge
 rect(0,0,W,H,Math.max(0,r-edge),'#faf9f4');c.clip()
 if(photo){let s=(fit.selectedIndex?Math.max:Math.min)(W/photo.width,H/photo.height);c.drawImage(photo,(W-photo.width*s)/2,(H-photo.height*s)/2,photo.width*s,photo.height*s)}
 else{rect(0,0,W,H,0,'#e0fa71');c.fillStyle='#16191b';c.font='bold '+W*.1+'px Arial';c.fillText('Form Unit.',W*.07,H*.25);for(let k=0;k<10;k++){c.save();c.translate(W*.54,H*.65);c.rotate(k*Math.PI/10);rect(-W*.012,-Math.min(W,H)*.29,W*.024,Math.min(W,H)*.58,3,'#16191b');c.restore()}}
 c.restore()
 }
 for(let el of [kind,fit,color,angle])el.oninput=draw
 input.onchange=async()=>{let file=input.files[0],ticket=++request;if(!file)return
 try{if(file.size>12*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error()
 const image=await createImageBitmap(file);if(ticket!==request||!canvas.isConnected){image.close();return}photo?.close();photo=image;status.textContent=image.width+' × '+image.height+' · Local preview';draw()}catch{status.textContent='Choose a valid PNG, JPEG or WebP up to 12 MB.'}}
 $('#mockReset').onclick=()=>{request++;photo?.close();photo=null;input.value='';color.value='#cfc6ee';kind.selectedIndex=fit.selectedIndex=0;angle.value=-4;status.textContent='Sample artwork restored.';draw()}
 $('#mockSave').onclick=()=>canvas.toBlob(b=>b?download('oddkit-'+kind.value+'.png',b,'image/png'):status.textContent='Export failed. Please retry.')
 cleanupStudio=()=>{request++;photo?.close()};draw()
}
