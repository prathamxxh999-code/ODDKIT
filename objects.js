// Oddkit original geometry and viewer · MIT
const objectNames=['Trefoil','Lucky star','Heart','Bolt','Wildflower','Bubble','Asterisk','Layers','Orbit','Dice','Smile','Links','Pinwheel','Prism','Spark','Ripple']
const glyphKeys=Object.keys(sceneIcons).sort()
objectNames.push(...'Camera|Envelope|Bank card|Calendar|Padlock|Magnifier|Folder|Gift|Clock|Analytics|Shopping bag|Report|Laptop|Phone|Profile|Headphones|Saturn|Sun|Cloud|Bloom|Turbine|Beads|Puzzle|Cinquefoil|Stack|Spring|Crystal|Rosette|Waveform|Twist|Meridians|Iris'.split('|'),...glyphKeys.map(key=>key[0].toUpperCase()+key.slice(1).replaceAll('-',' ')))
function objectStudio(host,index=0){
  const T=window.THREE
  if(!T){host.innerHTML='<p role="status">The 3D library could not load. Reload this page to try again.</p>';return ()=>{}}
  const colors=['#ad79fb','#ffb83f','#ff5382','#ff7625','#ff98d9','#798bff','#e0ff49','#7ef3dc','#70c8ff','#faead2','#ffca36','#99b7ff','#fb7646','#85ffbe','#a688ff','#ffadac']
  while(colors.length<objectNames.length)colors.push(colors[(colors.length*7+3)%16]);const finishes=['Lacquer','Satin','Metal','Pearl']
  const $=s=>host.querySelector(s), $$=s=>Array.from(host.querySelectorAll(s))
  host.innerHTML=`<style>
    .ob-kit{--ob-lime:#e3ff60;--ob-line:#33333d;container-type:inline-size;color:#faf9ff;text-align:start;padding-block:1rem 2rem}
    .ob-kit *{box-sizing:border-box;min-width:0}
    .ob-kit :is(h2,h3,p){color:inherit;margin:0}
    .ob-kit button{color:inherit;min-height:44px;height:auto;padding:8px 12px;border:1px solid var(--ob-line);background:#1b1b21;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:.45rem;line-height:1.3;white-space:normal}
    .ob-kit button:hover{background:#28282e;border-color:#85858b}
    .ob-kit button[aria-pressed=true]{border-color:var(--ob-lime);color:var(--ob-lime);background:#e3ff6010}
    .ob-kit button:disabled{opacity:.6;cursor:progress}
    .ob-kit :focus-visible{outline:3px solid #bba1ff;outline-offset:2px}
    .ob-kit .ob-flex{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
    .ob-kit .ob-shell{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:14px}
    .ob-kit .ob-view{position:relative;border-radius:20px;overflow:hidden;min-height:440px;isolation:isolate;border:1px solid var(--ob-line);background:#15151b}
    .ob-kit .ob-view:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at center,var(--ob-color) 0%,transparent 72%);opacity:.24}
    .ob-kit .ob-view:after{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(#ffffff33 .8px, transparent .9px) 50% 50%/19px 19px;mask-image:radial-gradient(ellipse at center,transparent 28%,#000 100%)}
    .ob-kit .ob-view[data-bg="1"]{background:#efeef3}.ob-kit .ob-view[data-bg="1"]:before,.ob-kit .ob-view[data-bg="2"]:before,.ob-kit .ob-view[data-bg="1"]:after,.ob-kit .ob-view[data-bg="2"]:after{display:none}
    .ob-kit .ob-view[data-bg="2"]{background:repeating-conic-gradient(#dcdce1 0% 25%,#fff 25% 50%) 50% /24px 24px}
    .ob-kit .ob-view canvas{display:block;width:100%;height:100%;position:absolute;inset:0;touch-action:none;cursor:grab}
    .ob-kit .ob-view canvas:active{cursor:grabbing}
    .ob-kit .ob-view canvas:focus-visible{outline-offset:-5px}
    .ob-kit .ob-top,.ob-kit .ob-bottom{position:absolute;inset-inline:14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;pointer-events:none}
    .ob-kit .ob-top{top:14px}.ob-kit .ob-bottom{bottom:14px}
    .ob-kit .ob-top button,.ob-kit .ob-bottom button{pointer-events:auto;background:#131319e8;backdrop-filter:blur(10px);font-size:.82rem;border:1px solid #ffffff24}
    .ob-kit .ob-top button[aria-pressed=true]{color:var(--ob-lime);border-color:var(--ob-lime)}
    .ob-kit .ob-hint{font-size:.8rem;color:#ebeaf2;background:#131319c9;border-radius:99px;padding:6px 12px}
    .ob-kit .ob-panel{padding:21px 18px;display:grid;gap:16px;background:#15151a;border:1px solid var(--ob-line);border-radius:20px;align-content:start}
    .ob-kit .ob-panel h2{font-size:1.55rem;line-height:1.12;letter-spacing:-.045em}
    .ob-kit .ob-note,.ob-kit small{font-size:.82rem;line-height:1.5;color:#b9b9c5}
    .ob-kit .ob-label{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;font-size:.88rem;font-weight:550}
    .ob-kit .ob-label output{font-variant-numeric:tabular-nums;color:#cbcad7}
    .ob-kit .ob-finish,.ob-kit .ob-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px}
    .ob-kit .ob-finish button{font-size:.84rem;padding:6px 8px}
    .ob-kit .ob-bead{width:18px;height:18px;flex:none;display:block;border-radius:50%;background:radial-gradient(circle at 30% 22%,white 4%,#dfc8ff 10%,var(--ob-color) 35%,#241329 92%)}
    .ob-kit .ob-finish button:nth-child(2) i{background:radial-gradient(circle at 35% 25%,#fff7,transparent 75%),var(--ob-color)}
    .ob-kit .ob-finish button:nth-child(3) i{background:linear-gradient(155deg,#f3eeff,#646b77 36%,white 44%,#2a2934 55%,#d9dfeb)}
    .ob-kit .ob-finish button:nth-child(4) i{background:linear-gradient(145deg,#ffffff,#f7acff 40%,#a7f6f6 60%,#6c69ff)}
    .ob-kit input[type=range]{display:block;width:100%;accent-color:var(--ob-lime);margin:0;height:26px;cursor:pointer}
    .ob-kit .ob-palette{display:flex;gap:2px;align-items:center;flex-wrap:wrap}
    .ob-kit .ob-palette button,.ob-kit .ob-palette label{height:44px;display:grid;place-items:center;background:none;padding:0;border:none;position:relative;flex:1 0 32px}
    .ob-kit .ob-palette i,.ob-kit .ob-palette label:before{content:"";width:25px;height:25px;border-radius:100%;background:var(--swatch);box-shadow:inset 0 0 0 1px #ffffff42;display:block}
    .ob-kit .ob-palette button[aria-pressed=true] i,.ob-kit .ob-palette label.active:before{outline:2px solid #fff;outline-offset:3px}
    .ob-kit .ob-palette label:before{background:conic-gradient(#ff477d,#ffdf87,#91f67e,#69b9ff,#af60fa,#ff477d)}
    .ob-kit .ob-palette input{opacity:0;position:absolute;inset:0;width:100%;height:100%;cursor:pointer}
    .ob-kit .ob-palette label:focus-within{outline:2px solid #bba1ff}
    .ob-kit .ob-actions button{font-size:.85rem;padding:9px;font-weight:650}
    .ob-kit .ob-actions button:first-child{background:var(--ob-lime);color:#171811}
    .ob-kit .ob-catalog{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:10px}
    .ob-kit .ob-catalog button{display:flex;flex-direction:column;gap:2px;padding:6px 4px 10px;background:#17171e;overflow-wrap:anywhere;font-size:.815rem}
    .ob-kit .ob-catalog button:hover{background:#22222c}
    .ob-kit .ob-catalog button[aria-pressed=true]{background:#25291a}
    .ob-kit .ob-catalog canvas{display:block;width:100%;max-width:128px;aspect-ratio:1.25}
    .ob-kit .ob-title{margin:24px 0 12px;justify-content:space-between}
    .ob-kit .ob-title h3{font-size:1.08rem;letter-spacing:-.025em}
    @container(max-width:910px){.ob-kit .ob-catalog{grid-template-columns:repeat(6,minmax(0,1fr))}}
    @container(max-width:720px){.ob-kit .ob-shell{grid-template-columns:1fr}.ob-kit .ob-view{min-height:0;height:clamp(335px,81cqw,460px)}.ob-kit .ob-catalog{grid-template-columns:repeat(4,minmax(0,1fr))}.ob-kit .ob-finish{grid-template-columns:repeat(4,minmax(0,1fr))}.ob-kit .ob-panel{gap:12px}}
    @container(max-width:465px){.ob-kit .ob-top,.ob-kit .ob-bottom{inset-inline:10px}.ob-kit .ob-catalog{grid-template-columns:repeat(3,minmax(0,1fr))}.ob-kit .ob-finish{grid-template-columns:1fr 1fr}.ob-kit .ob-hint{display:none}.ob-kit .ob-panel{padding:16px}.ob-kit .ob-bottom{justify-content:flex-end}}
  </style>
  <section class="ob-kit" aria-label="3D object studio">
    <div class="ob-shell">
      <div class="ob-view">
        <div class="ob-render"></div>
        <div class="ob-top"><button type="button" class="ob-spin" aria-pressed="false">Spin</button><button type="button" class="ob-bg" aria-label="Change backdrop">Backdrop</button></div>
        <div class="ob-bottom"><span class="ob-hint">Drag or use arrow keys to turn</span><button type="button" class="ob-reset">Reset view</button></div>
      </div>
      <div class="ob-panel">
        <div><h2 aria-live="polite"></h2><small>Oddkit · MIT license</small></div>
        <div><div class="ob-label">Finish</div><div role="group" aria-label="Finish" class="ob-finish">${finishes.map(f=>`<button type="button"><i class="ob-bead"></i>${f}</button>`).join('')}</div></div>
        <div><div class="ob-label">Color <output class="ob-hex"></output></div>
          <div class="ob-palette" role="group" aria-label="Colors">${[0,2,1,6,7,8].map(i=>`<button type="button" style="--swatch:${colors[i]}" data-color="${colors[i]}" aria-label="Set ${colors[i]}"><i></i></button>`).join('')}<label><input type="color" aria-label="Custom color"></label></div>
        </div>
        <label><span class="ob-label">Zoom <output class="ob-level"></output></span><input type="range" aria-label="Zoom" min="50" max="170" value="100"></label>
        <label class="ob-label">Motion <select class="ob-mode" aria-label="Motion style"><option>Spin</option><option>Rock</option><option>Tumble</option><option>Wobble</option></select></label><div class="ob-actions"><button type="button" class="ob-png">Save PNG</button><button type="button" class="ob-glb">Save GLB</button></div>
        <p class="ob-note" role="status"></p>
      </div>
    </div>
    <div class="ob-flex ob-title"><h3>3D library · ${objectNames.length}</h3><div class="ob-flex"><button class="ob-shuffle" type="button">Shuffle</button><button class="ob-bulk" type="button">Download PNG set</button></div></div>
    <div class="ob-flex" style="margin-bottom:14px"><input type="search" aria-label="Search 3D library" placeholder="Search 3D icons…" style="max-width:100%;width:220px">${["All","Originals","Product","Abstract","Tubular"].map((s,j)=>'<button data-kind="'+j+'" aria-pressed="'+(!j)+'">'+s+'</button>').join("")}</div><p class="ob-empty" hidden>No matching icons. Try a different search.</p><div class="ob-catalog">${objectNames.map((name,i)=>`<button type="button" data-item="${i}"><canvas width="160" height="128" aria-hidden="true"></canvas>${name}</button>`).join('')}</div>
  <a href="#candy" class="btn outline" style="margin-top:18px">Candy 3D · 9 PNG icons ↗</a></section>`
  let n=Math.max(0,Math.min(objectNames.length-1,Math.floor(+index)||0)), finish=0, color=colors[n]
  let rx=.24,ry=-.42,rz=-.1,zoom=1,active=true,spin=false,visible=true,drag=null,frame=0,time=0,backdrop=0
  const view=$('.ob-view'), note=$('.ob-note'), grid=$$('.ob-catalog button')
  const stage=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,40)
  camera.position.z=8
  // All shapes are built from native geometry. No external textures or meshes.
  function build(i){
    const group=new T.Group()
    group.name=objectNames[i]
    const main=new T.MeshPhysicalMaterial(), white=new T.MeshStandardMaterial({color:0xfffcf2,roughness:.25}),ink=new T.MeshStandardMaterial({color:0x2c1932,roughness:.25})
    group.userData=i>=48?{creator:'Lucide contributors, 3D adaptation by Oddkit',license:'ISC and MIT',source:'https://lucide.dev/license'}:{creator:'Oddkit',license:'MIT'}
    function put(geo,x=0,y=0,z=0,material=main){
      const m=new T.Mesh(geo,material)
      m.position.set(x,y,z);group.add(m);return m
    }
    function box(w,h,d,r){return new T.RoundedBoxGeometry(w,h,d,4,r)}
    function ball(r,x,y,z,mat){return put(new T.SphereGeometry(r,32,20),x,y,z,mat)}
    function solid(shape,depth=.4,bevel=.12){
      const geo=new T.ExtrudeGeometry(shape,{depth,curveSegments:16,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:7})
      geo.center();return put(geo)
    }
    function polygon(coords,d,b){
      const shape=new T.Shape(coords.map(([x,y])=>new T.Vector2(x,y)))
      shape.closePath();return solid(shape,d,b)
    }
    if(i===0)put(new T.TorusKnotGeometry(1,.335,196,28,2,3))
    if(i===1||i===14){
      const count=i===1?5:4,shape=new T.Shape()
      const pt=(a,r)=>[Math.sin(a)*r,Math.cos(a)*r]
      const a=Math.PI/count,r=i===1?.54:.32
      shape.moveTo(...pt(-a,r))
      for(let j=0;j<count;j++){
        const t=2*j*a
        shape.quadraticCurveTo(...pt(t-a*.26,i===1?.8:.48),...pt(t-.085,.96))
        shape.quadraticCurveTo(...pt(t,1.14),...pt(t+.085,.96))
        shape.quadraticCurveTo(...pt(t+a*.26,i===1?.8:.48),...pt(t+a,r))
      }
      solid(shape,.22,.14)
    }
    if(i===2){
      const h=new T.Shape()
      h.moveTo(0,.48);h.bezierCurveTo(-.68,1.22,-1.59,.19,-.01,-.89)
      h.bezierCurveTo(1.56,.18,.69,1.23,0,.48);solid(h,.22,.18)
    }
    if(i===3)polygon([[.02,1.25],[-.78,-.06],[-.15,-.06],[-.47,-1.13],[.79,.29],[.14,.29],[.58,1.25]],.34,.08)
    if(i===4){
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4
        const p=ball(.54,.78*Math.sin(a),.78*Math.cos(a),0)
        p.scale.set(.72,1,.65);p.rotation.z=-a
      }
      ball(.51,0,0,.19,white).scale.z=.74
    }
    if(i===5){
      put(box(2.38,1.75,.81,.39))
      const p=polygon([[-.4,0],[.4,0],[-.4,-.59]],.28,.11)
      p.position.set(-.34,-.99,0)
      for(const x of [-.52,0,.52])ball(.158,x,0,.44,white).scale.z=.55
    }
    if(i===6){
      for(let j=0;j<3;j++)put(box(.52,2.48,.6,.12)).rotation.z=j*Math.PI/3
    }
    if(i===7){
      for(let j=-1;j<=1;j++){
        const p=put(box(1.86,1.86,.26,.123),0,j*.49,0,j===0?white:main)
        p.rotation.order='YXZ';p.rotation.set(-Math.PI/2,.34+.18*j,0)
      }
    }
    if(i===8){
      ball(.53,0,0,0)
      for(let j=0;j<3;j++){
        const a=j*Math.PI/3
        const ring=put(new T.TorusGeometry(1.22,.058,12,96))
        ring.rotation.order='ZXY';ring.rotation.set(1.07,0,a)
        ball(.17,1.22*Math.cos(a),1.22*Math.sin(a),0,white)
      }
    }
    if(i===9){
      put(box(2,2,2,.32))
      const faces=[[[0,0]], [[-1,1],[1,-1]], [[-1,1],[0,0],[1,-1]], [[-1,1],[1,1],[-1,-1],[1,-1]], [[-1,1],[1,1],[-1,-1],[1,-1],[0,0]], [[-1,1],[1,1],[-1,0],[1,0],[-1,-1],[1,-1]]]
      faces.forEach((points,j)=>points.forEach(([u,v])=>{
        const point=new T.Vector3(u*.46,v*.46,1)
        const rotation=new T.Euler(...[[0,0,0],[0,1.571,0],[-1.571,0,0],[1.571,0,0],[0,-1.571,0],[0,Math.PI,0]][j])
        point.applyEuler(rotation)
        const pip=ball(.145,...point.toArray(),ink)
        pip.rotation.copy(rotation);pip.scale.z=.18
      }))
    }
    if(i===10){
      ball(1,0,0,0).scale.z=.53
      for(const x of [-.3,.3])ball(.097,x,.2,.49,ink).scale.set(1,2,.8)
      const curve=new T.CatmullRomCurve3([[-.5,-.18,.45],[-.32,-.41,.45],[0,-.5,.45],[.32,-.41,.45],[.5,-.18,.45]].map(v=>new T.Vector3(...v)))
      put(new T.TubeGeometry(curve,36,.066,16),0,0,0,ink)
      for(const x of [-.5,.5])ball(.066,x,-.18,.45,ink)
    }
    if(i===11){
      for(let k of [-1,1]){
        const ring=put(new T.TorusGeometry(.72,.218,28,90),k*.45,k*.22,0,k===1?main:white)
        ring.rotation.x=k*.79
      }
    }
    if(i===12){
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6
        const blade=put(box(.5,1.15,.26,.1),.75*Math.sin(a),.75*Math.cos(a),0)
        blade.rotation.order='ZXY';blade.rotation.set(.2,.72,-a+.34)
      }
    }
    if(i===13){
      const geo=new T.LatheGeometry([[0,-1.14],[1,.23],[1,.29],[.63,.74],[0,.74]].map(([x,y])=>new T.Vector2(x,y)),10)
      put(geo);main.flatShading=true;main.side=T.DoubleSide
    }
    if(i===15){
      for(let j=0;j<5;j++){
        const ring=put(new T.TorusGeometry(.5+j*.12,.112,20,78),0,.48-j*.24,0)
        ring.rotation.x=Math.PI/2
      }
      ball(.225,0,.86,0)
    }
    const block=(w,h,d,x=0,y=0,z=0,m=main)=>put(box(w,h,d,Math.min(w,h,d)*.22),x,y,z,m)
    const ring=(r,x=0,y=0,z=0,m=main,t=.105)=>put(new T.TorusGeometry(r,t,16,64),x,y,z,m)
    const rod=(x,y,X,Y,z,m=white,r=.07)=>{block(Math.hypot(X-x,Y-y)+r,r*2,r*2,(x+X)/2,(y+Y)/2,z,m).rotation.z=Math.atan2(Y-y,X-x)}
    const dot=(x,y,z,m=white,r=.09)=>ball(r,x,y,z,m)
    const rad=(n,f)=>{for(let k=0;k<n;k++){let a=2*Math.PI*k/n;f(Math.cos(a),Math.sin(a),a,k)}}
    if(i===16){block(2,1.36,.6);block(.73,.35,.52,0,.7);ring(.44,0,0,.36,white);dot(0,0,.34,ink,.36).scale.z=.58;dot(-.12,.13,.53);dot(.76,.45,.31)}
    if(i===17){block(2,1.38,.4);rod(-.89,.48,0,-.13,.23);rod(0,-.13,.89,.48,.23)}
    if(i===18){block(2,1.36,.44);block(1.97,.31,.1,0,.29,.22,ink);block(.54,.15,.1,-.53,-.27,.22,white);dot(.62,-.29,.21,white,.16)}
    if(i===19){block(1.84,1.75,.47);block(1.77,1.18,.15,0,-.21,.24,white);for(let x of [-.5,.5])block(.18,.57,.23,x,.8,.17,ink);for(let y of [0,-.42])for(let x of [-.45,0,.45])dot(x,y,.31,main,.117)}
    if(i===20){block(1.55,1.21,.73);ring(.48,0,.7,0,white,.14);dot(0,.09,.37,ink,.17);block(.17,.37,.09,0,-.13,.37,ink)}
    if(i===21){ring(.68,-.3,.31,0,main,.16);rod(.2,-.21,.91,-.93,0,white,.18)}
    if(i===22){block(1.96,1.32,.5);block(.86,.37,.37,-.52,.7,-.05);block(1.91,1,.17,0,.11,.25,white);block(1.98,1.06,.21,0,-.15,.43).rotation.x=-.24}
    if(i===23){block(1.65,1.52,1.47);block(1.9,.38,1.64,0,.63);block(.33,1.62,1.67,0,0,0,white);for(let s of [-1,1])ring(.32,s*.34,1.1,0,white).scale.y=.8}
    if(i===24){dot(0,0,0,main,1).scale.z=.31;ring(.84,0,0,.21,white,.055);rod(0,0,0,.51,.32);rod(0,0,.38,-.18,.32);dot(0,0,.39,ink)}
    if(i===25){for(let j=0;j<4;j++){let h=[.81,1.44,1.08,1.93][j];block(.38,h,.58,j*.51-.76,h/2-.96,0,j===3?white:main)}}
    if(i===26){block(1.65,1.73,.52);ring(.47,0,.76,0,white);dot(.47,.48,.27,white);dot(-.47,.48,.27,white)}
    if(i===27){block(1.48,1.97,.45);for(let j=0;j<3;j++)block(1.02-j*.16,.13,.1,-.08*j,.51-.36*j,.24,white);ring(.4,.62,-.62,.32,ink);dot(.62,-.62,.32,white,.35)}
    if(i===28){block(2,1.35,.38);block(1.75,1.11,.16,0,0,.18,ink);block(2.24,.15,1.37,0,-.71,.53,white);rod(-.3,.05,-.1,-.16,.32,main);rod(-.1,-.16,.28,.23,.32,main)}
    if(i===29){block(1.14,2.04,.37);block(.98,1.87,.11,0,0,.18,ink);block(.37,.09,.07,0,.78,.24);dot(0,0,.22,main,.32).scale.z=.3}
    if(i===30){dot(0,.54,0,main,.51);dot(0,-.6,0,main,.89).scale.set(1.1,.6,.65)}
    if(i===31){ring(.77,0,.05,0,white);for(let s of [-1,1])block(.5,.93,.8,s*.76,-.31,0)}
    if(i===32){dot(0,0,0,main,.72);ring(1.18,0,0,0,white,.09).rotation.x=1.32;dot(.76,.89,0,white,.18)}
    if(i===33){dot(0,0,0,main,.68);rad(10,(x,y,a)=>block(.45,.17,.23,x*1.02,y*1.02).rotation.z=a)}
    if(i===34){for(let x of [-.62,0,.62])dot(x,x?0:.29,0,main,x?.52:.68);block(1.63,.6,.72,0,-.22)}
    if(i===35){rad(6,(x,y,a)=>dot(.58*x,.58*y,0).scale.set(4,2.3,3));dot(0,0,.08,white,.41)}
    if(i===36){rad(16,(x,y,a,k)=>block(.19,1.88,.31,x*.77,y*.77,0,k%4?main:white).rotation.set(.6,.3,a))}
    if(i===37){rad(12,(x,y,a,k)=>dot(x,y,0,k%3?main:white,.25))}
    if(i===38){for(let x of [-1,1])for(let y of [-1,1])for(let z of [-1,1])block(.94,.94,.94,x*.51,y*.51,z*.51,x*y*z===1?main:white)}
    if(i===39){put(new T.TorusKnotGeometry(1,.219,260,24,3,5))}
    if(i===40){rad(7,(x,y,a,k)=>ring(.79,0,(k-3)*.24,0,k===3?white:main,.108).rotation.x=Math.PI/2)}
    if(i===41){let p=Array.from({length:150},(_,j)=>new T.Vector3(Math.cos(j*.18)*.66,(j-75)/65,Math.sin(j*.18)*.66));put(new T.TubeGeometry(new T.CatmullRomCurve3(p),160,.137,16))}
    if(i===42){put(new T.IcosahedronGeometry(1,0));main.flatShading=true}
    if(i===43){rad(5,(x,y,a,k)=>ring(.8,x*.5,y*.5,0,main,.14).rotation.set(.4,.1,a))}
    if(i===44){for(let k=-3;k<=3;k++)block(.21,1.9-Math.abs(k)*.36,.51,k*.31,0,0,k?main:white)}
    if(i===45){for(let k=0;k<11;k++)block(1.73,.14,.45,0,k*.18-.9).rotation.y=k*.32}
    if(i===46){for(let k=0;k<3;k++)ring(.98,0,0,0,k===1?white:main,.13).rotation.y=k*1.047}
    if(i===47){rad(8,(x,y,a,k)=>block(.8,.3,.52,.82*x,.82*y,0,k%2?main:white).rotation.z=a+.8)}
    if(i>=48){
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
      svg.innerHTML=sceneIcons[glyphKeys[i-48]]
      svg.style.cssText='position:fixed;visibility:hidden;pointer-events:none'
      document.body.append(svg)
      try{
      for(const path of svg.children){
        const len=path.getTotalLength(),count=Math.ceil(len*2)
        let points=[]
        const drawLine=()=>{if(!points.length)return;const r=.104
          if(points.length>1)put(new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*2,r,12))
          for(let p of [points[0],points.at(-1)])ball(r,p.x,p.y,0)
          points=[]}
        for(let j=0;j<=count;j++){let pt=path.getPointAtLength(j*len/Math.max(1,count)),p=new T.Vector3((pt.x-12)/10,(12-pt.y)/10,0)
          if(points.length&&p.distanceTo(points.at(-1))>.065)drawLine()
          points.push(p)}
        drawLine()
      }
      }finally{svg.remove()}
    }

    const boxBounds=new T.Box3().setFromObject(group)
    const pivot=boxBounds.getCenter(new T.Vector3())
    const size=boxBounds.getSize(new T.Vector3())
    group.children.forEach(m=>m.position.sub(pivot))
    group.scale.setScalar(2/Math.max(size.x,size.y,size.z))
    return {group,main,dispose:()=>{group.children.forEach(m=>m.geometry.dispose());[main,white,ink].forEach(m=>m.dispose())}}
  }
  // CPU rasterizer for thumbnails and browsers without WebGL 2.
  function raster(canvas,subject,zoomLevel,style){
    const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
    const image=ctx.createImageData(w,h),pixels=image.data,z=new Float32Array(w*h).fill(-Infinity)
    const unit=Math.min(w,h)*zoomLevel*.37
    subject.group.updateMatrixWorld(true)
    for(const mesh of subject.group.children){
      const geo=mesh.geometry,attr=geo.attributes,idx=geo.index?.array
      const nmat=new T.Matrix3().getNormalMatrix(mesh.matrixWorld)
      const tint=mesh.material.color.clone().convertLinearToSRGB().toArray().map(v=>v*255)
      const glossy=mesh.material===subject.main?style:0
      const pts=Array.from({length:attr.position.count},(_,i)=>{
        const p=new T.Vector3().fromBufferAttribute(attr.position,i).applyMatrix4(mesh.matrixWorld)
        const normal=new T.Vector3().fromBufferAttribute(attr.normal,i).applyNormalMatrix(nmat)
        return [w*.5+p.x*unit,h*.5-p.y*unit,p.z,normal.x,normal.y,normal.z]
      })
      for(let i=0;i<(idx?.length||pts.length);i+=3){
        const a=pts[idx?idx[i]:i],b=pts[idx?idx[i+1]:i+1],c=pts[idx?idx[i+2]:i+2]
        const x1=b[0]-a[0],x2=c[0]-a[0],y1=b[1]-a[1],y2=c[1]-a[1],det=x1*y2-x2*y1
        if(det>=-1e-7)continue
        const l=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),r=Math.min(w,Math.ceil(Math.max(a[0],b[0],c[0])))
        const top=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),bottom=Math.min(h,Math.ceil(Math.max(a[1],b[1],c[1])))
        for(let y=top;y<bottom;y++)for(let x=l;x<r;x++){
          const px=x+.5-a[0],py=y+.5-a[1]
          const u=(px*y2-py*x2)/det,v=(py*x1-px*y1)/det,t=1-u-v
          if(u<0||v<0||t<0)continue
          const k=y*w+x,d=t*a[2]+u*b[2]+v*c[2]
          if(z[k]>=d)continue
          z[k]=d
          const nx=t*a[3]+u*b[3]+v*c[3],ny=t*a[4]+u*b[4]+v*c[4],nz=t*a[5]+u*b[5]+v*c[5]
          const lum=.54+.57*Math.max(0,-.53*nx+.73*ny+.43*nz)
          const hi=Math.max(0,-.36*nx+.49*ny+.795*nz)
          const spec=glossy===1?34*hi**8:215*hi**75+80*hi**9
          const rim=135*(1-Math.abs(nz))**3
          const metal=glossy===2?.66+.58*Math.tanh(ny*12)+.5*Math.abs(ny):1
          for(let j=0;j<3;j++)pixels[k*4+j]=tint[j]*lum*metal+spec+rim*(.5+.25*j)+(glossy===3?50+45*Math.sin(nx*7+j*2):0)
          pixels[k*4+3]=255
        }
      }
    }
    ctx.putImageData(image,0,0)
  }
  const canvas=document.createElement('canvas')
  canvas.tabIndex=0;canvas.setAttribute('aria-label','3D preview. Drag or use arrow keys to rotate. Use plus and minus to zoom.')
  $('.ob-render').append(canvas)
  let renderer,env,subject
  try{
    const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true})
    if(gl){
      renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:true})
      renderer.setClearColor(0,0)
      const studio=document.createElement('canvas')
      studio.width=1024;studio.height=512
      const ctx=studio.getContext('2d'),sky=ctx.createLinearGradient(0,0,0,512)
      ;[[0,'#fdf9ff'],[.3,'#9391ad'],[.47,'#21213b'],[.57,'#181827'],[.82,'#7d7392'],[1,'#f0daff']].forEach(([n,c])=>sky.addColorStop(n,c))
      ctx.fillStyle=sky;ctx.fillRect(0,0,1024,512)
      ctx.fillStyle='#fff'
      for(const [x,y,w,h] of [[45,100,160,72],[555,95,130,145],[705,126,14,116],[960,160,42,161],[338,229,44,105]])ctx.fillRect(x,y,w,h)
      env=new T.CanvasTexture(studio)
      env.colorSpace=T.SRGBColorSpace;env.mapping=T.EquirectangularReflectionMapping
      stage.environment=env;stage.environmentIntensity=1.45
      for(const [c,p,x,y,z] of [[0xfff4e6,2.05,-4,5,4],[0xa6c7ff,2.95,4,3,-4],[0xf3beff,1.35,-3,-3,-2]]){
        const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);stage.add(l)
      }
    }
  }catch{renderer?.dispose();renderer=null}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const hint=renderer?'Transparent PNG · Editable GLB':'Software preview · Transparent PNG and GLB available'
  note.textContent=hint
  function draw(size=0){
    const ratio=Math.min(devicePixelRatio||1,renderer?2:1.25)
    const w=size||Math.max(1,Math.round(view.clientWidth*ratio)),h=size||Math.max(1,Math.round(view.clientHeight*ratio))
    subject.group.rotation.set(rx,ry,rz,'YXZ')
    if(renderer){
      if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
      const scale=1.35/Math.min(w,h)/zoom
      camera.left=-w*scale;camera.right=w*scale;camera.top=h*scale;camera.bottom=-h*scale
      camera.updateProjectionMatrix();renderer.render(stage,camera)
    }else{
      canvas.width=w;canvas.height=h;raster(canvas,subject,zoom,finish)
    }
  }
  function update(){
    const m=subject.main
    m.color.set(color);m.roughness=[.2,.68,.17,.24][finish];m.metalness=[.15,.05,.94,.28][finish]
    m.clearcoat=[1,0,.3,.75][finish];m.clearcoatRoughness=.12
    m.iridescence=finish===3?1:0;m.iridescenceIOR=1.8;m.needsUpdate=true
    $('.ob-kit').style.setProperty('--ob-color',color)
    $('.ob-hex').textContent=color.toUpperCase()
    $('input[type=color]').value=color
    $('.ob-palette label').classList.toggle('active',!$('.ob-palette button[data-color="'+color+'"]'))
    $$('.ob-palette button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.color===color))
    $$('.ob-finish button').forEach((b,i)=>b.setAttribute('aria-pressed',i===finish))
    draw()
  }
  function scale(value){
    $('input[type=range]').value=value
    const level=Number($('input[type=range]').value)
    zoom=level/100;$('.ob-level').textContent=level+'%';draw()
  }
  function angles(i){return [[7,8,15,9].includes(i)?.5:.22,i===13?-.65:-.46,i===7?.05:-.15]}
  function reset(){
    setSpin(false);[rx,ry,rz]=angles(n);scale(100)
  }
  function choose(i){
    if(subject){stage.remove(subject.group);subject.dispose()}
    n=i;color=colors[n];subject=build(n);origin=angles(i);phase=0
    stage.add(subject.group)
    grid.forEach((b,k)=>b.setAttribute('aria-pressed',k===n))
    $('.ob-panel h2').textContent=objectNames[n]
    $('.ob-panel small').innerHTML=n>=48?'Lucide · <a href="lucide.txt" target="_blank">ISC &amp; MIT</a> · Oddkit 3D':'Oddkit · MIT license'
    note.textContent=hint
    ;[rx,ry,rz]=angles(n)
    zoom=1;$('input[type=range]').value=100;$('.ob-level').textContent='100%'
    update()
  }
  const mode=$('.ob-mode')
  let phase=0,origin
  mode.onchange=()=>{setSpin(false);if(!reduced.matches)setSpin(true)}
  function tick(now){
    if(!active||!spin||!visible)return
    const elapsed=now-time
    if(elapsed>=(renderer?25:75)){const dt=Math.min(110,elapsed)*.001;phase+=dt
      if(mode.value==='Spin')ry+=dt*.57
      if(mode.value==='Rock'){ry=origin[1]+Math.sin(phase*1.7)*.62;rx=origin[0]+Math.sin(phase*3.4)*.12}
      if(mode.value==='Tumble'){rx+=dt*.63;ry+=dt*.82;rz+=dt*.32}
      if(mode.value==='Wobble'){rz=origin[2]+Math.sin(phase*3.5)*.28;ry=origin[1]+Math.sin(phase*1.75)*.35}
      time=now;draw()}
    frame=requestAnimationFrame(tick)
  }
  function setSpin(on){
    if(on&&!spin){phase=0;origin=[rx,ry,rz]}spin=on;cancelAnimationFrame(frame)
    $('.ob-spin').textContent=spin?'Pause':mode.value;$('.ob-spin').setAttribute('aria-pressed',spin)
    if(on&&visible){time=performance.now();frame=requestAnimationFrame(tick)}
  }
  const quiet=()=>{if(reduced.matches)setSpin(false)}
  reduced.addEventListener('change',quiet)
  $('.ob-spin').onclick=()=>setSpin(!spin)
  $('.ob-reset').onclick=reset
  $('.ob-bg').onclick=e=>{
    backdrop=(backdrop+1)%3;view.dataset.bg=backdrop
    e.currentTarget.textContent=['Dark','Light','Grid'][backdrop]
    e.currentTarget.setAttribute('aria-label','Change backdrop. Current '+e.currentTarget.textContent)
  }
  $('.ob-shuffle').onclick=()=>{
    finish=Math.floor(Math.random()*4)
    const choices=grid.map((b,i)=>b.style.display||i===n?-1:i).filter(i=>i>=0);if(choices.length)choose(choices[Math.floor(Math.random()*choices.length)])
    color=colors[Math.floor(Math.random()*colors.length)];update()
  }
  let kind=0
  const search=$('input[type=search]'),tabs=Array.from(host.querySelectorAll('[data-kind]'))
  const bulk=$('.ob-bulk')
  let exporting=false
  bulk.onclick=async()=>{
    const selected=grid.flatMap((b,i)=>b.style.display?[]:[i])
    if(!selected.length||exporting)return
    exporting=true;bulk.disabled=true
    try{
      const files={'Oddkit-license.txt':fflate.strToU8(license)}
      if(selected.some(i=>i>=48)){
        const res=await fetch('lucide.txt')
        if(!res.ok)throw Error('License unavailable')
        files['Tubular/Lucide-license.txt']=new Uint8Array(await res.arrayBuffer())
      }
      const c=document.createElement('canvas');c.width=c.height=768
      for(const i of selected){
        if(!active)return
        bulk.textContent='Rendering '+(selected.indexOf(i)+1)+' / '+selected.length
        const model=build(i)
        try{
          model.main.color.set(colors[i]);model.group.rotation.set(...angles(i),'YXZ')
          raster(c,model,1,0)
        }finally{model.dispose()}
        const png=await new Promise(done=>c.toBlob(done,'image/png'))
        files[(i>=48?'Tubular/':'Objects/')+objectNames[i]+'.png']=new Uint8Array(await png.arrayBuffer())
      }
      if(active)window.download('Oddkit-3D-'+selected.length+'.zip',fflate.zipSync(files,{level:0}),'application/zip')
    }catch{note.textContent='Could not create the set. Try a smaller selection.'}
    finally{exporting=false;bulk.disabled=false;filterIcons()}
  }
  function filterIcons(){
    const q=search.value.toLowerCase().trim()
    grid.forEach((b,i)=>b.style.display=(!kind||kind===Math.min(4,1+Math.floor(i/16)))&&objectNames[i].toLowerCase().includes(q)?'':'none')
    $('.ob-empty').hidden=grid.some(b=>!b.style.display)
    if(!exporting){bulk.disabled=!$('.ob-empty').hidden;bulk.textContent='Download '+grid.filter(b=>!b.style.display).length+' PNGs'}
    tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===kind))
  }
  tabs.forEach((b,j)=>b.onclick=()=>{kind=j;filterIcons()})
  search.oninput=filterIcons
  filterIcons()
  grid.forEach((b,i)=>b.onclick=()=>choose(i))
  $$('.ob-palette button').forEach(b=>b.onclick=()=>{color=b.dataset.color;update()})
  $$('.ob-finish button').forEach((b,i)=>b.onclick=()=>{finish=i;update()})
  $('input[type=color]').oninput=e=>{color=e.target.value;update()}
  $('input[type=range]').oninput=e=>scale(e.target.value)
  canvas.onpointerdown=e=>{
    if(drag||e.button!==0)return
    setSpin(false);canvas.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,rx,ry}
  }
  canvas.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return
    ry=drag.ry+(e.clientX-drag.x)*.012
    rx=drag.rx+(e.clientY-drag.y)*.012
    draw()
  }
  canvas.onlostpointercapture=()=>drag=null
  canvas.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','+','-','='].includes(e.key))return
    e.preventDefault();setSpin(false)
    if(e.key==='Home')return reset()
    if(e.key.length===1)return scale(zoom*100+(e.key==='-'?-10:10))
    ry+=.17*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))
    rx+=.17*((e.key==='ArrowDown')-(e.key==='ArrowUp'));draw()
  }
  const slug=()=>('oddkit-'+(n>=48?'tubular-':'')+objectNames[n]+'-'+finishes[finish]).toLowerCase().replaceAll(' ','-')
  $('.ob-png').onclick=async e=>{
    setSpin(false)
    const button=e.currentTarget,name=slug()
    button.disabled=true
    try{
      draw(1600)
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
      if(!blob)throw Error()
      window.download(name+'.png',blob,'image/png')
      note.textContent='PNG prepared · 1600 × 1600, transparent'
    }catch{note.textContent='PNG export failed. Try reloading the viewer.'}
    finally{button.disabled=false;if(active)draw()}
  }
  $('.ob-glb').onclick=async e=>{
    const button=e.currentTarget,name=slug()
    button.disabled=true;note.textContent='Preparing model…'
    try{
      const copy=subject.group.clone(true)
      copy.children.forEach(c=>c.material=c.material.clone())
      const data=await new T.GLTFExporter().parseAsync(copy,{binary:true,onlyVisible:true})
      window.download(name+'.glb',data,'model/gltf-binary')
      note.textContent='GLB prepared · Geometry and materials'
    }catch{note.textContent='GLB export failed. Try reloading the viewer.'}
    finally{button.disabled=false}
  }
  choose(n)
  const resize=new ResizeObserver(()=>{if(active)draw()})
  resize.observe(view)
  const monitor=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;setSpin(spin)})
  monitor.observe(view)
  let scheduled=0
  const pending=new Set()
  const thumbObserver=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting)pending.add(e.target);else pending.delete(e.target)
    if(!scheduled&&pending.size)scheduled=requestAnimationFrame(preview)
  },{rootMargin:'210px'})
  function preview(){
    scheduled=0
    if(!active||!pending.size)return
    const tile=pending.values().next().value,j=+tile.dataset.item
    pending.delete(tile);thumbObserver.unobserve(tile)
    const model=build(j)
    try{
      model.main.color.set(colors[j]);model.group.rotation.set(...angles(j),'YXZ')
      raster(tile.querySelector('canvas'),model,1.06,0)
    }finally{model.dispose()}
    if(pending.size)scheduled=requestAnimationFrame(preview)
  }
  grid.forEach(tile=>thumbObserver.observe(tile))
  return ()=>{
    active=false;cancelAnimationFrame(frame);cancelAnimationFrame(scheduled);thumbObserver.disconnect();pending.clear()
    resize.disconnect();monitor.disconnect();reduced.removeEventListener('change',quiet)
    subject.dispose();env?.dispose();renderer?.dispose();renderer?.forceContextLoss()
    host.replaceChildren()
  }
}
