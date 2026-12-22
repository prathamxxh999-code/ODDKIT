function cleanDesign(text){
 const t=document.createElement('template')
 t.innerHTML=text.slice(0,45000).replace(/\x60{3}(?:html|css)?/gi,'')
 let css=''
 const permitted='main section div aside nav article header footer p span b i em strong small h1 h2 h3 h4 h5 label input textarea select option button ul ol li table tbody thead tr th td time details summary progress meter hr br form a'.split(' ')
 function walk(node,depth=0){
 if(depth>32)return ''
 if(node.nodeType===3)return esc(node.data)
 if(node.nodeType!==1||node.namespaceURI!=='http://www.w3.org/1999/xhtml')return ''
 const name=node.localName
 if(name==='template')return Array.from(node.content.childNodes,n=>walk(n,depth+1)).join('');if(name==='style'){css+=node.textContent;return ''}
 if(!permitted.includes(name))return ''
 const type=node.getAttribute('type')
 if(name==='input'&&!['text','checkbox','radio','search','number','range','date','email',null].includes(type))return ''
 const tag=name==='form'?'div':name==='a'?'button':name
 const copy=document.createElement(tag)
 for(const a of node.attributes)if(['aria-label','placeholder','type','class','data-action','name','min','max','value','checked','disabled','style'].includes(a.name)&&!/[\\@<>]|url|image|expression|\/\*/i.test(a.value))copy.setAttribute(a.name,a.value)
 if(tag==='button')copy.type='button'
 const outer=copy.outerHTML
 return outer.includes('</')?outer.replace('</',()=>Array.from(node.childNodes,n=>walk(n,depth+1)).join('')+'</'):outer
 }
 const html=Array.from(t.content.children,n=>walk(n)).join('')
 if(!html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi,'').trim())throw Error('No usable interface returned. Try a more specific prompt.')
 if(/[\\@<>]|url|image-set|expression|\/\*/i.test(css))css=css.replace(/@import[^;]*;|[^{}]*url\([^)]*\)[^;}]*;?/gi,'')
 if(/[\\<>]|@(?!media\b|keyframes\b)|url|image-set|expression|\/\*/i.test(css))css=''
 return {html,css}
}
function bindDesign(host,data){
 const shadow=host.shadowRoot||host.attachShadow({mode:'open'})
 shadow.innerHTML='<style>'+data.css+'</style>'+data.html+'<output aria-live="polite"></output>'
 const msg=shadow.querySelector('output')
 const click=e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 const on=b.getAttribute('aria-pressed')!=='true'
 if(b.closest('nav'))b.closest('nav').querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed','false'))
 b.setAttribute('aria-pressed',String(on))
 const caption=b.textContent.slice(0,55)
 msg.textContent=caption+(on?' selected':' cleared')
 }
 const input=e=>{
 if(e.target.type!=='search')return
 const val=e.target.value.toLowerCase().trim()
 let count=0
 shadow.querySelectorAll('article,li,tbody tr').forEach(t=>{t.hidden=!t.textContent.toLowerCase().includes(val);if(!t.hidden)count++})
 msg.textContent=count+' matches'
 }
 shadow.addEventListener('click',click);shadow.addEventListener('input',input);return ()=>{shadow.removeEventListener('click',click);shadow.removeEventListener('input',input);shadow.replaceChildren()}
}
function ideas(){

 main.innerHTML=`<div class="chatDesk"><section class="thread"><div class="aiHead"><h1>Idea studio</h1><button id="newChat" class="outline">＋ New chat</button></div>
 <div class="welcome"><video muted loop playsinline preload="none" poster="oracle.jpg" aria-hidden="true"></video><h2>What do you want to build?</h2><p>Describe an interface. Refine it in chat. Take the React code.</p></div>
 <div id="messages" role="log" aria-label="Conversation"></div>
 <div role="status" id="job"></div>
 <div class="composer"><textarea rows="2" id="brief" aria-label="Message Idea studio" placeholder="Describe a screen, interaction or product…" maxlength="2400"></textarea>
 <input type="password" id="aiKey" hidden autocomplete="off" aria-label="OpenRouter key" placeholder="Session only">
 <div class="composeLine"><select aria-label="Generation" id="engine"><option value="local">On device</option><option value="cloud">Shared OpenRouter</option><option value="own">My OpenRouter key</option></select><button id="make" class="solid" title="Generate design" aria-label="Generate design">↑</button><button id="stop" hidden class="outline" aria-label="Cancel generation">■</button></div></div>
 <div id="policy"></div>
 <div id="suggestions"><button class="outline">Record collection</button><button class="outline">Hotel booking</button><button class="outline">Ceramics store</button></div>
 </section><div id="aiOutput" hidden class="aiTools"></div></div>`
 const vid=$('.welcome video'),log=$('#messages'),input=$('#brief'),chat=$('.chatDesk')
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData){vid.src='oracle.mp4';vid.muted=true;vid.play().catch(()=>{})}
 const history=[]
 function say(role,text){let p=document.createElement('p');p.className=role;p.textContent=text;log.append(p);log.scrollTop=log.scrollHeight}
 const out=$('#aiOutput'),job=$('#job'),engine=$('#engine'),make=$('#make'),stop=$('#stop'),key=$('#aiKey')
 let worker,controller,run=0
 $('#suggestions').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{input.value=['A minimalist record collection with an artist search and a listening queue','A Tokyo hotel booking page with dates, rooms and amenities','A linen and ceramics shop with a searchable product grid'][i];input.focus()})
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!make.disabled)make.click()}}
 $('#newChat').onclick=()=>{cancel();ideas()}
 engine.onchange=()=>{key.hidden=engine.value!=='own';key.value='';$('#policy').textContent=engine.value==='local'?'Downloads a Qwen coding model (~500 MB) on Generate. Uses device memory and may take several minutes. Your brief stays here.':'Your brief goes to OpenRouter and its free model provider. Avoid sensitive data. Free quotas apply.'}
 engine.onchange()
 function busy(on){make.hidden=make.disabled=engine.disabled=on;stop.hidden=!on}
 function cancel(){run++;worker?.terminate();worker=null;controller?.abort();busy(false);job.textContent='Cancelled';if(!input.value)input.value=log.querySelector('.sent:last-child')?.textContent||''}
 stop.onclick=cancel;cleanupStudio=()=>{vid.pause();cancel()}
 make.onclick=async()=>{
 const request=input.value.trim()
 if(!request)return $('#brief').focus()
 if(engine.value==='own'&&!key.value.trim())return key.focus()
 const prior=history.length?('Previous brief: '+history[0].slice(0,210)+' '+history.slice(1).join(' ').slice(-140)+' Current design: '+(out.dataset.context||'').slice(0,170)+'\nApply this revision: '):''
 const brief=prior+request.slice(0,2450-prior.length)
 chat.classList.add('active');vid.pause();$('#suggestions').hidden=true;say('sent',request);input.value='';input.placeholder='Describe your next change…'
 busy(true);const ticket=++run
 const seed=['editorial grid','modular split panel','minimal stacked','asymmetric magazine'][Math.floor(Math.random()*4)]
 try{
 let text
 if(engine.value==='local'){
 job.textContent='Loading model…'
 worker??=new Worker('brain.js',{type:'module'})
 text=await new Promise((resolve,reject)=>{
 worker.onmessage=({data:d})=>{if(d.error)reject(Error(d.error));else if(d.text!==undefined)resolve(d.text);else job.textContent=d.working?'Designing on this device…':'Loading model · '+d.progress+'%'}
 worker.onerror=()=>reject(Error('Local generation failed. Check memory and network or use OpenRouter.'))
 worker.postMessage({brief,seed})})
 }else{
 job.textContent='Generating with a free model…'
 controller=new AbortController()
 const prompt='Return only an original polished responsive HTML fragment with one style block. No scripts, links, images, external resources, SVG or markdown. Use classes, semantic buttons, details, inputs, nav and article cards. Search inputs filter articles. Use gradients and CSS shapes. Suggested direction '+seed+'. Follow this design brief: '+brief
 const own=engine.value==='own'
 const res=await fetch(own?'https://openrouter.ai/api/v1/chat/completions':'/api/design',{method:'POST',headers:{'Content-Type':'application/json',...(own?{Authorization:'Bearer '+key.value.trim()}:{})},signal:controller.signal,body:JSON.stringify(own?{model:'openrouter/free',messages:[{role:'user',content:prompt}],max_tokens:2300}:{prompt})})
 const data=await res.json().catch(()=>({}))
 if(!res.ok)throw Error(typeof data.error==='string'?data.error:'Check your key and free quota, or select On device.')
 text=own?data.choices?.[0]?.message?.content:data.text
 }
 if(ticket!==run)return
 const design=cleanDesign(text||'')
 const dark=/dark|night|black/i.test(brief)
 design.css=`:host{display:block;font:16px/1.55 system-ui;padding:5%;min-height:94vh;overflow-wrap:anywhere;background:${dark?'#17181a':'#f6f4ed'};color:${dark?'#f6f4ed':'#202526'}}*{box-sizing:border-box;max-width:100%}nav,header{display:flex;flex-wrap:wrap;align-items:center;gap:14px}main,section{display:grid;gap:18px;padding-block:18px}article{padding:20px;border-radius:16px;border:1px solid #9995}h1{font-size:clamp(30px,6vw,74px);line-height:1;letter-spacing:-.05em}button,input,textarea,select{font:inherit;padding:10px 16px;border-radius:12px;border:1px solid #8885}button{background:#234e40;color:white;cursor:pointer}${design.css} [hidden]{display:none!important}button[aria-pressed=true]{outline:3px solid #f68542;outline-offset:2px}output{display:block;padding:12px}`
 const literal=JSON.stringify(design).replaceAll('<','\\u003c')
 const code=`"use client";
import React,{useLayoutEffect,useRef} from "react";
const design=${literal};
${bindDesign}
export default function Draft(){
 const host=useRef(null);
 useLayoutEffect(()=>bindDesign(host.current,design),[]);
 return <div ref={host}/>;
}`
 out.hidden=false;out.innerHTML='<div class="line"><button class="outline" id="switchAI">React code</button><button class="outline" id="copyAI">Copy React</button><button class="solid" id="saveAI">Download JSX</button></div><iframe class="aiFrame" sandbox="allow-scripts" title="AI draft"></iframe><pre hidden></pre><small>Prototype interactions include selection, search and native form controls. Review generated designs before use. External services are disconnected.</small>'
 const frame=out.querySelector('iframe'),pre=out.querySelector('pre')
 frame.srcdoc=`<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';script-src 'unsafe-inline'"><body style="margin:0"><div></div><script>(${bindDesign})(document.querySelector('div'),${literal})<\/script>`
 pre.textContent=code
 $('#switchAI').onclick=e=>{pre.hidden=!pre.hidden;frame.hidden=!pre.hidden;e.target.textContent=pre.hidden?'React code':'Preview'}
 $('#copyAI').onclick=()=>copy(code);$('#saveAI').onclick=()=>download('Draft.jsx',code)
 history.push(request);out.dataset.context=design.html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();job.textContent='';say('reply','Draft '+history.length+' is ready. Try the preview or tell me what to change.');if(innerWidth<1040)out.scrollIntoView({block:'start'})
 }catch(e){if(ticket===run){job.textContent=e.message;if(!input.value)input.value=request}}finally{if(ticket===run)busy(false)}
 }
}
