Object.assign(liveControls,{
color(){kids(first).forEach(n=>hit(n,n.textContent,()=>{const hex=n.textContent;say(hex);navigator.clipboard?.writeText(hex).then(()=>say('Copied '+hex),()=>say(hex))}))},
typography(){step(first,['Ag','Rr','कख','Aa'],(s,i)=>{first.firstChild.textContent=s;first.firstChild.style.fontStyle=i===1?'italic':'normal';first.firstChild.style.fontWeight=i===3?'700':'400'})},
spacing(){step(first,[1,.75,.5],v=>kids(first).forEach((row,i)=>{const n=Math.round((8<<i)*v);row.firstChild.textContent=n+' px';row.children[1].style.width=n*3+'px'}))},
radius(){kids(first).forEach(el=>hit(el,'Change corner radius',()=>{const n=(parseInt(el.lastChild.textContent)+8)%40;el.firstChild.style.borderRadius=n+'px';el.lastChild.textContent=n+' px'}))},
shadow(){pick(kids(scene),i=>{kids(scene).forEach((el,j)=>el.style.zIndex=i===j?2:0);say(['Soft','Medium','Deep'][i]+' shadow')})},
motion(){hit(scene,'Replay easing curve',()=>{last=-Infinity;replay();say('Ease out')})},
'text-input'(){const el=one('[data-fx=type]'),cursor=el.nextElementSibling;cursor.hidden=true;const input=field(el,'Work email','email');input.required=true;input.onblur=()=>{input.setAttribute('aria-invalid',!input.validity.valid);say(input.validity.valid?'Email looks good':'Enter a valid email')};input.onkeydown=e=>{if(e.key==='Enter')input.blur()}},
textarea(){const t=field(one('[data-fx=wipe]'),'Notes','textarea','Pick up fresh flowers\non the way home.');t.style.cssText+=';height:48px;flex:none;resize:none;line-height:1.2';t.maxLength=240;t.oninput=()=>t.nextSibling.lastChild.textContent=t.value.length+' / 240';t.oninput()},
select(){const [heading,hr,...options]=kids(first.firstChild);let open=true
 function set(v){open=v;[hr,...options].forEach(el=>el.hidden=!v);heading.setAttribute('aria-expanded',v)}
 hit(heading,'Choose a city',()=>set(!open));set(true)
 pick(options,(i,n)=>{heading.firstChild.textContent=n.textContent;options.forEach(o=>o.style.background='none');n.style.background='#ccf5da';n.append(first.querySelector('svg:last-child')?.closest('[data-fx=pop]')||one('[data-fx=pop]'));set(false);heading.focus()})
 scene.onkeydown=e=>{if(e.key==='Escape')set(false)}},
combobox(){const t=field(one('[data-fx=type]'),'Find a city','search'),rows=all('[data-fx=right]')
 const filter=()=>{rows.forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(t.value.toLowerCase()));first.lastChild.hidden=rows.every(r=>r.hidden);if(first.lastChild.hidden)say('No matches')}
 t.oninput=filter;t.onfocus=()=>{first.lastChild.hidden=false;rows.forEach(r=>r.hidden=false);t.select()}
 pick(rows,(i,r)=>{t.value=r.textContent;t.focus();first.lastChild.hidden=true})
 t.onkeydown=e=>{if(e.key==='Enter')rows.find(r=>!r.hidden)?.click();if(e.key==='Escape')first.lastChild.hidden=true}},
'multi-select'(){all('[data-fx=pop]').forEach(el=>toggle(el,el.textContent,(on,n)=>{n.style.opacity=on?'1':'.5';n.lastElementChild.style.rotate=on?'0deg':'45deg';say(all('[aria-pressed=true]').length+' selected')},true))},
checkbox(){kids(first.firstChild).forEach((row,i)=>{const mark=row.firstChild;toggle(row,row.textContent,on=>{mark.innerHTML=on?'✓':'';mark.style.background=on?'#dcfa64':'transparent';row.lastChild.style.textDecoration=on?'line-through':'none';say(all('[aria-checked=true]').length+' complete')},i<2,'checkbox')})},
radio(){pick(kids(first),i=>kids(first).forEach((r,j)=>{r.style.opacity=i===j?1:.7;r.style.outline=i===j?'3px solid white':'none';one('[data-fx=pop]',r).style.background=i===j?'#3e4fff':'white'}),1)},
toggle(){const [knob,label]=kids(first);toggle(first,'Toggle switch',on=>{knob.getAnimations().forEach(a=>a.cancel());knob.style.translate=on?'0':'-64px';label.style.left=on?'23px':'74px';label.textContent=on?'ON':'OFF';first.style.background=on?'#ed5529':'#595660'},true,'switch')},
slider(){const bar=first.children[1],tip=first.firstChild
 slide(bar,75,n=>{bar.lastChild.getAnimations().forEach(a=>a.cancel());bar.lastChild.style.left=(2.3*n-10)+'px';bar.firstChild.firstChild.style.width=n+'%';tip.style.marginLeft=Math.max(0,Math.min(172,2.3*n-26))+'px';tip.textContent=n+'%'})},
'date-picker'(){const [head,grid]=kids(first.firstChild);let month=5,day=11
 function draw(){const d=new Date(2026,month,1);head.children[1].textContent=d.toLocaleDateString(locale,{month:'long',year:'numeric'});grid.replaceChildren();grid.style.gap='1px';grid.style.display='grid';grid.style.gridTemplateColumns='repeat(7,1fr)'
 for(let i=1-(d.getDay()+6)%7;i<=new Date(2026,month+1,0).getDate();i++){const b=document.createElement('div');grid.append(b);if(i<1)continue
 b.style.cssText='font:12px/18px system-ui;text-align:center;border-radius:6px;'+(i===day?'background:#e35035;color:white':'');b.textContent=i
 hit(b,i+' '+head.children[1].textContent,()=>{day=i;draw();say(new Date(2026,month,day).toLocaleDateString(locale))})}}
 hit(head.firstChild,'Previous month',()=>{month--;day=1;draw()});hit(head.lastChild,'Next month',()=>{month++;day=1;draw()})
 pick(kids(grid).slice(7),(i,n)=>{day=i+1;draw();say(new Date(2026,month,day).toLocaleDateString(locale))})},
'file-upload'(){const input=document.createElement('input');input.type='file';input.accept='.png,.jpg,.jpeg,.svg';input.hidden=true;scene.append(input)
 function choose(f){if(!f)return;if(!/\.(png|jpe?g|svg)$/i.test(f.name))return say('Choose an SVG, PNG or JPEG');first.children[1].textContent=f.name.slice(0,25);first.lastChild.textContent=Math.ceil(f.size/1024)+' KB · Local only'}
 input.onchange=()=>choose(input.files[0]);hit(first,'Choose image',()=>input.click());scene.ondragover=e=>e.preventDefault();scene.ondrop=e=>{e.preventDefault();choose(e.dataTransfer.files[0])}},
'otp-input'(){const digits=kids(first).map((el,i)=>field(el,'Digit '+(i+1),'text'));digits.forEach((el,i)=>{el.style.cssText+=';flex:none;text-align:center';el.inputMode='numeric';el.onfocus=()=>el.select();el.oninput=()=>{const code=el.value.replace(/\D/g,'').slice(0,4-i);el.value='';[...code].forEach((n,j)=>digits[i+j].value=n);digits[Math.min(i+code.length,3)].focus();if(digits.every(d=>d.value))say('Code entered')};el.onkeydown=e=>{if(e.key==='Backspace'&&!el.value)digits[i-1]?.focus()}})},
password(){const t=field(nodes()[0],'Password','password','example#72');const [top,bars,label]=kids(first.firstChild);toggle(top.lastChild,'Show password',on=>t.type=on?'text':'password');t.oninput=()=>{const n=[t.value.length>=8,/\d/.test(t.value),/[^a-z0-9]/i.test(t.value),/[A-Z]/.test(t.value)].filter(Boolean).length;kids(bars).forEach((bar,i)=>bar.style.background=i<n?'#57cf9e':'#ddd');label.textContent=['Too short','Weak','Fair','Strong','Very strong'][n]+' password'}},
'phone-input'(){const t=field(text('98765 43210'),'Phone number','tel');t.onblur=()=>say(t.value.replace(/\D/g,'').length>=7?'Number entered':'Enter at least 7 digits');step(text('+91'),['+91','+1','+44'],s=>{first.firstChild.firstChild.style.display=s==='+91'?'block':'none';first.firstChild.children[1].textContent=s;t.focus()})},
'form-validation'(){const t=field(text('alex@studio'),'Email address','email');t.oninput=()=>{const valid=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t.value);first.firstChild.lastChild.textContent=valid?'Email looks good':'Check your email';first.lastChild.textContent=valid?'Ready to continue':'Add a domain ending like .com';t.parentNode.style.outlineColor=valid?'#82ffbe':'#ff745e';t.setAttribute('aria-invalid',!valid)}}
})
