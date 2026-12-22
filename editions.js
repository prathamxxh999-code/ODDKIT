const looks=['Chrome','Press','Circuit','Sorbet','Ink','Studio']
const inks=['#5040b7','#cb4027','#225842','#a83163','#313137','#1250bd']
const plans=['Side by side','Comparison','Stacked','Horizontal','Featured','Compact']
const accounts=['Minimal','Split screen','SSO first','Magic link','Poster','Compact']
function menuNames(x){
 if(x.id==='pricing-table')return plans
 if(x.id==='login')return accounts
 if(x.type==='Motion')return /^(bg-|kin-|ripple)/.test(x.id)?['Full','Window','Portrait','Panorama','Oval','Slant']:layouts
 return ({2:['Standard','Label rail','Compact','Columns','End aligned','Action bar'],3:['Leading icon','Trailing icon','Vertical','Stretch','Icon below','Dock'],8:['Panel','Sidebar','Narrow','Full width','Inset','Bottom panel']})[x.cat]||layouts
}
function contrastFix(m){
 let c=m.accent.slice(1).match(/../g).map(n=>parseInt(n,16))
 const light=()=>c.reduce((n,v,i)=>n+[.2126,.7152,.0722][i]*(v<=10?v/3294.6:((v/255+.055)/1.055)**2.4),0)
 while(light()>.18)c=c.map(v=>Math.floor(v*.95))
 return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')
}
const priorMixCSS=mixCSS
mixCSS=function(m,d){
 if(m.art==null)return priorMixCSS(m,d)
 const x=by(m.id),l=m.layout,t=m.art
 const safe=contrastFix(m)
 const baseCSS=priorMixCSS({...m,accent:safe},d)
 const palette=['#c0bbff','#ffca58','#10241e','#ffd7e0','#ebe9e1','#bcd5ff']
 const stage=x.type==='Motion'?'':`main{background:${palette[t]};position:relative;isolation:isolate;overflow-x:clip}
 .kit{position:relative;z-index:1;min-width:0;max-width:100%}
 .kit>.col>p:empty{display:none}
 .kit>.col:has(>.row)>p:not(:empty){padding:8px;background:var(--paper);border-radius:10px}
 .kit button.primary,.kit .btn.primary{${[1,4].includes(m.finish)?'background:var(--paper)!important;color:var(--ink)!important':'color:white!important;background:'+safe+'!important'}}
 .kit>.box,.kit>form{max-inline-size:100%}
 .kit>.row,.kit>.col,.kit>section,.kit>form,.kit>div:not(.box){min-width:0}
 .kit{${x.cat===3?'':'background:var(--paper);padding:clamp(10px,3vw,22px);max-width:'+([32,40,25,54,36,46][l])+'rem;'}}
 .kit button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
 .kit :is(button,.btn){min-height:44px}
 ${x.cat===3?`.kit{background:transparent;box-shadow:none;border:none;outline:0;padding:0}
 .kit>.col>.row>:is(button,.btn){background:${[3,5].includes(t)?'#202027':d?'#19191d':'#fff'}!important;color:${[3,5].includes(t)||d?'white':'#16151a'}!important;box-shadow:${['0 7px 0 #0e0b30,0 16px 20px #23204955,inset 0 2px 2px #ffffff66','6px 6px #151515','0 0 0 5px #ffffff25','0 8px 24px #ab416740','4px 4px #888','0 6px 18px #1e52ba40'][t]}!important;border:2px solid ${t===1?'#111':safe}!important;font-size:1.08rem;padding:12px clamp(12px,4vw,28px)}.kit>.col>.row button svg{color:${d||[3,5].includes(t)?palette[t]:safe}}`:''}
 `
 const specific=x.id==='pricing-table'?`.kit>.col>div:nth-child(2){grid-template-columns:${[2,3,5].includes(l)?'1fr':'repeat(auto-fit,minmax(min(12rem,100%),1fr))'}!important}.kit .box{max-width:none}.kit .box h3,.kit .box p{margin:0}
 ${l===1?'.kit .box{border:none;border-block-end:1px solid var(--line);border-radius:0!important;box-shadow:none} .kit .box strong{order:1}.kit .box small{order:2}.kit .box button{order:3}':''}
 ${l===4?'.kit .box:last-child{background:var(--soft);outline:2px solid var(--accent)}.kit .box:last-child:before{content:"Recommended";font-weight:700}':''}
 ${[3,5].includes(l)?'@container(min-width:26rem){.kit .box{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center}.kit .box button{grid-column:1/-1}}':''}
 ${l===5?'.kit .box{gap:5px;padding:10px}.kit .box strong{font-size:1.12rem!important}':''}`:
 x.id==='login'?`.kit>form.box.col{display:flex!important;gap:12px;max-width:28rem!important}.kit h2{margin:0}.kit>form small:empty{display:none}
 ${l===1?'.kit{max-width:46rem;padding:0;overflow:hidden}@container(min-width:30rem){.kit>form.box.col{margin-inline-start:37%;max-width:63%!important}.kit:before{position:absolute;inset:0 63% 0 0;background:repeating-radial-gradient(ellipse at 15% 60%,var(--accent) 0 9px,#eeebff 10px 11px);content:""}}':''}
 ${l===4?'.kit h2{font:italic 700 2.6rem/1.05 Georgia;letter-spacing:-.045em}.kit{border-block-start:12px solid var(--accent)}':''}
 ${l===5?'.kit>form.box.col{gap:6px;padding:6px;border:0}':''}`:''
 return baseCSS+stage+specific+patterns(x,m)+`.kit:has(form){text-align:start}.kit form button{translate:none!important;rotate:none!important;scale:1!important}main:has(form){animation:none!important}.ok-art{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
 @media(prefers-reduced-motion:reduce){.kit,.kit *,main{animation:none!important;transition:none!important}}
 @media(max-width:480px){.kit .row{flex-wrap:wrap}.kit>.col>.row{max-width:100%}.kit>.box.col{display:flex;flex-direction:column}}
 `
}
function edition(root,v,locale,state,id,render,design){
 const {layout:l,art:t,seed,animate,motion}=design,stage=root.parentElement
 const clean=render(root,id==='login'&&l===2?1:v,locale,state,id)
 const f=root.querySelector('form')
 if(id==='login'&&f){
 const password=f.querySelector('input[type=password]'),submit=f.querySelector('button')
 if(l===2){const s=f.querySelector('button[type=button]');if(s)f.insertBefore(s,f.querySelector('label'))}
 if(l===3){
 password.closest('label').remove()
 f.querySelector('h2').textContent='Sign in by email'
 submit.textContent='Send magic link'
 f.onsubmit=e=>{e.preventDefault();const email=f.querySelector('input');email.setAttribute('aria-invalid',!email.validity.valid);if(!email.validity.valid)email.focus();f.querySelector('[role=status]').textContent=email.validity.valid?'Demo only. If eligible, your link would arrive by email.':'Enter a valid email address.'}
 }}
 const canvas=document.createElement('canvas')
 let raf,obs,io,visible=false,last=0
 const calm=matchMedia('(prefers-reduced-motion: reduce)')
 if(!motion){
 canvas.className='ok-art';canvas.setAttribute('aria-hidden','true');stage.prepend(canvas)
 const g=canvas.getContext('2d')
 function draw(s){
 const w=canvas.width,h=canvas.height,r=Math.min(w,h),tau=Math.PI*2
 g.clearRect(0,0,w,h)
 g.save();g.translate(w*.5,h*.5)
 const c=['#4440c9','#fc4f24','#a4ee86','#f85693','#151519','#1252db'][t]
 g.fillStyle=g.strokeStyle=c
 if(t===0||t===3){
 const n=t===0?32:13
 for(let i=0;i<n;i++){
 const a=i*tau/n+s*.14,depth=Math.cos(3*a+s*.45)
 const x=Math.cos(a)*w*.42,y=Math.sin(a)*h*.45,z=r*(.11+.045*depth)
 const grad=g.createRadialGradient(x-z*.33,y-z*.48,0,x,y,z)
 const colors=t===0?['#fff','#eae9ff','#625e95','#211f39','#fff','#968efb']:['#fff','#ffaac9',c,'#df3369','#ff7ba6','#fff']
 colors.forEach((color,j)=>grad.addColorStop([0,.19,.42,.56,.77,1][j],color))
 g.fillStyle=grad;g.beginPath();g.arc(x,y,z,0,tau);g.fill()
 }
 }else if(t===1||t===4){
 g.rotate(-.17+Math.sin(s*.6)*.09)
 for(let i=-12;i<13;i++){g.save();g.translate(i*w/12,Math.sin(i*.48+s)*r*.14);g.rotate(i*.07);g.fillRect(-w*.016,-h,w*.032,h*2);g.restore()}
 }else{
 g.lineWidth=1.4
 for(let j=-24;j<=24;j++){g.beginPath();for(let i=-50;i<=50;i++){let u=i/100;g.lineTo(u*w,j*h*.029+Math.sin(u*7+j*.11+s*.6)*r*.17)}g.stroke()}
 }
 g.restore()
 }
 function tick(ms){if(!visible||!animate||calm.matches||document.hidden)return;if(ms-last>48){draw(ms/1000+seed);last=ms}raf=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(raf);if(visible&&!document.hidden)tick(performance.now())}
 obs=new ResizeObserver(()=>{canvas.width=Math.max(1,Math.min(960,stage.clientWidth));canvas.height=Math.max(1,Math.min(720,stage.clientHeight));draw(seed)})
 obs.observe(stage)
 io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});io.observe(stage)
 calm.addEventListener('change',sync);document.addEventListener('visibilitychange',sync)
 canvas.stop=()=>{calm.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
 }
 return ()=>{cancelAnimationFrame(raf);obs?.disconnect();io?.disconnect();canvas.stop?.();canvas.remove();if(typeof clean==='function')clean()}
}
function styled(m,still=false){
 const x=by(m.id)
 if(m.art==null)return x
 const options=JSON.stringify({layout:m.layout,art:m.art,seed:m.seed,animate:!!m.animation&&!still,motion:x.type==='Motion'})
 return {...x,fn:{toString:()=>`function(root,v,locale,state,id){return (${edition})(root,v,locale,state,id,(${x.fn}),${options})}`}}
}

