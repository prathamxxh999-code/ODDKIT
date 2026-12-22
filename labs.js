function workbench(root,v,locale,state,id){
 const $=q=>root.querySelector(q),all=q=>[...root.querySelectorAll(q)]
 const hue=id==='color'||id==='joy-swatches'
 const range=(n,a,b,x)=>`<input aria-label="${n}" type="range" min="${a}" max="${b}" value="${x}">`
 const knob=range('Base hue',0,359,219)
 root.innerHTML=`<style>
 .lab{display:grid;gap:15px;font:13px system-ui;--t:#cff3e3;max-width:380px;margin:auto}
 .lab .labRow{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
 .lab input[type=range]{width:100%;accent-color:var(--t);cursor:ew-resize}
 .lab button{font-size:12px;border-radius:12px;padding:7px 12px}
 .lab output{font:12px monospace;color:var(--t);letter-spacing:.04em}
 .lab .visual{position:relative;height:110px;display:grid;place-items:center}
 .lab .pigments{display:flex;align-items:stretch;gap:4px;width:100%}
 .lab .pigments button{color:white;flex:1;min-width:0;padding:0;border:none;box-shadow:inset 0 2px #fff5,inset 0 -6px #0002;transition:flex .42s,background .4s}
 .lab .pigments button[aria-pressed=true]{flex:2.4}
 .lab .pigments button[aria-pressed=true]:after{content:'✓';color:#101017;background:white;border-radius:50%;display:inline-grid;place-items:center;width:22px;height:22px}
 .lab .rings{height:156px}
 .lab .rings button{position:absolute;left:calc(50% - 29px);top:49px;width:58px;height:58px;border-radius:50%;box-shadow:inset 0 3px 6px #fff8,0 5px 12px #0007;transition:transform .48s cubic-bezier(.24,.89,.3,1.21),background .4s}
 .lab .rings button[aria-pressed=true]{outline:3px solid white;outline-offset:3px}
 .lab .word{font:italic 60px Georgia;color:#fff;letter-spacing:-.055em;white-space:nowrap;overflow:hidden;max-width:100%}
 .lab .barsDemo{display:flex;justify-content:center;gap:9px;transition:gap .25s}
 .barsDemo i{width:12%;height:80%;background:linear-gradient(110deg,#c9d9fa,#536bb8);border-radius:4px;box-shadow:inset 1px 1px #ffffff80,0 5px #3b4881}
 .lab .ceramic{width:96px;height:96px;background:linear-gradient(145deg,#fff6e3,#b69071);box-shadow:inset 0 2px 3px #fff8,0 10px 15px #0005;transition:border-radius .35s,box-shadow .35s}
 .lab .rail{height:70px;width:100%;padding:8px;border-radius:44px;background:#0e1716;box-shadow:inset 0 4px 10px black,0 1px #ffffff30}
 .lab .ball{width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 30% 20%,white,#85ffc1 20%,#13735b 76%)}
 </style><div class="lab"><div class="labRow"><strong></strong><output aria-live="polite"></output></div><div class="visual"></div><div class="adjust"></div><div class="labRow"><button class="mode"></button><button class="take">Copy value</button></div></div>`
 const visual=$('.visual'),mode=$('.mode'),take=$('.take'),out=$('output'),adjust=$('.adjust')
 let selected=0,option=0,value='',moving=false
 const canvas=document.createElement('canvas').getContext('2d')
 if(hue){
 visual.classList.add(id==='color'?'pigments':'rings')
 adjust.innerHTML=knob
 for(let i=0;i<5;i++){
 const b=document.createElement('button');visual.append(b)
 b.onclick=()=>{selected=i;render()}
 }
 }else{
 const [html,title,mn,mx,n]={
 typography:['<div class="word">Studio</div>','Type size',18,72,54],
 spacing:['<i></i>'.repeat(4),'Gap',0,32,12],
 radius:['<div class="ceramic"></div>','Corner radius',0,48,21],
 shadow:['<div class="ceramic"></div>','Light angle',0,359,48],
 motion:['<div class="rail"><div class="ball"></div></div>','Duration',150,1800,720]
 }[id]
 visual.innerHTML=html;adjust.innerHTML=range(title,mn,mx,n)
 if(id==='spacing')visual.classList.add('barsDemo')
 }
 const input=$('input')
 function render(){
 const n=+input.value
 if(hue){
 const colors=all('.visual button').map((b,i)=>{
 canvas.fillStyle=`hsl(${n+i*(option?61:19)} 76% ${id==='color'?80-i*13:65}%)`
 const color=canvas.fillStyle.toUpperCase()
 b.setAttribute('aria-label',color);b.setAttribute('aria-pressed',i===selected);b.style.background=color
 if(id!=='color')b.style.transform=i===selected?'scale(1.06)':`rotate(${90*((i-selected+5)%5)-90}deg) translateY(-54px) scale(.75)`
 return color
 })
 $('strong').textContent=id==='color'?'Tonal palette':'Color orbit'
 value=colors[selected];mode.textContent=option?'Analogous':'Spectrum';take.textContent='Copy HEX'
 }else if(id==='typography'){
 $('strong').textContent=option?'Grotesk':'Editorial';mode.textContent='Switch type'
 value=n+'px';$('.word').style.font=option?'700 '+value+' Arial':'italic '+value+' Georgia'
 }else if(id==='motion'){
 $('strong').textContent='Easing lab';mode.textContent=moving?'Play back':'Play forward'
 value=n+'ms';const ball=$('.ball');ball.style.transition=matchMedia('(prefers-reduced-motion:reduce)').matches?'none':'transform '+value+' cubic-bezier(.25,.95,.32,1.1)';ball.style.transform='translateX('+(moving?Math.max(0,$('.rail').clientWidth-70):0)+'px)'
 }else if(id==='spacing'){
 $('strong').textContent='Spacing';mode.textContent=option?'Horizontal':'Vertical';value=n+'px';visual.style.gap=value;visual.style.flexDirection=option?'column':'row'
 for(const b of all('i')){b.style.width=option?'72%':'12%';b.style.height=option?'16px':'80%'}
 }else if(id==='radius'){
 $('strong').textContent='Porcelain';mode.textContent=option?'All corners':'Opposite';value=n+'px'+(option?' 4px':'');$('.ceramic').style.borderRadius=value
 }else{
 $('strong').textContent='Light direction';mode.textContent=option?'Soft light':'Hard light';value=n+'°';const r=n*Math.PI/180;$('.ceramic').style.cssText=`border-radius:50%;box-shadow:${Math.round(Math.cos(r)*21)}px ${Math.round(Math.sin(r)*21)}px ${option?4:19}px #090501ad`
 }
 out.textContent=value
 }
 mode.onclick=()=>{option=1-option;moving=!moving;render()}
 input.oninput=render
 take.onclick=async()=>{try{await navigator.clipboard.writeText(value);take.textContent='Copied'}catch{const sel=window.getSelection();sel.selectAllChildren(out);take.textContent='Selected · copy'}}
 render()
}
