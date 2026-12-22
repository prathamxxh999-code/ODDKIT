(()=> {
add(2,'text-input','Text input','Check an email address when the field loses focus or the form is submitted.',['With icon','Minimal','Long label'],function(root,variant,locale,state){
 const off=state==='disabled', locked=state==='read-only'
 root.innerHTML=`<style>.kit input:autofill {outline:2px solid var(--accent)}.kit [aria-invalid=true]{border-color:var(--danger)}</style>
 <form novalidate class="box col">
 <label for="address">${['Email address','Work email','Preferred email address for product news and important account notifications'][variant]}</label>
 <div style="position:relative">${!variant?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" style="position:absolute;inset-inline-start:12px;top:12px;color:var(--muted);pointer-events:none"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>':''}
 <input id="address" style="width:100%;${!variant?(getComputedStyle(root).direction==='rtl'?'padding-right:42px':'padding-left:42px'):''}" dir="ltr" required type="email" autocomplete="email" placeholder="alex@example.com" value="${locked?'alex@example.com':state==='error'?'alex':''}" aria-describedby="hint" ${off?'disabled':locked?'readonly':''}></div>
 <small id="hint" role="status"></small>
 <button class="primary" ${off||locked?'disabled':''}>Check email</button></form>`
 const f=root.querySelector('form'), a=f.querySelector('input'), hint=f.querySelector('small')
 function check(show=true){
  const error=show&&!a.validity.valid
  a.setAttribute('aria-invalid',String(error))
  hint.style.color=error?'var(--danger)':'var(--muted)'
  hint.textContent=error?'Use an address like alex@example.com.':locked?'Read only':off?'Currently unavailable':show?'Email format looks good.':'Use an address you check regularly.'
 }
 a.onblur=()=>check()
 a.oninput=e=>{if(!e.isComposing)check(false)}
 f.onsubmit=e=>{e.preventDefault();check();if(!a.validity.valid)a.focus()}
 check(state==='error')
},['disabled','read-only','error'],'A read-only value stays focusable and selectable. The field checks syntax only.')

add(2,'textarea','Textarea','Write a short note with a live character count.',['Project brief','Feedback'],function(root,variant,locale,state){
 const cap=variant?120:300
 root.innerHTML=`<label class="box col">${variant?'Your feedback':'Project brief'}<textarea rows="${variant?3:5}" maxlength="${cap}" dir="auto" placeholder="Write a few words…" aria-describedby="count" style="resize:vertical;line-height:1.6" ${state==='disabled'?'disabled':state==='read-only'?'readonly':''}>${state==='read-only'?'नमस्ते • مرحباً • Hello':''}</textarea><small class="muted" id="count"></small></label>`
 const t=root.querySelector('textarea')
 function count(){root.querySelector('small').textContent=(cap-t.value.length).toLocaleString(locale)+' characters left'}
 t.oninput=e=>{if(!e.isComposing)count()};t.oncompositionend=count;count()
},['read-only','disabled'],'Native plain text paste and resizing. The counter follows the browser’s UTF-16 length limit.')

add(2,'select','Select','Choose one option with the browser’s built-in picker.',['Simple','Grouped'],function(root,variant,locale,state){
 root.innerHTML=`<label class="box col">Typeface
 <select ${state==='disabled'||state==='empty'?'disabled':''}>${state==='empty'?'<option>No fonts available</option>':variant?'<optgroup label="Sans serif"><option>Inter</option><option>Manrope</option></optgroup><optgroup label="Serif"><option>Georgia</option><option>Fraunces</option></optgroup>':'<option>Inter</option><option>Georgia</option><option>Manrope</option>'}</select>
 <span aria-live="polite" style="font-size:1.5rem;overflow-wrap:anywhere"></span></label>`
 const s=root.querySelector('select'), p=root.querySelector('span')
 s.onchange=()=>{p.textContent=s.value+' · Aa';p.style.fontFamily=s.value+', '+(['Georgia','Fraunces'].includes(s.value)?'serif':'sans-serif')}
 if(state!=='empty')s.onchange()
},['disabled','empty'],'Previews use fonts installed on the viewer’s device and fall back to the matching font family.')

add(2,'combobox','Combobox','Search and select a city with keyboard or pointer.',['City','Language'],function(root,variant,locale,state){
 const choices=state==='empty'?[]:variant?['Deutsch','English','Español','Français','मराठी','हिन्दी','العربية']:['Berlin','Bengaluru','Delhi','Dubai','Lisbon','London','Montréal','Mumbai','Pune','Seoul','Tokyo']
 root.innerHTML=`<div class="box col"><label for="combo">${variant?'Language':'City'}</label><input id="combo" placeholder="Start typing…" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="choices" autocomplete="off" ${state==='disabled'?'disabled':''}><div id="choices" role="listbox" aria-label="Results" hidden style="overflow:auto;max-height:11rem"></div><small class="muted" role="status"></small></div>`
 const a=root.querySelector('input'),list=root.querySelector('[role=listbox]'), status=root.querySelector('small')
 let idx=-1
 function close(){list.hidden=true;a.setAttribute('aria-expanded','false');a.removeAttribute('aria-activedescendant');idx=-1}
 function select(el){a.value=el.textContent;close();status.textContent='Selected '+a.value}
 function open(){
  close()
  const matches=choices.filter(x=>x.toLocaleLowerCase(locale).includes(a.value.trim().toLocaleLowerCase(locale)))
  list.replaceChildren()
  matches.forEach((name,i)=>{
   const el=document.createElement('div')
   el.id='choice'+i;el.role='option';el.textContent=name;el.style.cssText='padding:10px;min-height:44px;cursor:pointer;border-radius:8px'
   el.onpointerdown=e=>e.preventDefault();el.onclick=()=>select(el);list.append(el)
  })
  status.textContent=matches.length?matches.length.toLocaleString(locale)+' results':'No results'
  list.hidden=!matches.length;a.setAttribute('aria-expanded',String(!list.hidden))
 }
 a.onfocus=a.onclick=a.oncompositionend=open;a.oninput=e=>{if(!e.isComposing)open()}
 a.onblur=close
 a.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){close();status.textContent='';return}
  if(e.key==='Enter'&&idx>=0){e.preventDefault();select(list.children[idx]);return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault();if(list.hidden)open()
  const n=list.children.length;if(!n)return
  idx=e.key==='ArrowDown'?(idx+1)%n:idx<1?n-1:idx-1
  Array.from(list.children).forEach((el,i)=>{el.setAttribute('aria-selected',String(i===idx));el.style.background=i===idx?'var(--soft)':'';el.style.fontWeight=i===idx?'700':''})
  a.setAttribute('aria-activedescendant',list.children[idx].id);list.children[idx].scrollIntoView({block:'nearest'})
 }
 if(state==='empty')open()
},['disabled','empty'],'Up and down move through results. Enter selects, Escape closes, and IME composition finishes before filtering.')

add(2,'multi-select','Multi-select','Choose several skills and review selected values.',['Chips','Checklist'],function(root,variant,locale,state){
 const items=['Design','Research','Motion','Code','Writing']
 root.innerHTML=`<div class="box col" role="group" aria-label="Skills"><b>Skills</b><div class="${variant?'col':'row'}">${items.map((t,i)=>`<label class="row" style="padding:8px 12px;min-height:44px;border:1px solid var(--line);border-radius:22px"><input type="checkbox" value="${t}" ${i%3===0&&state!=='empty'?'checked':''} ${state==='disabled'?'disabled':''}>${t}</label>`).join('')}</div><small role="status" class="muted"></small></div>`
 const box=root.firstElementChild
 box.onchange=()=>{const values=[...box.querySelectorAll('input')].filter(i=>{i.parentElement.style.background=i.checked?'var(--soft)':'';return i.checked}).map(i=>i.value)
 box.querySelector('small').textContent=values.length?new Intl.ListFormat(locale).format(values):'Nothing selected'}
 box.onchange()
},['empty','disabled'])

add(2,'checkbox','Checkbox','Mark individual items or select the whole group.',['Select all','Single'],function(root,variant,locale,state){
 const labels=variant?['Email me a weekly digest']:['Select all','Fonts','Illustrations','Icons']
 root.innerHTML=`<div class="box" role="group" aria-label="Preferences">${labels.map((t,i)=>`<label class="row" style="min-height:44px;${i===0?'font-weight:600':''}"><input type="checkbox" style="width:20px;height:20px" ${state==='disabled'?'disabled':''} ${i===1?'checked':''}>${t}</label>`).join('')}</div>`
 if(variant)return
 const [all,...items]=root.querySelectorAll('input')
 all.onchange=()=>items.forEach(x=>x.checked=all.checked)
 root.firstElementChild.onchange=()=>{all.checked=items.every(x=>x.checked);all.indeterminate=!all.checked&&items.some(x=>x.checked)}
 root.firstElementChild.onchange()
},['disabled'],'A mixed selection uses the native indeterminate state.')

add(2,'radio','Radio group','Pick a single export format using native radio controls.',['Cards','Inline'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><b id="format">Export as</b><div role="radiogroup" aria-labelledby="format" class="${variant?'row':'col'}">${['SVG','PNG','WebP'].map((t,i)=>`<label class="row" style="min-height:44px;padding:8px;border-radius:12px;${variant?'':'border:1px solid var(--line)'}"><input type="radio" name="format" value="${t}" ${!i?'checked':''} ${state==='disabled'?'disabled':''}>${t}</label>`).join('')}</div></div>`
},['disabled'])

add(2,'toggle','Toggle switch','Enable a preference with an accessible on or off switch.',['Notifications','Compact mode'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box"><button type="button" role="switch" class="row" style="border:0;padding:0;width:100%;justify-content:space-between" aria-checked="${state!=='off'}" ${state==='disabled'?'disabled':''}><span>${variant?'Compact mode':'Notifications'}</span><span aria-hidden="true" class="row"><small></small><span style="width:52px;height:30px;display:flex;padding:4px;border-radius:30px"><span style="width:22px;border-radius:100%;background:white;box-shadow:0 1px 4px #0003"></span></span></span></button></div>`
 const b=root.querySelector('button'), s=b.querySelector('small'), tr=s.nextElementSibling
 function paint(){const on=b.getAttribute('aria-checked')==='true';s.textContent=on?'On':'Off';tr.style.background=on?'var(--accent)':'var(--muted)';tr.style.justifyContent=on?'flex-end':'flex-start'}
 b.onclick=()=>{b.setAttribute('aria-checked',String(b.getAttribute('aria-checked')!=='true'));paint()};paint()
},['off','disabled'])

add(2,'slider','Slider','Adjust a percentage using the keyboard or a pointer.',['Opacity','Zoom'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><div class="row" style="justify-content:space-between"><label for="level">${variant?'Zoom':'Opacity'}</label><output for="level" class="pill"></output></div><input id="level" type="range" style="accent-color:var(--accent);height:44px" min="${variant?10:0}" max="${variant?200:100}" step="${variant?10:1}" value="${variant?100:70}" ${state==='disabled'?'disabled':''}></div>`
 const a=root.querySelector('input')
 a.oninput=()=>{const val=(a.valueAsNumber/100).toLocaleString(locale,{style:'percent'});a.setAttribute('aria-valuetext',val);root.querySelector('output').value=val};a.oninput()
},['disabled'])

add(2,'date-picker','Date picker','Display a calendar date in the selected locale.',['Full date','Numeric'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><label for="date">Event date</label><input id="date" type="date" required ${state==='empty'?'':'value="2027-04-08"'} ${state==='disabled'?'disabled':''}><output class="muted" for="date"></output></div>`
 const d=root.querySelector('input')
 d.oninput=()=>{root.querySelector('output').textContent=d.valueAsDate?new Intl.DateTimeFormat(locale,{dateStyle:variant?'short':'full',timeZone:'UTC'}).format(d.valueAsDate)+' · '+d.value:'Choose a date'};d.oninput()
},['empty','disabled'],'The native field follows browser settings. The formatted summary uses a UTC calendar day to prevent time zone shifts.')

add(2,'file-upload','File upload','Select local images and validate format and size before upload.',['Single image','Multiple images'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><label for="file">Choose ${variant?'images':'an image'}</label><input id="file" type="file" accept="image/jpeg,image/png" ${variant?'multiple':''} ${state==='disabled'?'disabled':''} aria-describedby="rules"><small id="rules" class="muted">PNG or JPEG · 2 MB each · local only</small><div role="status" style="overflow-wrap:anywhere">${state==='error'?'Image too large. Choose a smaller file.':''}</div></div>`
 const a=root.querySelector('input'),s=root.querySelector('[role=status]')
 a.onchange=()=>{
  const files=Array.from(a.files),errors=files.filter(f=>!['image/png','image/jpeg'].includes(f.type)||f.size>2000000)
  s.textContent=errors.length?'Check size or type of '+errors.map(x=>x.name).join(', '):files.map(f=>f.name+' ('+Math.ceil(f.size/1000).toLocaleString(locale)+' KB)').join(', ')
  a.setAttribute('aria-invalid',String(!!errors.length));s.style.color=errors.length?'var(--danger)':''
 }
},['disabled','error'],'Files stay local. A real upload endpoint must verify content and size independently.')

add(2,'otp-input','OTP input','Paste a six-digit verification code or use one-time-code autofill.',['Spaced','Compact'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><label for="otp">One-time code</label><input id="otp" inputmode="numeric" autocomplete="one-time-code" placeholder="000000" dir="ltr" style="font:600 ${variant?1:1.3}rem monospace;letter-spacing:${variant?'.1em':'.35em'};text-align:center;width:100%" ${state==='disabled'?'disabled':''}><small class="muted" role="status">Enter six digits</small></div>`
 const a=root.querySelector('input')
 a.oninput=e=>{
  if(e.isComposing)return
  const clean=v=>v.normalize('NFKC').replace(/[٠-٩۰-۹०-९]/g,c=>String(c.charCodeAt(0)-(c<'۰'?1632:c<'०'?1776:2406))).replace(/\D/g,'').slice(0,6)
  const pos=clean(a.value.slice(0,a.selectionStart)).length
  a.value=clean(a.value);a.setSelectionRange(pos,pos)
  root.querySelector('small').textContent=a.value.length===6?'Ready to verify':(6-a.value.length).toLocaleString(locale)+' digits remaining'
 }
 a.oncompositionend=a.oninput
},['disabled'],'A single input supports formatted paste, Devanagari and Arabic numerals, and left-to-right code order.')

add(2,'password','Password strength','Preview password requirements while typing.',['Strength meter','Checklist'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><label for="pass">New password</label><div class="row"><input id="pass" type="password" autocomplete="new-password" placeholder="Try sample text" style="min-width:0;flex:1" aria-describedby="rules" ${state==='disabled'?'disabled':''}><button ${state==='disabled'?'disabled':''}>Show</button></div><meter min="0" max="3" value="0" aria-label="Requirements met" style="width:100%"></meter><small id="rules" class="muted" role="status"></small></div>`
 const a=root.querySelector('input'),b=root.querySelector('button')
 b.onclick=()=>{a.type=a.type==='password'?'text':'password';b.textContent=a.type==='password'?'Show':'Hide'}
 a.oninput=e=>{
  if(e?.isComposing)return
  const checks=[Array.from(a.value).length>=12,/\p{L}/u.test(a.value),/\p{N}/u.test(a.value)],score=checks.filter(Boolean).length
  root.querySelector('meter').value=score
  root.querySelector('small').textContent=variant?['12+ characters','Letter','Number'].map((t,i)=>(checks[i]?'✓ ':'○ ')+t).join(' · '):['Use 12+ characters with letters and numbers.','Weak','Fair','Meets the sample rules'][score]
 };a.oncompositionend=a.oninput;a.oninput()
},['disabled'],'A local rules demo, not a security estimate. Use sample text only.')

add(2,'phone-input','Phone number','Enter an international number with a calling code.',['Country picker','International'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><label for="phone">Phone number</label><div class="row">${variant?'':'<select aria-label="Calling code"><option value="+91">IN +91</option><option value="+1">US +1</option><option value="+49">DE +49</option><option value="+44">UK +44</option><option value="+20">EG +20</option></select>'}<input id="phone" type="tel" autocomplete="${variant?'tel':'tel-national'}" dir="ltr" style="min-width:9rem;flex:1" placeholder="${variant?'+44 7700 900000':'98765 43210'}" aria-describedby="preview"></div><small id="preview" role="status" dir="ltr">Enter a sample number</small></div>`
 const a=root.querySelector('input'),s=root.querySelector('select')
 const check=()=>{
  const val=a.value.normalize('NFKC').replace(/[٠-٩۰-۹०-९]/g,c=>String(c.charCodeAt(0)-(c<'۰'?1632:c<'०'?1776:2406))).replace(/[\s().-]/g,'')
  const full=val.startsWith('+')||!s?val:s.value+val
  const ok=/^\+[1-9][0-9]{6,14}$/.test(full)
  root.querySelector('small').textContent=ok?full:'Check the country code and digits.'
  a.setAttribute('aria-invalid',String(!ok))
 };a.onblur=check;if(s)s.onchange=check
},[],'The international field accepts any calling code. This example checks basic digit length only.')

add(2,'form-validation','Form validation','Link an error summary to missing or invalid fields.',['On submit','On blur'],function(root,variant,locale,state){
 root.innerHTML=`<form class="box col" novalidate><small>${variant?"Check each field as you leave it":"Check all fields on submission"}</small><div role="alert" tabindex="-1"></div><label class="col">Name<input required autocomplete="name" id="name" dir="auto"></label><label class="col">Email<input type="email" required autocomplete="email" id="email"></label><button class="primary">Validate</button></form>`
 const f=root.querySelector('form'),msg=f.querySelector('[role=alert]')
 function validate(submitted){
  msg.replaceChildren()
  Array.from(f.querySelectorAll('input')).forEach(a=>{
   if(!submitted&&!a.dataset.visited)return
   const bad=!a.validity.valid||!a.value.trim()
   a.setAttribute('aria-invalid',String(bad))
   if(bad){
    const link=document.createElement('a');link.href='#'+a.id;link.textContent=a.id==='name'?'Enter your name':'Enter a valid email';link.style.cssText='display:block;line-height:44px;color:var(--danger)'
    link.onclick=e=>{e.preventDefault();a.focus()};msg.append(link)
   }
  })
  if(submitted){if(!msg.childElementCount)msg.textContent='Fields look good.';msg.focus()}
 }
 f.onsubmit=e=>{e.preventDefault();validate(true)}
 if(variant)f.querySelectorAll('input').forEach(a=>a.onblur=()=>{a.dataset.visited=1;validate(false)})
 if(state==='error')validate(true)
},['error'],'No data is sent. Submit moves focus to the summary, whose links focus each invalid field.')
add(11,'pricing-table','Pricing table','Compare two plans, billing periods and regional sample totals.',['Monthly','Annual'],function(root,variant,locale,state){
 const [currency,rate,unit]=({'de-DE':['EUR',19,1099],'hi-IN':['INR',18,79900],'ar-EG':['EGP',14,39900]})[locale]||['USD',8,1299]
 const money=cents=>(cents/100).toLocaleString(locale,{style:'currency',currency})
 const pct=(rate/100).toLocaleString(locale,{style:'percent'})
 root.innerHTML=`<div class="col"><div class="row" style="justify-content:center"><button aria-pressed="false">Monthly</button><button aria-pressed="false">Annual</button></div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(15rem,100%),1fr));gap:14px">${['Solo','Studio'].map((name,i)=>`<div class="box col" style="margin:0;${i?'border-color:var(--accent)':''}"><h3>${name}</h3><strong style="font-size:1.65rem;overflow-wrap:anywhere"></strong><p class="muted">${i?'Five seats · Shared projects':'One seat · Private projects'}</p><small class="muted"></small><button class="${i?'primary':''}" ${state==='disabled'?'disabled':''}>Choose ${name}</button></div>`).join('')}</div>
 <small role="status" style="text-align:center"></small></div>`
 const [monthly,annual,solo,studio]=root.querySelectorAll('button'),msg=root.querySelector('[role=status]')
 function update(year){
  ;[monthly,annual].forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===year));b.className=i===year?'primary':''})
  root.querySelectorAll('.box').forEach((card,i)=>{
   const base=unit*(i?3:1)*(year?10:1),tax=Math.round(base*rate/100)
   card.querySelector('strong').textContent=money(base)+(year?' / year':' / month')
   card.querySelector('small').textContent=money(base+tax)+' incl. '+pct+' sample tax'
  })
  msg.textContent=year?'Annual billing includes two months free.':'Monthly billing'
  ;[solo,studio].forEach((b,i)=>b.onclick=()=>{msg.textContent=['Solo','Studio'][i]+(year?' annual':' monthly')+' selected · Preview only'})
 }
 monthly.onclick=()=>update(0);annual.onclick=()=>update(1);update(variant)
},['disabled'],'Currency and illustrative tax rates vary by preview locale. Amounts use integer minor units with tax rounded once per plan. No purchase is made.')

add(11,'cart-line','Cart line item','Adjust seat quantity and preview the rounded total.',['Standard','Discounted'],function(root,variant,locale,state){
 const out=state==='out of stock',disabled=state==='disabled'
 const currency=({'de-DE':'EUR','hi-IN':'INR','ar-EG':'EGP'})[locale]||'USD'
 const money=cents=>(cents/100).toLocaleString(locale,{style:'currency',currency})
 const unit=currency==='INR'?119900:currency==='EGP'?49900:1599
 root.innerHTML=`<div class="box col"><div class="row"><span aria-hidden="true" style="display:grid;place-items:center;background:var(--soft);border-radius:15px;width:54px;height:54px;font-size:1.85rem;color:var(--accent)">✺</span><div><b>Forma UI kit</b><p class="muted">${money(unit)} per seat</p></div></div>
 ${variant?'<span>Launch discount · '+(.15).toLocaleString(locale,{style:'percent'})+'</span>':''}
 <div class="row" style="justify-content:space-between"><div class="row"><button aria-label="Reduce seats" style="min-width:44px">−</button><output aria-label="Seats"></output><button aria-label="Add seat" style="min-width:44px">+</button></div><strong aria-live="polite"></strong></div><small class="muted" role="status"></small></div>`
 let count=out?0:1
 const [less,more]=root.querySelectorAll('button')
 function update(){
  root.querySelector('output').textContent=count.toLocaleString(locale)
  root.querySelector('strong').textContent=money(Math.round(count*unit*(variant?85:100)/100))
  root.querySelector('small').textContent=out?'Out of stock':count===10?'Seat limit reached':'Choose up to ten seats.'
  less.disabled=count<=1||disabled;more.disabled=out||count>=10||disabled
 }
 less.onclick=()=>{count--;update()};more.onclick=()=>{count++;update()};update()
},['out of stock','disabled'],'The subtotal is rounded after applying the line discount. Quantities stay within stock limits.')

add(11,'checkout-steps','Checkout steps','Select a license and review a sample order without payment.',['Personal','Team'],function(root,variant,locale,state){
 const currency=({'de-DE':'EUR','hi-IN':'INR','ar-EG':'EGP'})[locale]||'USD'
 const cost=currency==='INR'?1200:currency==='EGP'?460:18
 let step=0
 root.innerHTML=`<div class="box col"><div class="row">${['License','Review','Done'].map(t=>'<span>'+t+'</span>').join('')}</div>
 <h3 tabindex="-1"></h3><label class="col">License type<select><option>Personal use</option><option>Team use</option></select></label>
 <output></output><small class="muted">Sample checkout · No payment</small>
 <div class="row"><button>Back</button><button class="primary">Continue</button></div></div>`
 const [back,next]=root.querySelectorAll('button'),s=root.querySelector('select'),h=root.querySelector('h3')
 s.selectedIndex=variant
 function show(focus){
  root.querySelectorAll('span').forEach((el,i)=>{el.className=i===step?'pill':'muted';el.setAttribute('aria-current',i===step?'step':'false')})
  h.textContent=['Choose your license','Review order','Sample complete'][step]
  s.parentElement.style.display=step?'none':'flex'
  s.disabled=next.disabled=state==='out of stock'
  root.querySelector('output').textContent=s.disabled?'Out of stock':s.value+' · '+(cost*(s.selectedIndex?4:1)).toLocaleString(locale,{style:'currency',currency})
  back.style.display=step===1?'inline-flex':'none'
  next.textContent=['Continue','Confirm demo','Start again'][step]
  if(focus)h.focus()
 }
 s.onchange=()=>show(false);next.onclick=()=>{step=(step+1)%3;show(true)};back.onclick=()=>{step=0;show(true)};show(false)
},['out of stock'],'The in-flow Back control preserves the selected license. No billing service is connected.')

add(11,'rating','Star rating','Select a rating by touch, click or keyboard.',['Stars','Numbers'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><b id="prompt">Rate this kit</b><div class="row" style="gap:1px" role="radiogroup" aria-labelledby="prompt">${Array.from({length:5},(_,i)=>`<button type="button" aria-label="${i+1} of 5" role="radio" style="font-size:1.55rem;width:44px;height:44px;display:grid;place-items:center;padding:0;border:0" ${state==='disabled'?'disabled':''}></button>`).join('')}</div><output class="muted"></output></div>`
 const b=Array.from(root.querySelectorAll('button'))
 function pick(n,focus=false){
  b.forEach((el,i)=>{
   el.setAttribute('aria-checked',String(i===n));el.tabIndex=i===Math.max(0,n)?0:-1
   el.textContent=variant?(i+1).toLocaleString(locale):i<=n?'★':'☆'
   el.style.color=i<=n?'var(--ink)':'var(--muted)';el.style.background=i===n?'var(--soft)':''
   el.style.fontWeight=i===n?'800':'400'
  })
  if(focus)b[n].focus()
  root.querySelector('output').textContent=n===-1?'No rating yet':(n+1).toLocaleString(locale)+' / '+(5).toLocaleString(locale)
 }
 b.forEach((el,i)=>{
  el.onclick=()=>pick(i)
  el.onkeydown=e=>{
   const rtl=getComputedStyle(el).direction==='rtl'
   const delta={ArrowRight:rtl?-1:1,ArrowLeft:rtl?1:-1,ArrowUp:-1,ArrowDown:1}[e.key]
   if(delta){e.preventDefault();pick((i+delta+5)%5,true)}
  }
 })
 pick(state==='empty'?-1:3)
},['empty','disabled'],'Arrow keys wrap around the scale. Horizontal movement mirrors in RTL.')

add(11,'coupon','Coupon input','Apply or remove a sample discount code.',['Percentage','Fixed amount'],function(root,variant,locale,state){
 const currency=({'de-DE':'EUR','hi-IN':'INR','ar-EG':'EGP'})[locale]||'USD'
 const price=currency==='INR'?259900:currency==='EGP'?123900:3299,discount=variant?500:Math.round(price/10)
 const money=cents=>(cents/100).toLocaleString(locale,{style:'currency',currency})
 const code=variant?'KIT5':'KIT10'
 root.innerHTML=`<form class="box col"><label for="coupon">Discount code</label><div class="row"><input id="coupon" style="flex:1;min-width:7rem" aria-describedby="notice" placeholder="Try ${code}" autocomplete="off" ${state==='disabled'?'disabled':''}><button class="primary" ${state==='disabled'?'disabled':''}>Apply</button></div><small role="status" id="notice"></small><b></b></form>`
 const a=root.querySelector('input'),msg=root.querySelector('small'),button=root.querySelector('button')
 function show(valid,bad){
  a.readOnly=valid;a.setAttribute('aria-invalid',String(bad))
  msg.style.color=bad?'var(--danger)':'var(--muted)'
  msg.textContent=valid?'Saved '+money(discount):bad?'Invalid or expired code. Try '+code+'.':'Use '+code+' to save '+money(discount)+'.'
  root.querySelector('b').textContent='Subtotal · '+money(price-(valid?discount:0))
  button.textContent=valid?'Remove':'Apply'
 }
 root.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  if(a.readOnly){a.value='';show(false,false);a.focus();return}
  const valid=a.value.trim().toUpperCase()===code;show(valid,!valid)
 }
 show(false,state==='error')
},['error','disabled'],'Applies once per order using integer minor units. The coupon is a local demonstration.')

for(const [id,title,description] of [
 ['login','Login','Preview password-based login and an SSO handoff.'],
 ['sign-up','Sign-up','Try a sample registration with inline validation.'],
 ['password-reset','Password reset','Request reset instructions using a neutral confirmation.']
]){
 add(12,id,title,description,['Email','With SSO'],function(root,variant,locale,state,id){
  const reset=id==='password-reset',signup=id==='sign-up'
  const title=reset?'Reset password':signup?'Create account':'Welcome back',action=reset?'Send instructions':signup?'Sign up':'Sign in'
  root.innerHTML=`<form class="box col" novalidate><h2>${title}</h2><small class="muted">Local demo · Use sample details only</small>
  <label class="col">Email address<input type="email" required autocomplete="username" placeholder="alex@example.com" aria-describedby="notice"></label>
  ${reset?'':`<label class="col">Password<input type="password" autocomplete="${signup?'new-password':'current-password'}" required ${signup?'minlength="12" placeholder="12+ characters"':''} aria-describedby="notice"></label>`}
  <button class="primary">${action}</button>${variant?'<button type="button">Continue with SSO</button>':''}
  <small id="notice" role="status"></small></form>`
  const f=root.querySelector('form'),msg=f.querySelector('small[role=status]'),[submit,sso]=f.querySelectorAll('button')
  let timer,busy=false
  function wait(done){
   busy=true
   f.setAttribute('aria-busy','true')
   Array.from(f.elements).forEach(el=>el.disabled=true)
   msg.textContent='Please wait…';msg.style.color='var(--muted)'
   timer=setTimeout(()=>{
    busy=false
    f.setAttribute('aria-busy','false')
    Array.from(f.elements).forEach(el=>el.disabled=false)
    f.querySelectorAll('input').forEach(a=>a.value='')
    msg.textContent=done
   },1200)
  }
  function fail(){
   msg.style.color='var(--danger)'
   msg.textContent='Unable to continue. Check your details and try again.'
  }
  f.onsubmit=e=>{
   e.preventDefault()
   if(busy)return
   const invalid=f.querySelector('input:invalid')
   f.querySelectorAll('input').forEach(a=>a.setAttribute('aria-invalid',String(!a.validity.valid)))
   if(invalid){fail();invalid.focus();return}
   wait(reset?'If an account exists, reset instructions would be sent. No email was sent.':signup?'Registration preview complete. No account was created.':'Sign-in preview complete. No session was created.')
  }
  if(sso)sso.onclick=()=>wait('A connected identity provider would open here. This demo stays local.')
  if(state==='error')fail()
  if(state==='loading')wait('Ready for sample details.')
  if(state==='rate limited'){
   ;[submit,sso].filter(Boolean).forEach(b=>b.disabled=true)
   msg.textContent='Too many attempts. Try again in ten seconds.'
   timer=setTimeout(()=>{submit.disabled=false;if(sso)sso.disabled=false;msg.textContent='You can try again.'},10000)
  }
  return ()=>clearTimeout(timer)
 },['loading','error','rate limited'],'No credentials are stored or sent. SSO, rate limiting and account operations are simulations. Real access checks belong on a server.')
}

add(12,'otp-verification','OTP verification','Test a one-time code, expiry and resend flow.',['Email','SMS'],function(root,variant,locale,state){
 let code='123456',expired=state==='expired',blocked=state==='rate limited',miss=0,clock,lock
 root.innerHTML=`<form class="box col"><h3>Verify ${variant?'phone':'email'}</h3><label class="col">One-time code<input autocomplete="one-time-code" dir="ltr" inputmode="numeric" placeholder="000000" style="text-align:center;font-size:1.3rem;letter-spacing:.25em" aria-describedby="notice"></label><small class="muted"></small><div class="row"><button class="primary">Verify</button><button type="button">Resend code</button></div><small id="notice" role="status"></small></form>`
 const f=root.querySelector('form'),a=f.querySelector('input'),[verify,resend]=f.querySelectorAll('button'),[hint,msg]=f.querySelectorAll('small')
 function sync(){
  a.disabled=verify.disabled=blocked||expired;resend.disabled=blocked
  hint.textContent='Demo code · '+code+' · Valid for 60 seconds'
  msg.textContent=blocked?'Too many attempts. Try again in ten seconds.':expired?'Code expired. Request another code.':''
 }
 function limit(){
  blocked=true;sync()
  lock=setTimeout(()=>{blocked=false;miss=0;sync();msg.textContent=expired?'Request a new code.':'You can try again.'},10000)
 }
 let deadline=Date.now()+60000
 function start(){
  deadline=Date.now()+60000;clearTimeout(clock)
  clock=setTimeout(()=>{expired=true;sync()},60000)
 }
 resend.onclick=()=>{
  if(blocked)return
  code=code==='123456'?'654321':'123456';miss=0;expired=false;a.value='';sync();start();a.focus();msg.textContent='Sample code refreshed.'
 }
 f.onsubmit=e=>{
  e.preventDefault()
  if(blocked)return
  if(expired||Date.now()>=deadline){expired=true;sync();return}
  if(a.value.normalize('NFKC').replace(/[٠-٩۰-۹०-९]/g,c=>String(c.charCodeAt(0)-(c<'۰'?1632:c<'०'?1776:2406))).replace(/[\s-]/g,'')===code){
   clearTimeout(clock);msg.textContent='Demo verified. No session was created.'
   hint.textContent='Code used';a.disabled=verify.disabled=true;a.value='';expired=true
  }else if(++miss>=3)limit()
  else{msg.textContent='Incorrect code. Try again.';a.focus();a.select()}
 }
 sync()
 if(!expired)start();if(blocked)limit()
 return ()=>{clearTimeout(clock);clearTimeout(lock)}
},['expired','rate limited'],'Local simulation with a visible code, a 60-second timeout and a ten-second cooldown after three mistakes. No messages are sent.')

add(12,'profile-menu','Profile menu','Open an account disclosure and choose a local action.',['Avatar','Name only'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><button class="row" aria-expanded="false" aria-controls="actions" ${state==='disabled'?'disabled':''}>${variant?'':'<span aria-hidden="true" class="pill">AM</span>'}Alex Morgan <span aria-hidden="true">⌄</span></button><div id="actions" hidden><div class="col"><button>Profile</button><button>Preferences</button><button>Sign out</button></div></div><small role="status" class="muted"></small></div>`
 const main=root.firstElementChild,b=main.querySelector('button'),list=root.querySelector('#actions'),items=Array.from(list.querySelectorAll('button'))
 function toggle(open,focus=false){list.hidden=!open;b.setAttribute('aria-expanded',String(open));if(focus)(open?items[0]:b).focus()}
 b.onclick=()=>toggle(list.hidden)
 items.forEach(el=>el.onclick=()=>{toggle(false,true);main.querySelector('small').textContent=el.textContent+' selected · Preview only'})
 main.onkeydown=e=>{
  if(e.key==='Escape'){toggle(false,true);return}
  if(!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault();toggle(true)
  const i=items.indexOf(e.target)
  items[e.key==='ArrowDown'?(i+1)%items.length:i<1?items.length-1:i-1].focus()
 }
 main.onfocusout=e=>{if(e.relatedTarget&&!main.contains(e.relatedTarget))toggle(false)}
 const close=e=>{if(!main.contains(e.target))toggle(false)}
 root.ownerDocument.addEventListener('pointerdown',close)
 if(state==='open')toggle(true)
 return ()=>root.ownerDocument.removeEventListener('pointerdown',close)
},['open','disabled'],'Arrow keys move among actions. Escape and selection return focus to the trigger. Account actions are local previews.')

add(12,'permission-button','Permission-gated button','Preview role-based access with an explanation for restricted actions.',['Viewer','Editor'],function(root,variant,locale,state){
 root.innerHTML=`<div class="box col"><label class="col">Preview role<select><option>Viewer</option><option>Editor</option></select></label><button class="primary" aria-describedby="reason">Publish changes</button><small id="reason" role="status"></small></div>`
 const select=root.querySelector('select'),b=root.querySelector('button'),msg=root.querySelector('small')
 select.selectedIndex=variant
 function check(){
  b.disabled=select.selectedIndex!==1||state==='disabled'
  msg.textContent=state==='disabled'?'This project is archived.':b.disabled?'Editor access is required to publish.':'Editor access granted for this preview.'
 }
 select.onchange=check;check()
 b.onclick=()=>{if(!b.disabled)msg.textContent='Publish preview complete. No changes saved.'}
},['disabled'],'Client-side roles are illustrative. A real service must enforce permissions for every action.')
})();
