;(function(){
function reel(root,v,locale,state,id,paint,title,duration){
 const gallery=document.documentElement.dataset.gallery==='yes',reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const stage=root.parentElement
 stage.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:0'
 root.style.cssText='width:100%;max-width:'+(gallery?'none':'860px')
 root.innerHTML='<style>.reel{display:block;width:100%;aspect-ratio:1.65;touch-action:pan-y;cursor:ew-resize;outline-offset:-4px}.transport{display:flex;align-items:center;gap:6px;padding:8px;background:#15151b;color:white}.transport input{width:60px;flex:1;accent-color:#dbfc66;min-width:26px;padding:0}.transport button,.transport select{background:#28282f;color:white;font-size:13px;min-height:42px;width:auto;padding:6px 10px;border:0;border-radius:9px}.transport output{font:11px monospace}</style><canvas class="reel" tabindex="0"></canvas>'+(gallery?'':'<div class="transport"><button type="button"></button><button type="button" aria-label="Replay">↺</button><input type="range" aria-label="Timeline" min="0" max="1000"><output></output><select aria-label="Playback speed"><option value=".25">¼×</option><option value=".5">½×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></div>')
 let el=root.querySelector('canvas'),ctx=el.getContext('2d'),[play,again]=root.querySelectorAll('button'),bar=root.querySelector('input'),speed=root.querySelector('select'),out=root.querySelector('output')
 el.setAttribute('aria-label',title+'. Drag or use arrows to scrub. Space toggles playback.')
 let running=!reduce.matches,time=reduce.matches?.37:.13,last=0,frame=0,visible=true,drag=false,paused=false
 function render(){
 const c=ctx,t=time,a=t*2*Math.PI,{sin,cos,PI}=Math,cycle=(1-cos(a))*.5
 const fill=(x,y,w,h,color,r=0)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()}
 const type=(s,x,y,size,color,font='bold Arial',align='center')=>{c.fillStyle=color;c.font=font.replace(' ', ' '+size+'px ');c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
 const at=(x,y,rot,f)=>{c.save();c.translate(x,y);c.rotate(rot);f();c.restore()}
 const line=(x,y,u,w,width,color)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,w);c.stroke()}
 const grad=(x,y,u,w,colors)=>{let g=c.createLinearGradient(x,y,u,w);colors.forEach((z,i)=>g.addColorStop(i/(colors.length-1),z));return g}
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 c.save();c.scale(el.width/660,el.height/400)
 paint({c,v,t,a,sin,cos,PI,cycle,fill,dot,type,at,line,grad,ease})
 c.restore()
 if(bar){bar.value=t*1000;out.textContent=(t*duration).toFixed(1)+'s';play.textContent=running?'Pause':'Play'}
 }
 function tick(now){if(!last)last=now
 if(now-last>=(gallery?40:15)){time=(time+Math.min(100,now-last)*(speed?.value||1)/1000/duration)%1;last=now;render()}
 frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);last=0;render();if(visible&&running&&!paused&&!document.hidden)frame=requestAnimationFrame(tick)}
 const seek=n=>{time=Math.max(0,Math.min(1,n));running=false;sync()}
 const toggle=()=>{running=!running;sync()}
 if(play){play.onclick=toggle;again.onclick=()=>{time=0;running=true;sync()};bar.oninput=()=>seek(bar.value/1000)}
 el.onkeydown=e=>{if(['Enter',' ','ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();if(e.key.length<6&&e.key!=='Home'&&e.key!=='End')toggle();else seek(e.key==='Home'?0:e.key==='End'?1:time+(e.key==='ArrowLeft'?-.025:.025))}}
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);drag=e.clientX}
 el.onpointermove=e=>{if(drag!==false&&Math.abs(e.clientX-drag)>3){let r=el.getBoundingClientRect();seek((e.clientX-r.left)/r.width)}}
 el.onpointerup=e=>{if(drag!==false&&Math.abs(e.clientX-drag)<=3)toggle();drag=false};el.onpointercancel=()=>drag=false
 const ro=new ResizeObserver(()=>{el.width=gallery?660:Math.min(1600,Math.max(660,Math.round(el.clientWidth*devicePixelRatio)));el.height=Math.round(el.width/1.65);render()})
 ro.observe(el)
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});io.observe(el)
 function msg(e){if(gallery&&e.source===parent&&typeof e.data?.oddkitPaused==='boolean'){paused=e.data.oddkitPaused;sync()}}
 function calm(){running=!reduce.matches;sync()}
 window.addEventListener('message',msg);document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',calm);sync()
 return ()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();window.removeEventListener('message',msg);document.removeEventListener('visibilitychange',sync);reduce.removeEventListener('change',calm)}
}
function add(key,name,genre,variants,duration,desc,paint){
 let id='reel-'+key
 function fn(...args){return reel(...args,paint,name,duration)}
 fn.toString=()=> 'function(root,v,locale,state,id){return ('+reel+')(root,v,locale,state,id,'+paint+','+JSON.stringify(name)+','+duration+')}'
 items.push({name,id,genre,type:'Motion',variants,duration,desc,states:['default'],fn,key:genre+' animation cinematic scrub timeline '+variants.join(' '),interactive:true,license:'MIT',author:'Oddkit',notes:'Drag across the preview or use the arrow keys to scrub. Press Space to pause. The '+duration+' second loop starts still with reduced motion.'})
}
add('record','Sleeve notes','Product',['Sunset','Op art','Mono'],5,'Slide a grooved vinyl record out of a printed sleeve and rotate it under a moving highlight.',({c,a,v,cycle,fill,dot,at,type,PI,grad,sin})=>{
 fill(0,0,660,400,['#e9e1d4','#adbad6','#d8dacd'][v])
 const coral=['#fc502c','#6564e9','#e1ec49'][v]
 at(330,200,-.13,()=>{
 c.shadowBlur=22;c.shadowColor='#23150b60';c.shadowOffsetY=14
 at(48+62*cycle,0,a,()=>{dot(0,0,128,'#161616');c.shadowColor='transparent';for(let j=126;j>45;j-=3){dot(0,0,j,j%2?'#161515':'#252526')}
 let g=c.createConicGradient(0,0,0);['#fff0','#fff5','#fff0','#fff0','#fff3','#fff0'].forEach((z,i)=>g.addColorStop(i/5,z));dot(0,0,128,g);dot(0,0,41,coral);type('SIDE A',0,-23,9,'#171717');dot(0,0,5,'#ddd')})
 at(-35-67*cycle,0,0,()=>{fill(-134,-134,268,268,coral);c.shadowColor='transparent';c.clip();for(let i=0;i<12;i++)at(0,22,v===1?i*.18:0,()=>{if(v===0)dot(0,85,129-10*i,i%2?coral:'#20191a');else fill(-110+i*19,-48,11,175,i%2&&v===2?'white':'#18171c')});type(['Stereo','Phases','Tempo'][v],-116,-80,66,'#151515','bold Arial','left');type('33 ⅓    •    VOL. 06',110,-113,10,'#191919','bold Arial','right')})
 })
})
add('helix','Liquid alloy','Spatial',['Knot','Braid','Satellite'],7,'Orbit a sculpted metallic ribbon with depth sorting and moving specular reflections.',({c,a,v,sin,cos,PI,fill,dot,grad})=>{
 fill(0,0,660,400,['#101018','#100f0b','#121817'][v])
 let pts=[]
 for(let i=0;i<380;i++){let u=i*PI/190,r=105+43*cos((v+3)*u+a),x=r*sin(2*u),y=r*cos(2*u),z=65*sin((v+3)*u+a),b=.6*sin(a),h=x*cos(b)+z*sin(b);pts.push([330+h,200+y*.92,z*cos(b)-x*sin(b)])}
 pts.sort((a,b)=>a[2]-b[2]);for(let [x,y,z] of pts){let r=24+z*.06,g=c.createRadialGradient(x-r*.42,y-r*.58,0,x,y,r);['white',['#aca2ff','#ffa94a','#87feda'][v],'#303245','#0b0e1e','#909cb8'].forEach((s,i)=>g.addColorStop([0,.22,.6,.85,1][i],s));dot(x,y,r,g)}
})
add('press','Letterpress','Typography',['Stagger','Roll','Slats'],4,'Cascade tightly set display letters through a clipping mask, then invert the printed word.',({c,a,v,t,fill,type,at,ease,sin,PI})=>{
 let bg=['#d7ff36','#f99dca','#f05330'][v],ink='#16171a';fill(0,0,660,400,bg)
 let word=['SHIFT','ROUND','FRAME'][v]
 for(let i=0;i<5;i++)at(104+i*113,200,0,()=>{fill(-57,-125,114,250,bg);c.clip();let k=ease((t-.05-i*.055)*4)-ease((t-.55-i*.055)*4)
 c.scale(.72,1.26);for(let j=0;j<2;j++)at(0,(j-k)*198,v===1?sin(k*PI)*.6:0,()=>{if(j)fill(-80,-100,160,200,ink);if(v===2)c.transform(1,0,.28*sin(k*PI),1,0,0);type(word[i],0,9,203,j?bg:ink,'900 Arial')})})
 type('TYPE STUDY     /     0'+(v+1),52,42,13,ink,'bold monospace','left');type('↗',600,355,35,ink)
})
add('dial','Precision dial','Interactions',['Exposure','Timer','Volume'],6,'Sweep a knurled control through calibrated detents. Scrub to set its value.',({a,v,fill,dot,line,grad,type,at,cycle,PI,sin,cos})=>{
 fill(0,0,660,400,'#e6e5df');let q=cycle*4.6-2.3
 at(330,192,0,()=>{for(let j=-25;j<=25;j++)at(0,0,j*.092,()=>line(0,-123,0,j%5?-131:-141,j%5?1.6:3,j*.092<=q?'#fa5112':'#939593'))
 dot(0,10,112,'#0002');dot(0,4,111,'#777');dot(0,0,110,grad(-60,-100,60,100,['#fff','#b1b2af','#ededeb']))
 for(let i=0;i<120;i++)at(0,0,i*PI/60+q,()=>line(0,-109,0,-100,1,'#0004'))
 dot(0,0,99,grad(0,-99,0,99,['#fff','#d6d6d0']));at(0,0,q,()=>fill(-4,-95,8,23,'#ff4b16',4));type([((cycle-.5)*6).toFixed(1),Math.round(60*cycle)+'s',Math.round(cycle*100)+'%'][v],0,0,47,'#222');type(['EV','TIME','VOL'][v],0,38,11,'#626260')})
})
add('ticket','Boarding pass','Product',['Tokyo','Paris','Seoul'],5,'Unfold a perforated travel ticket with a moving flight marker and a stamped arrival.',({c,v,t,cycle,fill,line,dot,at,type,ease,PI})=>{
 let bg=['#3456b7','#166754','#953d23'][v];fill(0,0,660,400,bg)
 at(330,200,-.08+.1*cycle,()=>{c.shadowColor='#0004';c.shadowBlur=20;c.shadowOffsetY=17;fill(-236,-104,472,208,'#fffaf0',16);c.shadowColor='transparent'
 for(let j=-92;j<100;j+=9)line(110,j,110,j+4,1,'#555');for(let y of [-104,104])dot(110,y,12,bg)
 let ink='#172232';type('AIR   /   038',-207,-71,15,bg,'bold monospace','left');type('BOM',-151,0,48,ink);type(['HND','CDG','ICN'][v],28,0,48,ink);line(-93,0,-35,0,1,ink);type('✈',-92+55*cycle,-2,24,bg);type('GATE  12     08:35     SEAT  18A',-207,68,14,ink,'bold monospace','left')
 at(174,0,0,()=>{c.scale(.4+.6*ease(cycle*3),1);for(let i=0;i<41;i++)fill(-36,-77+i*3.7,72,i%3?1:3,ink)})
 if(cycle>.65){c.globalAlpha=ease((cycle-.65)*8);at(37,54,-.24,()=>{c.strokeStyle='#d74727';c.lineWidth=3;c.strokeRect(-52,-18,104,36);type('BOARDED',0,0,20,'#d74727')})}})
})
add('horizon','Horizon cut','Transitions',['Dunes','Glacier','Coast'],6,'Reveal a second landscape through staggered vertical blinds with a matching title change.',({c,v,cycle,fill,dot,grad,sin,type,ease,at})=>{
 function world(j){fill(0,0,660,400,grad(0,0,0,400,j?['#243b77','#f39381','#ffd9a0']:['#99c6cf','#fbdfbc','#f1926b']));dot(j?465:203,137,57,'#fff4d2')
 for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,400);for(let x=0;x<=660;x+=2)c.lineTo(x,174+42*i+40*sin(x*.011+i+j*4)+12*sin(x*(.022+v*.006)+i*5));c.lineTo(660,400);c.fillStyle=(j?['#9984ad','#625589','#433e6e','#24294c','#141932']:['#e28555','#ca623c','#933426','#69221d','#38181c'])[i];c.fill()}
 type([['Atacama','Sahara'],['Alaska','Svalbard'],['Amalfi','Capri']][v][j],330,217,94,'#fff8eb','italic Georgia')}
 world(0);c.beginPath();for(let i=0;i<10;i++){let q=ease((cycle-i*.045)*1.75);c.rect(i*66,v===1?400*(1-q):v===2?200*(1-q):0,66.5,400*q)}c.clip();world(1)
})

add('thermal','Paper trail','Product',['Café','Bookshop','Florist'],5,'Print an itemized receipt from a countertop terminal and tear it away with a spring release.',({c,a,cycle,t,v,fill,at,type,line,ease,grad})=>{
 fill(0,0,660,400,['#afc8b8','#d7c0df','#f4b59a'][v]);fill(145,28,370,94,grad(0,28,0,122,['#2a2c2c','#494b49','#181919']),24);fill(178,62,304,19,'#0b0c0d',8)
 c.beginPath();c.rect(0,72,660,328);c.clip()
 let h=Math.floor(ease(t*1.65)*46)*6,drop=ease((t-.75)*4)
 at(330+drop*67,72+h+drop*324,.35*drop,()=>{c.shadowBlur=22;c.shadowColor='#0003';fill(-130,-300,260,296,'#fffdf3');c.shadowColor='transparent';for(let i=0;i<26;i++)fill(-130+i*10,-6,6,6,'#fffdf3')
 const text=(s,x,y,z=14)=>type(s,x,y,z,'#252525','bold monospace')
 text(['DAILY GRIND','MARGIN BOOKS','STEM STUDIO'][v],0,-232,23)
 for(let j=0;j<3;j++){text([['Latte','Bun','Espresso'],['Journal','Atlas','Poster'],['Tulip','Rose','Iris']][v][j],-65,-183+j*28);text(['4.00','6.00','3.00'][j],80,-183+j*28)}
 line(-108,-107,108,-107,1,'#333');text('TOTAL',-68,-86);text('$13.00',77,-86);for(let i=0;i<45;i++)fill(-88+i*4,-60,i%3?2:3,32,'#191919')})
})
add('sonic','Sound field','Backgrounds',['Envelope','Echo','Pulse'],5,'Build a glowing waveform from a frequency envelope and layered sine harmonics.',({a,v,fill,cos,sin,line,grad,type})=>{
 fill(0,0,660,400,'#0c1117');for(let i=0;i<115;i++){let x=i*5+45,k=(i-57)/57,z=(1-k*k)*(.25+.75*Math.abs(sin(4*k+a)))*(1+.3*sin(13*k-a*3)),h=5+90*z
 let y=200+v*24*sin(k*5-a);line(x,y-h,x,y+h,3,grad(x,y-h,x,y+h,['#f6fff8',['#6ae8bf','#ff9b6c','#d8a1fc'][v],'#4067cb']))}
 type('WAVE   /   0'+(v+1),44,42,13,'#e3eef6','bold monospace','left');type('48 kHz',607,355,12,'#c2d9ff','normal monospace','right')
})
add('shutter','Iris wipe','Transitions',['Diagonal','Radial','Cross'],4,'Open a graphic shutter from the center, revealing a second typographic identity beneath.',({c,a,v,cycle,fill,type,at,dot,PI})=>{
 fill(0,0,660,400,'#fb6433');type('Open',330,200,151,'#221c1b','italic Georgia')
 c.beginPath();c.rect(0,0,660,400)
 if(v===1){c.moveTo(330+410*cycle,200);c.arc(330,200,410*cycle,0,PI*2)}
 else {c.translate(330,200);c.rotate(.5+cycle);c.rect(-410,-410*cycle,820,820*cycle);c.rotate(-.5-cycle);c.translate(-330,-200)}
 c.clip('evenodd');fill(0,0,660,400,v===2?'#221c1b':'#222f97');type('Close',330,200,152,'#fffaf3')
 if(v===2)at(330,200,0,()=>{fill(-330,-5,660,10,'#ffca47');fill(-5,-200,10,400,'#ffca47')})
})
add('weave','Orbital loom','Spatial',['Silk','Mesh','Halo'],8,'Rotate a stack of elliptical hoops in perspective, shifting the axis and the spacing of each layer.',({c,v,a,sin,cos,PI,fill,grad,at})=>{
 fill(0,0,660,400,['#182b27','#261e35','#171a25'][v]);at(330,200,-.55,()=>{for(let i=0;i<46;i++){let u=i/45,k=u*PI*2+a;c.beginPath();c.ellipse((u-.5)*(v===2?65:320),28*sin(k),46+24*sin(k),100+23*cos(k),v===1?k:k*.25+a*.75,0,PI*2);c.strokeStyle=grad(-160,-130,160,130,['#6bbfda','#fffbd7',['#c1fc62','#fb889b','#b889ff'][v]]);c.lineWidth=1.65;c.stroke()}})
})
add('gate','Split flap','Typography',['City','Time','Date'],4,'Flip individual mechanical panels with staggered hinges and a shadow passing across the fold.',({c,t,v,fill,type,at,ease,PI,cos})=>{
 fill(0,0,660,400,'#191917');let words=[['ROMA','LIMA'],['0830','1425'],['JUNE','JULY']][v]
 for(let i=0;i<4;i++)at(120+i*140,200,0,()=>{let k=ease((t-i*.048-.08)*5)-ease((t-i*.048-.58)*5);function half(s,top){c.save();c.beginPath();c.rect(-68,top?-100:0,136,100);c.clip();fill(-65,-96,130,192,top?'#393a36':'#32332e',11);type(words[s][i],0,9,153,v===1?'#facd59':'#f9f6df');c.restore()}
 half(1,true);half(0,false);c.save();c.scale(1,Math.abs(cos(PI*k))+.001);half(k<.5?0:1,k<.5);c.restore();fill(-66,-2,132,4,'#121312');for(let x of [-64,57])fill(x,-9,7,18,'#111',2)})
})
add('island','Live capsule','Interactions',['Call','Recording','Playback'],5,'Expand a compact status pill into a live activity panel with synchronized level meters.',({v,t,cycle,a,sin,ease,at,fill,dot,type,grad})=>{
 fill(0,0,660,400,grad(0,0,540,400,['#b79de3','#f8bda1','#ffdec7']));let k=ease(cycle*1.6),w=156+277*k,h=65+77*k
 at(330,200,0,()=>{fill(-w/2,-h/2,w,h,'#101014',34+8*k);let x=-w/2+36+13*k;dot(x,0,20+10*k,['#88df89','#ff5355','#bc9fff'][v]);type(['☎','●','▶'][v],x,0,21,'#111');if(k>.51){type(['Connected','Recording','On air'][v],x+51,-13,23,'#fff','bold Arial','left');type('00:0'+Math.floor(t*5),x+51,18,18,'#bbb','normal monospace','left')}
 for(let j=0;j<11;j++){let y=4+(7+16*k)*Math.abs(sin(j*1.8+a*3));fill(w/2-75+j*5,-y,3,y*2,['#88df89','#ff5355','#bc9fff'][v],2)}})
})
})()
