;(()=>{
const original=thumb
const draw=new Map()
const S=(id,bg,html)=>draw.set(id,`<div class="thumb spec spec-${id}" aria-hidden="true" style="background:${bg}"><odd-scene>${html}</odd-scene></div>`)
const tag=(text,css='',fx='',name='div')=>`<${name} style="${css}"${fx?' data-fx="'+fx+'"':''}>${text}</${name}>`
const T=(s,size=14,weight=600,css='',fx='')=>tag(s,`font-size:${size}px;font-weight:${weight};letter-spacing:-.03em;${css}`,fx)
const tiny=(s,css='')=>tag(s,'font:600 10px/1.4 Consolas,monospace;text-transform:uppercase;letter-spacing:.075em;'+css)
const row=(s,g=9,css='',fx='')=>tag(s,`display:flex;gap:${g}px;align-items:center;${css}`,fx)
const col=(s,g=9,css='',fx='')=>tag(s,`display:flex;flex-direction:column;gap:${g}px;${css}`,fx)
const apart=(s,g=9,css='',fx='')=>row(s,g,'justify-content:space-between;'+css,fx)
const layer=(x,y,s,css='',fx='')=>tag(s,`position:absolute;left:${x}px;top:${y}px;${css}`,fx)
const paper=(s,w=240,css='',fx='')=>tag(s,`position:relative;width:${w}px;padding:17px;border-radius:18px;background:#fff;color:#191921;box-shadow:0 12px 24px #12182721,0 2px 4px #1218270e;${css}`,fx)
const dark='background:#18191fff;color:#f9f9ff;border:1px solid #ffffff18;'
const glass='background:#17202ba8;border:1px solid #ffffff66;color:white;backdrop-filter:blur(12px);'
const icon=(key,size=18,fx='')=>tag(`<svg viewBox="0 0 24 24" width="${size}" height="${size}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none">${sceneIcons[key]||symbols[key]||symbols.box}</svg>`,'display:grid;place-items:center;flex:none',fx)
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const box=(w,h,bg,r=5,css='',fx='')=>tag('',`width:${w}px;height:${h}px;background:${bg};border-radius:${r}px;flex:none;${css}`,fx)
const chip=(s,bg='#1c1c24',c='white',css='',fx='')=>tag(s,`display:inline-flex;justify-content:center;align-items:center;gap:7px;border-radius:40px;background:${bg};color:${c};padding:8px 13px;font-size:13px;font-weight:600;${css}`,fx)
const photo=(n,w,h,r=12,css='',fx='')=>tag('',`width:${w}px;height:${h}px;position:relative;overflow:hidden;border-radius:${r}px;flex:none;${css}`,fx,'figure').replace('</figure>',`<i style="position:absolute;inset:-1px;background:url(cards.jpg) ${(n%3)*50}% ${Math.floor(n/3)*50}% / 305% 305%"></i></figure>`)
const bgPic=n=>tag('',`position:absolute;inset:0;background:url(cards.jpg) ${(n%3)*50}% ${Math.floor(n/3)*50}% / 305% 305%;z-index:-2`,'','figure')
const face=(n=1,d=34,fx='')=>tag(`<i style="background:url(cards.jpg) ${(n%3)*50}% ${Math.floor(n/3)*50}% / 450% 304%;position:absolute;inset:0"></i>`,`position:relative;width:${d}px;height:${d}px;border-radius:50%;overflow:hidden;flex:none`,fx)
const pointer=(x,y,color='#4236da')=>layer(x,y,'<svg width="25" height="27" viewBox="0 0 25 27"><path d="M2 2L22 16 12 17 8 25Z" stroke="white" stroke-width="1.7" fill="'+color+'"/></svg>','filter:drop-shadow(1px 3px 3px #0003);z-index:5','cursor')
const ink='#171821',milk='#fffdf5',lime='#dcfa64',orange='#ff673f',blue='#3e4fff',lilac='#b0a5ff',pink='#ffa9cf',mint='#9febd4'
const dots=(c='#ddd9fb')=>`radial-gradient(#18163520 1px,transparent 1px) 0 0 / 14px 14px,${c}`
const grid=c=>`linear-gradient(#ffffff12 1px,transparent 1px) 0 0/22px 22px,linear-gradient(90deg,#ffffff12 1px,transparent 1px) 0 0/22px 22px,${c}`
const line=(w=130,c='#e5e6ef',h=7)=>box(w,h,c,8)
const hr=tag('','height:1px;background:#84849733;margin:2px 0')
const trace=(d,c,w=246,h=72)=>`<svg viewBox="0 0 246 72" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><path pathLength="1" data-fx="trace" d="${d}"/></svg>`
const check=icon('check',15,'pop')
const stroke='border:1px solid #22233922;'
const list=(a,fn)=>a.map(fn).join('')
const section=(s,css='')=>col(s,10,css)
const key=(s)=>chip(s,'#f2f2f6',ink,'border-radius:6px;padding:4px 7px;box-shadow:0 2px #cacbd1;font:600 11px monospace')
const progress=(p,c=blue,w=180)=>tag(box(w*p,8,c,10,'transform-origin:left','grow'),`width:${w}px;height:8px;border-radius:9px;background:#88899d33`)
const pad='padding:12px 18px;font-size:16px;'
const big='font-size:17px;letter-spacing:-.04em;'
const mono='font-family:Consolas,monospace;'
const serif='font-family:Georgia,serif;font-weight:400;letter-spacing:-.055em;'
const on='#245641'
const tiles=(arr,css='')=>list(arr,(c,i)=>box(56,70,c,10,css,'up'))
// Foundations
S('color','#f1e9de',row(list(['#312948','#7556dc','#ff653b','#ffbed0','#bddac4'],(c,i)=>tag(tiny(c),`background:${c};color:${i<2?'white':ink};border:3px solid white;box-shadow:0 6px 14px #32212d33;border-radius:9px;width:71px;height:112px;padding:6px;display:flex;align-items:end;margin-left:-17px;transform-origin:bottom;rotate:${(i-2)*8}deg;translate:0 ${Math.abs(i-2)*4}px`,'fan')),0,'margin-left:15px'))
S('typography','#f3cee6',apart(T('Ag',110,400,serif+'line-height:1;color:#471530','tilt')+col(tiny('Georgia')+T('Regular<br><i>Italic</i><br><b>Bold</b>',21,400,serif,'wipe'),8),24,'color:#451932'))
S('spacing',grid('#272539'),col(list([8,16,32,64],v=>row(tiny(v+' px','width:40px')+box(v*3,19,lilac,3,'transform-origin:left','grow')+line(1,'#cabfff',24),9)),7,'width:251px;color:#eeeaff'))
S('radius','#fee97c',row(list([0,12,32],r=>col(box(70,70,ink,r,'','corner')+tiny(r+' px'),12,'align-items:center')),16,'color:#151515'))
S('shadow','#cbd7e3',many(3,i=>layer(73+54*i,48+11*i,box(88,84,'linear-gradient(145deg,#fff,#e0e7ed)',18,`box-shadow:${5+i*6}px ${7+i*7}px ${10+9*i}px #31405d55;transform:skewY(-18deg)`),'','float')))
S('motion','#171c20',trace('M3 68 C 125 68 53 3 241 4',lime)+many(6,i=>layer(45+42*i,[155,140,91,65,59,58][i],box(14,14,lime,20),'opacity:'+(i+1)/6,'pop'))+layer(52,29,tiny('ease-out','color:white')))
// Inputs
S('text-input',dots('#c5cfef'),paper(col(T('Work email',13)+row(icon('mail',18)+T('maya@studio.co',15,500,'','type')+box(2,19,blue,0,'','blink'),7,'height:43px;padding-inline:10px;border:2px solid #5360e8;border-radius:9px;box-shadow:0 0 0 3px #576cff22'),8),250)+pointer(252,127))
S('textarea','#e9cf94',paper(col(tiny('Notes   /   03')+T('Pick up fresh flowers<br>on the way home.',18,500,serif,'wipe')+apart(icon('paperclip',15)+tiny('38 / 240'))),215,'background:#fff8bf;rotate:-4deg;border-radius:3px')+layer(222,32,icon('pencil',39,'tilt'),'color:#463410'))
S('select','#b3d6cc',paper(col(apart(T('Choose a city')+icon('chevron-up'))+hr+T('Lisbon',14,450)+apart(T('Tokyo')+check,8,'background:#ccf5da;padding:7px;border-radius:8px','wipe')+T('Paris',14,450),6),180,'','drop')+pointer(211,111,on))
S('combobox',grid('#1d2532'),col(paper(row(icon('search')+T('San',17,500,'','type')),222,'padding:11px 15px;border-radius:12px')+paper(col(['San Francisco','San Diego','San José'].map((s,i)=>row(icon('map-pin',15)+T(s,13,500),10,'color:'+(i?'#666878':blue),'right')).join('')),222,'padding:11px 15px;border-radius:12px'),6))
S('multi-select','#f2d5ed',paper(col(tiny('Your interests')+row(list(['Film','Music','Art','Travel'],(s,i)=>chip(s+icon('x',12),[pink,mint,lilac,'#ffce73'][i],ink,'','pop')),6,'flex-wrap:wrap')),224))
S('checkbox','#e2f1b8',paper(col(['Sketches','Wireframes','Prototype'].map((n,i)=>row(tag(i<2?check:'',`border:1px solid #73776e;width:20px;height:20px;border-radius:6px;display:grid;place-items:center;background:${i<2?lime:'transparent'};color:black`,'pop')+T(n,16,500,i<2?'text-decoration:line-through;color:#c7c7cb':''),11)).join(''),15),200,dark))
S('radio','#677be2',col(['Standard','Express'].map((n,i)=>paper(apart(row(box(19,19,i?blue:'#fff',20,`border:2px solid ${i?blue:'#c3c3c3'};box-shadow:inset 0 0 0 3px white`,'pop')+T(n))+tiny(i?'$12':'Free')),212,i?'outline:3px solid #becaff;':'opacity:.8','right')).join(''),10))
S('toggle','#f4d1a9',row(box(54,54,milk,40,'box-shadow:0 5px 10px #75300655','switch')+tiny('ON','color:white;position:absolute;left:23px;font-size:15px'),0,'width:132px;padding:7px;border-radius:60px;justify-content:end;background:#ed5529;position:relative;box-shadow:inset 1px 3px 7px #68240070,0 2px 0 #fff6')+pointer(215,104,ink))
S('slider','#282335',col(chip('75%',lilac,ink,'margin-left:145px;border-radius:9px;','rise')+tag(progress(.75,lilac,230)+layer(162,-6,box(21,21,'white',21),'','scrub'),'position:relative')+apart(tiny('00')+tiny('100')),14,'color:#aaa1ce'))
S('date-picker','#f0a99c',paper(col(apart(icon('chevron-left',14)+T('June 2026')+icon('chevron-right',14))+row(list(['M','T','W','T','F','S','S',1,2,3,4,5,6,7,8,9,10,11,12,13,14],n=>T(n,12,550,'width:26px;height:26px;display:grid;place-items:center;'+(n===11?'background:#e35035;color:white;border-radius:50%':''),n===11?'pop':'')),3,'flex-wrap:wrap'),9),234,'padding:16px 17px'))
S('file-upload',dots('#cee3ff'),col(icon('cloud-upload',38,'float')+T('Drop files here',16)+T('SVG, JPG or PNG',11,450),6,'align-items:center;justify-content:center;color:#274278;background:#ffffff63;width:231px;height:127px;border-radius:14px;outline:2px dashed #5672a1')+layer(228,39,photo(0,52,42,5,'border:3px solid white;rotate:15deg'),'','drop'))
S('otp-input','#201e24',row(list(['2','8','4','6'],n=>T(n,30,550,'display:grid;place-items:center;width:50px;height:63px;border-radius:11px;background:#343238;color:#fff;box-shadow:0 2px 0 #000;'+mono,'flip')),8))
S('password','#c3baed',paper(col(apart(row(icon('lock')+T('••••••••••',16,550,'letter-spacing:.1em'))+icon('eye',16))+row(many(4,i=>box(44,6,'#57cf9e',4,'transform-origin:left','grow')),6)+T('Strong password',12,600,'color:#23674f'),13),234))
S('phone-input','#e2e2d7',paper(row(tag('','width:25px;height:17px;background:linear-gradient(#fa8c36 33%,white 33% 66%,#28a463 66%);border-radius:3px')+T('+91')+icon('chevron-down',14)+box(1,24,'#dadada')+T('98765 43210',16,500,mono,'type')),245,'border-radius:12px'))
S('form-validation','#35272c',col(row(icon('circle-alert')+T('Check your email'))+paper(T('alex@studio',16,500),225,'padding:12px;border-radius:8px;outline:2px solid #ff745e','shake')+T('Add a domain ending like .com',12,500),10,'color:#ffc3b0'))
window.specKit={draw,S,tag,T,tiny,row,col,apart,layer,paper,dark,glass,icon,many,box,chip,photo,bgPic,face,pointer,ink,milk,lime,orange,blue,lilac,pink,mint,dots,grid,line,hr,trace,check,stroke,list,section,key,progress,pad,big,mono,serif,on}
thumb=x=>draw.get(x.id)||original(x)
})()
