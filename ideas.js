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
 if(e.target.type==='radio'&&e.target.checked){
 const group=[...shadow.querySelectorAll('input[type=radio]')].filter(r=>r.name===e.target.name)
 const prices=group.map(r=>r.closest('label')?.textContent.match(/[¥$€£₹]\s*\d+(?:[.,]\d+)*/g))
 if(group.length<2||!prices.every(p=>p?.length===1&&p[0][0]===prices[0][0][0]))return
 const price=prices[group.indexOf(e.target)][0]
 const totals=[...shadow.querySelectorAll('span,strong,b,p,small,div')].filter(el=>
 !el.children.length&&!el.closest('label')&&/^(estimated stay|selected price|nightly rate|price per night|selected rate|monthly price)\s*:?$/i.test(el.previousElementSibling?.textContent.trim()||'')&&prices.some(p=>p[0]===el.textContent.trim()))
 if(totals.length===1){totals[0].textContent=price;msg.textContent=price+' selected'}
 return
 }
 if(e.target.type!=='search')return
 const val=e.target.value.toLowerCase().trim()
 let count=0
 shadow.querySelectorAll('article,li,tbody tr').forEach(t=>{t.hidden=!t.textContent.toLowerCase().includes(val);if(!t.hidden)count++})
 msg.textContent=count+(count===1?' match':' matches')
 }
 shadow.addEventListener('click',click);shadow.addEventListener('input',input);return ()=>{shadow.removeEventListener('click',click);shadow.removeEventListener('input',input);shadow.replaceChildren()}
}
function ideas(){

 main.innerHTML=`<div class="chatDesk"><section class="thread"><div class="aiHead"><h1>Idea studio</h1><button id="historyBtn" class="outline">History</button><button hidden id="seeDraft" class="outline">Preview</button><button id="newChat" class="outline">＋ New chat</button></div>
 <div class="welcome"><video muted loop playsinline preload="none" poster="oracle.jpg" aria-hidden="true"></video><h2>What do you want to build?</h2><p>Describe an interface. Refine it in chat. Take the React code.</p></div>
 <div id="messages" role="log" aria-label="Conversation"></div>
 <div id="suggestions"><button class="outline">Record collection</button><button class="outline">Hotel booking</button><button class="outline">Ceramics store</button></div><div role="status" id="job"></div>
 <div class="composer"><textarea rows="2" id="brief" aria-label="Message Idea studio" placeholder="Describe a screen, interaction or product…" maxlength="2400"></textarea>
 <div class="composeLine"><small>UI design assistant</small><button id="make" class="solid" title="Generate design" aria-label="Generate design">↑</button><button id="stop" hidden class="outline" aria-label="Cancel generation">■</button></div></div>
 <div id="policy">Prompts go to OpenRouter. Chats stay in this browser.</div>

 </section><div id="aiOutput" hidden class="aiTools"></div></div>`
 const vid=$('.welcome video'),log=$('#messages'),input=$('#brief'),chat=$('.chatDesk')
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData){vid.src='face.mp4';vid.muted=true;vid.play().catch(()=>{})}
const out=$('#aiOutput'),job=$('#job'),make=$('#make'),stop=$('#stop'),tips=$('#suggestions')
 const key='oddkit-threads-v1'
 let chats=readThreads(),active=null,controller,editing=-1,turn=0
 function readThreads(){try{return JSON.parse(localStorage.getItem(key))||[]}catch{return []}}
 function save(){try{localStorage.setItem(key,JSON.stringify(chats))}catch{toast('Browser storage is full. Download your draft to keep it.')}}
 function newThread(){return {id:crypto.randomUUID(),title:'New chat',items:[]}}
 function busy(on){make.hidden=make.disabled=on;stop.hidden=!on;$('#historyBtn').disabled=on;log.querySelectorAll('button').forEach(b=>b.disabled=on)}
 function cancel(){turn++;controller?.abort();busy(false);job.textContent=''}
 function button(title,fn){const el=document.createElement('button');el.textContent=title;el.className='outline';el.onclick=fn;return el}
 function switchView(preview){chat.classList.toggle('previewOnly',preview);$('#seeDraft').hidden=out.hidden;$('#seeDraft').textContent=preview?'Chat':'Preview'}
 $('#seeDraft').onclick=()=>switchView(!chat.classList.contains('previewOnly'))
 function openThread(t){
 cancel();active=t;editing=-1;input.value='';paint()
 }
 function paint(){
 const items=active.items,has=items.length>0
 chat.classList.toggle('active',has)
 tips.hidden=has
 if(has)vid.pause();else if(vid.getAttribute('src'))vid.play().catch(()=>{})
 input.placeholder=has?'Describe your next change…':'Describe a screen or product…'
 log.replaceChildren()
 out.hidden=true;out.replaceChildren()
 items.forEach(({request,text},i)=>{
 const bubble=document.createElement('div'),p=document.createElement('p')
 bubble.className='sent';p.textContent=request;bubble.append(p)
 bubble.append(button('Edit',()=>{editing=i;input.value=request;input.focus();job.textContent='Editing this message. Send to regenerate this draft.'}),button('Delete',()=>{active.items.splice(i,1);save();openThread(active)}))
 log.append(bubble)
 if(text){
 const preview=button('View draft '+(i+1),()=>{render(text,request);switchView(innerWidth<1040)})
 preview.classList.add('reply');log.append(preview)
 }
 })
 const latest=items.findLast(x=>x.text)
 if(latest)render(latest.text,latest.request)
 switchView(false);log.scrollTop=log.scrollHeight
 }
 function historyMenu(){
 popup('Chats on this device','<div class="chatList"></div>')
 const list=dialog.querySelector('.chatList')
 if(!chats.length)list.textContent='No saved chats yet.'
 for(let t of chats){
 const r=document.createElement('div');r.className='line'
 r.append(button(t.title,()=>{dialog.close();openThread(t)}),button('Rename',()=>{
 const name=document.createElement('input');name.value=t.title;name.maxLength=80;name.setAttribute('aria-label','Chat name')
 const commit=()=>{t.title=name.value.trim()||t.title;save();historyMenu()}
 r.replaceChildren(name,button('Save',commit));name.onkeydown=e=>{if(e.key==='Enter')commit()};name.focus()
 }),button('Delete',()=>{r.replaceChildren(button('Confirm deletion',()=>{chats=chats.filter(c=>c.id!==t.id);if(t.id===active.id)openThread(newThread());save();historyMenu()}),button('Keep',historyMenu))}))
 list.append(r)
 }
 }
 $('#historyBtn').onclick=historyMenu
 $('#newChat').onclick=()=>openThread(newThread())
 stop.onclick=()=>{cancel();paint();job.textContent='Stopped'}
 cleanupStudio=()=>{cancel();vid.pause();window.removeEventListener('resize',resize)}
 function resize(){chat.style.height=Math.max(260,innerHeight-chat.getBoundingClientRect().top-12)+'px'}
 window.addEventListener('resize',resize);resize()
 tips.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{input.value=['A minimalist record collection with artist search and a listening queue','A Tokyo hotel booking page with dates, rooms and amenities','A linen and ceramics store with a searchable product grid'][i];input.focus()})
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!make.disabled)make.click()}}
 openThread(newThread())
 make.onclick=async()=>{
 const request=input.value.trim()
 if(!request)return input.focus()
 const items=active.items,i=editing>=0?editing:items.length
 const previous=items[i]?.text||items[i-1]?.text||''
 const context=previous.slice(0,5500)
 const prompt=(i?'Initial request: '+items[0].request.slice(0,400)+'\n':'')+(context?'Previous interface:\n'+context+'\nRevise the interface. Preserve unaffected sections.\n':'')+'Design request: '+request
 items[i]={request,text:''}
 if(!chats.includes(active)){active.title=request.slice(0,55);chats.unshift(active)}
 editing=-1;input.value='';save();paint()
 const ticket=++turn;busy(true);job.textContent='Generating a design…';controller=new AbortController()
 try{
 const res=await fetch('/api/design',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt}),signal:controller.signal})
 const data=await res.json().catch(()=>({}))
 if(ticket!==turn)return
 if(!res.ok||!data.text)throw Error(data.error||'Generation unavailable. Please try again.')
 cleanDesign(data.text)
 items[i].text=data.text.slice(0,45000);save();paint();render(items[i].text,request);switchView(innerWidth<1040);job.textContent='Draft ready'
 }catch(e){if(ticket===turn){job.textContent=e.message;editing=i;if(!input.value)input.value=request}}
 finally{if(ticket===turn)busy(false)}
 }
 function render(text,brief){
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
 }
}
