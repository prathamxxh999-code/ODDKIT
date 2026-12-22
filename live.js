// Standalone card renderer, also serialized into each React example.
function liveSample(root,variant,locale,state,id,markup,styles,moves,name){
 const timers=new Set(),later=(fn,ms)=>{let key=setTimeout(()=>{timers.delete(key);fn()},ms);timers.add(key);return key}
 const stage=root.parentElement
 stage.style.cssText='padding:0;display:grid;place-items:center;grid-template-columns:minmax(0,1fr);'+(stage.tagName==='MAIN'?'min-height:100dvh':'min-height:260px')
 const mobile=matchMedia('(prefers-reduced-motion:reduce)')
 stage.style.minWidth='0';root.style.cssText='max-width:100%;width:100%;display:grid;place-items:center;position:relative;isolation:isolate'
 root.innerHTML='<style>'+styles+'</style>'+markup+'<output class="liveNote" aria-live="polite"></output>'
 const frame=root.querySelector('.spec'),scene=frame.firstElementChild,out=root.lastChild
 frame.removeAttribute('aria-hidden')
 const alt=variant===1,compact=variant===2
 frame.classList.toggle('framed',alt);frame.classList.toggle('compactLive',compact)
 const measure=()=>{let w=frame.clientWidth,h=frame.clientHeight;scene.style.scale=Math.min(w/340,h/200,compact?1:alt?1.42:2.1)}
 const resize=new ResizeObserver(measure);resize.observe(frame);measure()
 let last=-Infinity
 function replay(){
 if(mobile.matches||performance.now()-last<980)return
 last=performance.now()
 const parts=scene.querySelectorAll('[data-fx]')
 if(!parts.length){scene.firstElementChild?.animate(moves.up,460);return}
 parts.forEach((p,i)=>{
 const name=p.dataset.fx
 if(!moves[name])return
 p.animate(moves[name],{duration:name==='pixel'?320:name==='trace'?940:name==='cursor'?890:name==='shake'?425:660,delay:i*Math.min(60,390/parts.length),easing:name==='type'?'steps(12,end)':'cubic-bezier(.21,.77,.29,1)'})
 })
 }
 const all=(s,r=scene)=>Array.from(r.querySelectorAll(s)),one=(s,r=scene)=>r.querySelector(s),kids=n=>Array.from(n.children),first=scene.firstElementChild
 const nodes=()=>all('div').filter(el=>!el.children.length&&el.textContent.trim())
 const text=s=>nodes().find(el=>el.textContent.trim()===s)||all('div').reverse().find(el=>el.textContent.trim()===s)
 let noteTimeout
 function say(s){out.textContent=s;clearTimeout(noteTimeout);noteTimeout=later(()=>out.textContent='',2400)}
 function hit(el,label,fn,role='button'){
 if(!el)throw Error('Missing control '+label)
 el.setAttribute('role',role);el.setAttribute('aria-label',label);el.tabIndex=0;el.classList.add('action')
 el.onclick=e=>{e.stopPropagation();if(el.getAttribute('aria-disabled')!=='true')fn(el,e)}
 el.onkeydown=e=>{if(e.target===el&&['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)el.click()}}
 return el
 }
 const tap=(node,fn,label)=>hit(typeof node==='string'?text(node):node,label||node,fn)
 const toggle=(el,label,fn,on=false,role='button')=>{
 const attr=role==='button'?'aria-pressed':'aria-checked'
 hit(el,label,()=>{on=!on;el.setAttribute(attr,on);fn(on,el)},role);el.setAttribute(attr,on)
 }
 const pick=(els,fn,initial=-1)=>{
 const select=i=>{els.forEach((el,j)=>{el.setAttribute('aria-pressed',i===j);el.classList.toggle('chosen',i===j)});fn(i,els[i])}
 els.forEach((el,i)=>{hit(el,el.textContent.trim()||name+' '+(i+1),()=>select(i));el.setAttribute('aria-pressed',initial===i)
 el.addEventListener('keydown',e=>{if(['ArrowRight','ArrowDown','ArrowUp','ArrowLeft'].includes(e.key)){e.preventDefault();let next=(i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+els.length)%els.length;els[next].focus();select(next)}})})
 }
 const field=(el,label,type='text',value=el.textContent)=>{
 const input=document.createElement(type==='textarea'?'textarea':'input')
 input.setAttribute('aria-label',label);if(type!=='textarea')input.type=type
 input.style.cssText=el.style.cssText+';display:block;min-width:0;max-width:100%;width:100%;flex:1;color:inherit'
 input.value=value;input.autocomplete='off';input.dir='auto';el.replaceWith(input);return input
 }
 const step=(el,values,cb)=>{let i=0;hit(el,name,()=>{i=(i+1)%values.length;cb(values[i],i);replay()})}
 const dismiss=(el,trigger,caption='Open again')=>{
 const reopen=document.createElement('button');reopen.textContent=caption;reopen.type='button';reopen.hidden=true;reopen.className='reopen';scene.append(reopen)
 function show(yes){el.hidden=!yes;reopen.hidden=yes;(yes?trigger:reopen).focus();if(yes){last=-Infinity;replay()}}
 hit(trigger,'Close '+name,()=>show(false));reopen.onclick=()=>show(true);scene.addEventListener('keydown',e=>{if(e.key==='Escape')show(false)})
 return show
 }
 const slide=(el,initial,fn)=>{
 const set=n=>{initial=Math.max(0,Math.min(100,n));el.setAttribute('aria-valuenow',initial);fn(initial)}
 hit(el,name,(self,e)=>{if(!e.detail)return set((initial+10)%101);const r=el.getBoundingClientRect();set(Math.round((e.clientX-r.left)/r.width*100))},'slider')
 el.setAttribute('aria-valuenow',initial);el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuemax','100')
 el.style.touchAction='none';el.onpointerdown=e=>el.setPointerCapture(e.pointerId)
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId)){const r=el.getBoundingClientRect();set(Math.round(100*(e.clientX-r.left)/r.width))}}
 el.addEventListener('keydown',e=>{const n={Home:0,End:100,ArrowLeft:initial-1,ArrowRight:initial+1,ArrowUp:initial+1,ArrowDown:initial-1}[e.key];if(n!=null){e.preventDefault();set(n)}})
 }
 const update=(el,s)=>{el.textContent=s;el.setAttribute('aria-label',s)}
 let cleanup=()=>{}
 /*WIRE*/
 scene.querySelectorAll('[data-fx=cursor]').forEach(el=>{el.style.pointerEvents='none';el.setAttribute('aria-hidden','true')})
 frame.onpointerenter=replay;frame.onfocusin=e=>{if(!e.target.matches('input,textarea,[contenteditable]'))replay()}
 replay()
 return ()=>{timers.forEach(clearTimeout);resize.disconnect();cleanup()}
}
const liveControls={}
