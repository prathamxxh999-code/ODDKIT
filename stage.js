function mockupPage(){
 if(!window.THREE)return ensureAsset('three.js',mockupPage,'mockups')
 const T=window.THREE,models=['iPhone Pro style','Tablet','Laptop','Desktop display','Gallery frame','Box packaging','Business card','Record sleeve','Android Ultra style']
 main.innerHTML=`<div class="sectionhead"><h1>Mockups</h1><span>15 scenes · 5 devices</span></div>
 <div class="studioBar"><div class="deviceRail" aria-label="Devices">${[3,2,0,8,1].map((n,i)=>`<button data-device="${n}">${['Desktop','Laptop','iPhone','Android','Tablet'][i]}</button>`).join('')}</div><div class="shotUpload"><button class="outline" id="addShot">↑ Upload artwork</button><span id="artLabel">PNG, JPG or WebP</span></div></div><div class="workshop shotDesk"><section><canvas width="1600" height="1200" aria-label="Mockup preview. Drag to rotate or use the angle control." id="product"></canvas><div id="sceneStrip"><div class="line"><b id="sceneInfo" aria-live="polite"></b><button class="outline push" id="lastScene" aria-label="Previous scene">←</button><button class="outline" id="nextScene" aria-label="Next scene">→</button></div><div id="presets"></div></div>
 <p class="studioHint">Drag to rotate. Uploaded artwork stays on this device.</p><div class="line"><button id="runFilm" class="outline">Pause</button><button class="solid" id="saveFrame">Save PNG</button><button id="clip" class="outline">Record 6s</button></div><p id="filmInfo" role="status"></p></section>
 <div class="stack"><label>Object<select id="model">${opts(models,3)}</select></label><label id="photoSelect">Presentation<select id="studioMode"><option value="photo">Studio photo</option><option value="3d">Interactive 3D</option></select></label><div class="line"><button id="frontView" class="outline">Front</button><button id="backView" class="outline">Back</button><button id="sideView" class="outline">Angle</button></div><label id="caseLabel">Finish<select id="caseTone">${opts(["Natural titanium","Graphite","Blue steel","Sand"],0)}</select></label><label>Scene<select id="room">${opts(['Sunlit plaster','Graphite studio','Alpine lake'],0)}</select></label><label hidden>Artwork<input type="file" id="artwork" accept="image/jpeg,image/png,image/webp"></label><button class="outline" id="resetArt">Use sample artwork</button><label>Image fit<select id="fit">${opts(['Fit entire image','Fill screen','Match edges (stretch)'],0)}</select></label>
 <div id="cropTools" hidden><label>Artwork zoom<input id="magnify" type="range" min="100" value="100" max="300"></label><label>Horizontal position<input id="panX" type="range" value="50"></label><label>Vertical position<input id="panY" type="range" value="50"></label><button class="outline" id="uncrop">Reset framing</button></div><label id="effectLabel">Transition<select id="sceneEffect">${opts(["Focus","Wipe","Rise","None"],0)}</select></label><label>Camera<select id="camera">${opts(['Orbit','Push in','Float','Turntable'],0)}</select></label><label>Angle<input id="yaw" type="range" min="-180" max="180" value="-16"></label><label>Scale<input id="zoom" type="range" min="65" max="135" value="100"></label></div></div>`
 const c=$('#product'),ctx=c.getContext('2d'),msg=$('#filmInfo'),model=$('#model'),room=$('#room'),camera=$('#camera'),fit=$('#fit'),yaw=$('#yaw'),zoom=$('#zoom'),file=$('#artwork'),play=$('#runFilm'),clip=$('#clip')
 const screen=document.createElement('canvas'),s=screen.getContext('2d'),scene=new T.Scene(),cam=new T.PerspectiveCamera(34,4/3,.1,60),group=new T.Group()
 let renderer,art,loop,rec,timer,dead=false,start=performance.now(),time=0,running=!matchMedia('(prefers-reduced-motion:reduce)').matches,transition=0,drag,tilt=-.08,frame=0
 let proof=null,photo=false,selectedPlate,photoTimer
 const modeSelect=$('#studioMode')
 const picker=shotPicker(c,model,build)
 function usePhoto(){
 const id=+model.value
 photo=!!studioShots[id]&&modeSelect.value==='photo'
 picker.paint(photo)
 const shot=picker.current(),name=shot?.[0]
 $('#effectLabel').hidden=!photo
 $('#photoSelect').hidden=!studioShots[id]
 document.querySelectorAll('[data-device]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.device===id))
 for(const ctl of [room,camera,yaw,zoom])ctl.parentElement.hidden=photo
 $('#frontView').parentElement.hidden=photo
 $('#caseLabel').hidden=photo||![0,1,8].includes(id)
 c.style.cursor=photo?'default':'grab'
 c.style.touchAction=photo?'auto':'none'
 $('.workshop .studioHint').textContent=photo?'Studio image · Switch to Interactive 3D to rotate. Uploads stay on this device.':'Drag to rotate. Uploaded artwork stays on this device.'
 proof=null;clearTimeout(photoTimer);$('#saveFrame').disabled=photo;c.setAttribute('aria-busy',photo)
 if(!photo)return
 const plate=selectedPlate?.alt===name?selectedPlate:new Image()
 selectedPlate=plate;plate.alt=name
 const refresh=()=>{if(!dead&&selectedPlate===plate&&photo){const texture=photoTexture(shot,screen,art,+fit.value,+$('#magnify').value/100,+$('#panX').value/100,+$('#panY').value/100)
 proof=printScreen(plate,texture,name);draw();picker.reveal(name);c.setAttribute('aria-busy','false');c.dataset.scene=name;$('#saveFrame').disabled=false}}
 if(plate.naturalWidth)photoTimer=setTimeout(refresh,35)
 else{plate.onerror=()=>{if(!dead&&photo&&selectedPlate===plate){modeSelect.value='3d';msg.textContent='Photo unavailable. Showing 3D instead.';build();sync()}};plate.onload=refresh;plate.src=name+'.jpg'}
 }
 modeSelect.onchange=()=>{build();sync()}
 const backgrounds=[0,1,2].map(i=>{const img=new Image();img.onload=()=>draw();img.src='stage-'+i+'.jpg';return img})
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});renderer.setSize(1600,1200,false)}catch{msg.textContent='WebGL unavailable. Showing a flat artwork proof.';camera.disabled=yaw.disabled=true;running=false}
 cam.position.z=8
 if(renderer)scene.environment=studioLight(T);scene.add(group,new T.HemisphereLight(0xffffff,0xc2ccdf,1.5))
 for(const [x,y,z,p] of [[-4,6,4,2.1],[3,2,-2,3],[3,-1,3,.6]]){const a=new T.DirectionalLight(0xfffaf3,p);a.position.set(x,y,z);scene.add(a)}
 function clear(){for(const obj of [...group.children]){obj.geometry.dispose();obj.material.map?.dispose();obj.material.dispose();group.remove(obj)}}
 function build(){
 clear()
 const kind=+model.value,i=kind===8?0:kind;let [w,h,d,r]=[[1.72,3.55,.185,kind===8?.104:.265],[2.65,3.46,.116,.135],[4.2,2.7,.09,.11],[4.5,2.62,.16,.08],[2.48,3.34,.18,.018],[2.18,3.1,1.35,.025],[3.72,2.14,.032,.022],[3,3,.09,.01]][i],lip=[.05,.123,.088,.07,.15,.004,0,0][i],y=i===3?.34:i===2?.25:0
 const box=(a,b,c,r,x,y,z,color,metal=.1)=>{
 let g
 if(r>c/2&&T.ExtrudeGeometry){
 const path=new T.Shape(),A=a/2,B=b/2
 path.moveTo(-A+r,-B);path.lineTo(A-r,-B);path.absarc(A-r,-B+r,r,-Math.PI/2,0);path.lineTo(A,B-r);path.absarc(A-r,B-r,r,0,Math.PI/2);path.lineTo(-A+r,B);path.absarc(-A+r,B-r,r,Math.PI/2,Math.PI);path.lineTo(-A,-B+r);path.absarc(-A+r,-B+r,r,Math.PI,Math.PI*1.5)
 g=new T.ExtrudeGeometry(path,{depth:c,bevelEnabled:false});g.translate(0,0,-c/2)
 }else g=new T.RoundedBoxGeometry(a,b,c,4,r)
 let m=new T.Mesh(g,new T.MeshStandardMaterial({color,metalness:metal,roughness:.32}));m.position.set(x,y,z);group.add(m);return m}
 const adaptive=art&&+fit.value===0&&(i===2||i===3)&&art.width/art.height>=.5&&art.width/art.height<=3.5
 if(adaptive){
 const ar=art.width/art.height
 w=Math.min(w,(i===2?2.8:2.78)*ar+2*lip)
 h=(w-2*lip)/ar+2*lip
 y=i===3?-.97+h/2:-1.1+h/2
 }
 $('#caseLabel').hidden=i>1
 if(i<2)phoneParts(T,group,box,w,h,d,r,kind,+$('#caseTone').value)
 else box(w,h,d,r,0,y,0,i===4?0x442816:i===5?0x954123:i>5?0xd6cabd:0x888990,i<4?.52:0)
 if(i<4)box(w-.018,h-.018,.028,r-.01,0,y,d/2,0x0b0b0c)
 if(i===2){
 box(w+.06,.104,2.54,.052,0,y-h/2-.045,1.18,0xa4a5a9,.4)
 box(w*.338,.014,.78,.008,0,y-h/2+.01,1.98,0x85868b)
 for(let a=0;a<13;a++)for(let b=0;b<5;b++)box(w*.061,.035,.19,.017,(a-6)*w*.07,y-h/2+.015,.29+b*.24,0x222226)
 }
 if(i===3){box(Math.min(.69,w*.45),1,.18,.05,0,-1.24,-.2,0xa4a5ad,.4);box(Math.min(1.77,w),.08,1,.035,0,-1.74,.02,0x97999d,.4)}
 if(i===7){for(const [rad,z,col] of [[1.44,-.1,0x111115],[.46,-.06,0xf2743b],[.06,-.04,0x141416]]){const disc=new T.Mesh(new T.CylinderGeometry(rad,rad,.035,96),new T.MeshStandardMaterial({color:col}));disc.rotation.x=Math.PI/2;disc.position.set(.82,0,z);group.add(disc)}}
 const a=w-2*lip,b=h-2*lip
 screen.width=Math.max(1,Math.round(450*a));screen.height=Math.max(1,Math.round(450*b))
 s.scale(screen.width/a,screen.height/b);s.fillStyle='#111';s.fillRect(0,0,a,b)
 if(art){
 const fill=+fit.value===1,zoom=+$('#magnify').value/100
 const margin=fill||adaptive?0:Math.max(0,r-lip)*.32,top=fill?0:i===0?.175:margin,bottom=fill?0:i===0?.095:margin
 const scale=(fill?Math.max:Math.min)((a-margin*2)/art.width,(b-top-bottom)/art.height)*zoom
 const W=scale*art.width,H=scale*art.height,X=margin+(a-2*margin-W)*$('#panX').value/100,Y=top+(b-top-bottom-H)*$('#panY').value/100
 s.imageSmoothingQuality='high'
 s.drawImage(art,0,0,art.width,1,0,0,a,b/2)
 s.drawImage(art,0,art.height-1,art.width,1,0,b/2,a,b/2)
 if(X>.0001){s.drawImage(art,0,0,1,art.height,0,Y,X,H);s.drawImage(art,art.width-1,0,1,art.height,X+W,Y,Math.max(.001,a-X-W),H)}
 if(adaptive||+fit.value===2)s.drawImage(art,0,0,a,b);else s.drawImage(art,X,Y,W,H)
 }
 else{
 const grad=s.createLinearGradient(0,0,a*.22,b);['#122430','#495766','#cc8463','#fead67','#551e19'].forEach((c,i)=>grad.addColorStop([0,.32,.54,.7,1][i],c));s.fillStyle=grad;s.fillRect(0,0,a,b)
 s.fillStyle='#ffdf94';s.beginPath();s.arc(a*.65,b*.58,.14*Math.min(a,b),0,7);s.fill()
 for(let l=0;l<7;l++){s.fillStyle=['#934834','#713c30','#59302c','#3a2527','#292124','#1f1b1c','#111317'][l];s.beginPath();for(let j=0;j<=500;j++){const x=j/500;s.lineTo(a*x,b*(.65+l*.048+.066*Math.sin(x*5+l*1.6)+.015*Math.sin(x*18+l*2)+.006*Math.sin(x*74)))}s.lineTo(a,b);s.lineTo(0,b);s.fill()}
 s.fillStyle='#fff6e1';s.font='0.054px Arial';s.fillText('FIELD NOTES    /    VOL. 09',a*.08,b*.155);s.font=Math.min(a*.25,b*.23)+'px Georgia';s.fillText('Solstice',a*.07,b*.39);s.font='.065px Arial';s.fillText('35° 40′ N     139° 41′ E',a*.08,b*.932)
 }
 if(kind===8){s.beginPath();s.arc(a/2,.078,.044,0,7);s.fillStyle='#06070b';s.fill()}
 else if(i===0){s.fillStyle='#080809';s.beginPath();s.roundRect(a/2-.23,.046,.46,.115,.06);s.fill();s.fillStyle='#efefef';s.fillRect(a/2-.26,b-.045,.52,.014)}
 if(i<4&&!art){const g=s.createLinearGradient(0,0,a,b);g.addColorStop(0,'#ffffff28');g.addColorStop(.36,'#ffffff01');g.addColorStop(.37,'#ffffff0c');g.addColorStop(1,'#ffffff00');s.fillStyle=g;s.fillRect(0,0,a,b)}
 const tex=new T.CanvasTexture(screen);tex.colorSpace=T.SRGBColorSpace
 const shape=new T.Shape(),R=adaptive?.001:Math.max(.001,r-lip)
 shape.moveTo(-a/2+R,-b/2);shape.lineTo(a/2-R,-b/2);shape.quadraticCurveTo(a/2,-b/2,a/2,-b/2+R);shape.lineTo(a/2,b/2-R);shape.quadraticCurveTo(a/2,b/2,a/2-R,b/2);shape.lineTo(-a/2+R,b/2);shape.quadraticCurveTo(-a/2,b/2,-a/2,b/2-R);shape.lineTo(-a/2,-b/2+R);shape.quadraticCurveTo(-a/2,-b/2,-a/2+R,-b/2)
 const geo=new T.ShapeGeometry(shape),{uv,position}=geo.attributes
 for(let j=0;j<uv.count;j++)uv.setXY(j,position.getX(j)/a+.5,position.getY(j)/b+.5)
 const face=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex}));face.position.set(0,y,d/2+(i<4?.016:.002));group.add(face)
 usePhoto();transition=running?performance.now():0;draw()
 }
 function draw(){
 if(dead)return
 if(photo){if(proof){const k=Math.max(c.width/proof.width,c.height/proof.height);ctx.drawImage(proof,(c.width-proof.width*k)/2,(c.height-proof.height*k)/2,proof.width*k,proof.height*k)}return}
 const img=backgrounds[+room.value]
 ctx.fillStyle='#222';ctx.fillRect(0,0,1600,1200);if(img?.naturalWidth)ctx.drawImage(img,0,0,1600,1200)
 const angle=time*Math.PI/3,mode=+camera.value,f=transition?Math.max(0,1-(performance.now()-transition)/620)**3:0,scale=zoom.value/100*(mode===1?1+.085*Math.cos(angle):1)*(1-f*.16)
 ctx.save();ctx.translate(800,1050);ctx.scale(1,.14);const shade=ctx.createRadialGradient(0,0,0,0,0,470*scale);shade.addColorStop(0,'#0008');shade.addColorStop(1,'#0000');ctx.fillStyle=shade;ctx.fillRect(-700,-700,1400,1400);ctx.restore()
 group.rotation.set(tilt+(+model.value===2?.37:0),yaw.value*Math.PI/180+(mode===0?.37*Math.sin(angle):mode===3?angle:0)+f*.85,mode===2?.1*Math.sin(angle):0)
 group.position.y=mode===2?.15*Math.sin(angle):0;group.scale.setScalar(scale*(+model.value===2?.83:+model.value===3?.91:1))
 if(renderer){renderer.render(scene,cam);ctx.drawImage(renderer.domElement,0,0)}
 else{const w=screen.width*.55*scale,h=screen.height*.55*scale;ctx.drawImage(screen,800-w/2,600-h/2,w,h)}
 }
 function tick(t){if(dead||!running||photo)return;if(t-frame>=32&&!document.hidden){time+=Math.min(.12,(t-start)/1000);frame=t;draw();start=t}loop=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(loop);play.hidden=photo;clip.hidden=photo||!renderer||!window.MediaRecorder||!c.captureStream||!MediaRecorder.isTypeSupported("video/webm");play.textContent=running?'Pause':'Play';play.disabled=!renderer;start=performance.now();if(running)loop=requestAnimationFrame(tick);else{transition=0;draw()}}
 play.onclick=()=>{running=!running;sync()}
 function view(angle){running=false;tilt=0;yaw.value=angle;zoom.value=100;sync()}
 $('#frontView').onclick=()=>view(0);$('#backView').onclick=()=>view(161);$('#sideView').onclick=()=>view(-52)
 function framing(){fit.value='0';$('#magnify').value=100;$('#panX').value=$('#panY').value=50;$('#cropTools').hidden=true;build()}
 document.querySelectorAll('[data-device]').forEach(b=>b.onclick=()=>{model.value=b.dataset.device;modeSelect.value='photo';build();sync()})
 $('#caseTone').onchange=build;model.onchange=()=>{build();sync()}
 $('#uncrop').onclick=framing
 fit.onchange=()=>{if(+fit.value===1){$('#cropTools').hidden=false;build()}else{$('#cropTools').hidden=true;$('#magnify').value=100;build()}}
 for(const id of ['#magnify','#panX','#panY'])$(id).oninput=build
 room.onchange=camera.onchange=zoom.oninput=yaw.oninput=draw
 c.onpointerdown=e=>{if(photo)return;running=false;sync();drag=[e.clientX,e.clientY,+yaw.value,tilt];c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(!c.hasPointerCapture(e.pointerId)||!drag)return;yaw.value=drag[2]+(e.clientX-drag[0])*180/c.clientWidth;tilt=Math.max(-1,Math.min(1,drag[3]+(e.clientY-drag[1])*.007));draw()}
 $('#addShot').onclick=()=>file.click();file.onchange=async()=>{const f=file.files[0];if(!f)return;try{if(f.size>20e6||!/^image\/(png|jpeg|webp)$/.test(f.type))throw Error();const next=await createImageBitmap(f);if(dead||file.files[0]!==f)return next.close();art?.close();art=next;$('#artLabel').textContent=f.name;view(0);framing();msg.textContent=art.width+' × '+art.height+' px · '+(+fit.value===2?'Matched to screen edges. Choose Fit entire image for original proportions.':'Choose Fill screen to crop.')}catch{msg.textContent='Choose a PNG, JPEG or WebP under 20 MB.'}}
 $('#resetArt').onclick=()=>{art?.close();art=null;$('#artLabel').textContent='PNG, JPG or WebP';file.value='';msg.textContent='';framing()}
 $('#saveFrame').onclick=()=>{if(photo&&!proof)return toast('Preparing photo…');draw();c.toBlob(blob=>blob?download('Oddkit.png',blob,'image/png'):toast('Export failed'))}
 clip.hidden=!renderer||!window.MediaRecorder||!c.captureStream||!MediaRecorder.isTypeSupported('video/webm')
 clip.onclick=()=>{const parts=[],stream=c.captureStream(30);try{rec=new MediaRecorder(stream,{mimeType:'video/webm'});rec.ondataavailable=e=>parts.push(e.data);rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(!dead){download('Oddkit.webm',new Blob(parts),'video/webm');clip.disabled=false;msg.textContent=''}};rec.start();clip.disabled=true;running=true;sync();msg.textContent='Recording…';timer=setTimeout(()=>rec.stop(),6000)}catch{stream.getTracks().forEach(t=>t.stop());msg.textContent='Video recording unavailable.'}}
 cleanupStudio=()=>{dead=true;cancelAnimationFrame(loop);clearTimeout(timer);clearTimeout(photoTimer);if(rec?.state==='recording')rec.stop();clear();art?.close();scene.environment?.dispose();renderer?.dispose();renderer?.forceContextLoss()}
 build();sync()
}
