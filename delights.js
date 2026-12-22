(()=>{
add(0,'joy-orbit','Daylight switch','Flip a sun into a cratered moon inside a tiny landscape.', ['Alpine','Sunset','Lagoon'],function(root,v){
  const [sky,cloud,night,moon]=[
    ['#63bafb','#edfdff','#202958','#b8caf5'],
    ['#fd907e','#fff4d0','#492461','#edbcff'],
    ['#46d4bc','#e0fff7','#123953','#9cfff2']
  ][v]
  root.innerHTML=`<style>
  .solar{position:relative;width:184px;height:88px;border-radius:55px;display:block;margin:auto;isolation:isolate;padding:0;border:5px solid #f7f7fb;background:linear-gradient(164deg,${sky},${cloud});box-shadow:inset 1px 5px 9px #1d21564d,0 12px 24px -10px #30225477,0 2px 3px #27263922;overflow:hidden;perspective:300px}
  .solar:before,.solar:after{content:'';position:absolute;inset:0;transition:opacity .5s}
  .solar:before{opacity:0;background:radial-gradient(ellipse at 96% 130%,${moon},transparent 70%),${night}}
  .solar:after{background:linear-gradient(#ffffff34,transparent 20% 80%,#0000000e);box-shadow:inset 0 1px 6px #17294c40;border-radius:inherit}
  .solar .clouds{position:absolute;bottom:-28px;right:-14px;width:72px;height:77px;border-radius:50%;background:${cloud};box-shadow:-37px 11px ${cloud},-74px 23px ${cloud},-8px -14px #ffffff77,-47px -1px #ffffff77,-79px 10px #ffffff77;transition:transform .45s}
  .solar .stars{position:absolute;top:12px;left:18px;line-height:1;color:white;font-size:22px;opacity:0;transform:translateY(-46px);transition:all .6s}
  .solar .orb{display:block;position:absolute;inset-block-start:7px;left:7px;width:64px;height:64px;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.25,.98,.34,1.13)}
  .solar .orb i{position:absolute;inset:0;border-radius:50%;backface-visibility:hidden;background:radial-gradient(circle at 31% 18%,#fff9ad,#ffdc42 44%,#ffa40e 87%);box-shadow:inset 1px 3px 4px #fff8,0 4px 7px #1d173b42,0 0 0 17px #ffffff33,0 0 0 34px #ffffff25,0 0 0 51px #fff2}
  .solar .orb i+i{transform:rotateY(180deg);background:radial-gradient(circle at 68% 23%,#54609c47 7%,transparent 8%),radial-gradient(circle at 28% 49%,#54609c55 15%,transparent 16%),radial-gradient(circle at 65% 71%,#54609c4d 10%,transparent 11%),radial-gradient(circle at 31% 18%,white,${moon})}
  .solar:dir(rtl){scale:-1 1}
  .solar[aria-checked=true] .orb{transform:translateX(96px) rotateY(180deg)}
  .solar[aria-checked=true] .stars,.solar[aria-checked=true]:before{opacity:1;transform:none}
  .solar[aria-checked=true] .clouds{transform:translateY(85px)}
  </style>
  <button class="solar" role="switch" aria-label="Night scene" aria-checked="false"><span class="stars" aria-hidden="true">·  ✦　˙<br>✧　⋆</span><span class="clouds"></span><span class="orb"><i></i><i></i></span></button>`
  const b=root.querySelector('button')
  b.onclick=()=>b.setAttribute('aria-checked',String(b.getAttribute('aria-checked')!=='true'))
},[],'Press Space or Enter to switch the illustrated scene. The surrounding page theme stays unchanged.')
Object.assign(items.at(-1),{type:'Motion',key:'microinteraction 3D flip switch toggle light dark sun night moon',genre:'Interactions',interactive:true})

add(0,'joy-inbox','Notification stack','Expand a layered inbox into a list of updates.', ['Studio','Social','Travel'],function(root,v){
  const notes=[
   [['✦','New comment','Love the new palette.'],['↑','Upload complete','All 12 files are ready.'],['✓','Invite accepted','Ari joined your studio.']],
   [['♥','New reactions','8 people liked your post.'],['@','New mention','Lea tagged you in a story.'],['+','New follower','Mia followed you.']],
   [['✈','Ready for takeoff','Your gate is now open.'],['☼','Clear skies','A sunny landing awaits.'],['✓','Stay confirmed','Your room is ready.']]
  ][v]
  root.innerHTML=`<style>
    .notes{margin:auto;width:min(100%,262px);position:relative;display:grid;gap:9px;padding-block-end:20px}
    .notes>.notice{display:grid;gap:8px;grid-template-columns:42px 1fr auto;align-items:center;border-radius:19px;padding:12px;text-align:start;background:var(--paper);border-color:#8180912a;box-shadow:0 4px 7px #200d5412,0 12px 24px -10px #2b096435}
    .notes>button span:nth-child(2){font-size:.9rem;font-weight:680;line-height:1.4}
    .notes small{display:block;font-size:.79rem;font-weight:450}
    .notes .medal{border-radius:14px;height:42px;display:grid;place-items:center;font-size:25px;color:white;background:linear-gradient(145deg,#c8afff,#774aff 60%,#4909d8);box-shadow:inset 0 2px 3px #ffffff88,0 4px 8px #8530ff33}
    .notes .more{transition:transform .45s}
    .notes [aria-expanded=true] .more{transform:rotate(180deg)}
    .notes [aria-expanded=false]~.notice{position:absolute;inset:0 0 20px;width:100%;transform:translateY(calc(11px * var(--i))) scale(calc(1 - .07 * var(--i)));pointer-events:none;overflow:hidden}
    .notes .notice:nth-child(2) .medal{background:linear-gradient(145deg,#ffaf93,#fd4089)}
    .notes .notice:nth-child(3) .medal{background:linear-gradient(145deg,#61ebff,#2867d3)}
    .notes .notice[aria-hidden=true]>*{visibility:hidden}
  </style><div class="notes">${notes.map(([icon,title,detail],i)=>`<${i?"div":"button"} class="notice" style="z-index:${3-i};--i:${i}" ${i?'aria-hidden="true"':'aria-expanded="false"'}><span class="medal" aria-hidden="true">${icon}</span><span>${title}<small>${detail}</small></span>${!i?'<span class="more">⌄</span>':''}</${i?'div':'button'}>`).join('')}</div>`
  const els=[...root.querySelectorAll('.notice')],first=els[0]
  first.onclick=()=>{
    const old=els.map(b=>b.getBoundingClientRect())
    const show=first.getAttribute('aria-expanded')==='false'
    first.setAttribute('aria-expanded',String(show))
    first.setAttribute('title',show?'Collapse notifications':'Show all notifications')
    els.forEach((b,i)=>{
      if(i)b.setAttribute('aria-hidden',String(!show))
      const rect=b.getBoundingClientRect()
      if(!matchMedia('(prefers-reduced-motion:reduce)').matches)b.animate([{translate:'0 '+(old[i].y-rect.y)+'px',scale:old[i].width/rect.width},{translate:'0 0',scale:1}],{duration:420+i*75,easing:'cubic-bezier(.17,.92,.27,1.08)'})
    })
  }
},[],'Toggle the top notification to inspect the sample updates. No messages are sent.')
Object.assign(items.at(-1),{type:'Motion',key:'microinteraction stack toast expand notification messages',genre:'Interactions',interactive:true})

add(0,'joy-reaction','Reaction dock','Magnify reactions and send a floating emoji above the dock.', ['Mood','Studio','Wildlife'],function(root,v){
  const faces=[
    [['🔥','Fire'],['😍','Love'],['😂','Funny'],['🥹','Touched'],['👏','Applause']],
    [['🎨','Art'],['💡','Idea'],['✨','Magic'],['🎯','Spot on'],['🚀','Launch']],
    [['🐼','Panda'],['🐯','Tiger'],['🐸','Frog'],['🦁','Lion'],['🦊','Fox']]
  ][v]
  root.innerHTML=`<style>
    .dock{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;padding:8px;width:fit-content;background:var(--paper);box-shadow:0 13px 26px -7px #31256b29,inset 0 0 0 1px #7b7a9326,0 2px 3px #25103912;border-radius:38px;margin:auto}
    .dock button{background:none;border:0;position:relative;border-radius:50%;width:46px;height:46px;padding:0;font-size:29px;line-height:1}
    .dock button span{display:block;transition:transform .3s cubic-bezier(.22,1.72,.44,1);filter:drop-shadow(0 3px 2px #3a221124)}
    .dock button:is(:hover,:focus-visible) span{transform:translateY(-15px) scale(1.55)}
    .dock button:has(+ :is(:hover,:focus-visible)) span,.dock button:is(:hover,:focus-visible)+button span{transform:translateY(-4px) scale(1.15)}
    .dock [aria-pressed=true]{background:var(--soft)}
    .dock [aria-pressed=true]:after{content:"";position:absolute;bottom:-5px;left:calc(50% - 3px);background:var(--accent);width:6px;height:6px;border-radius:50%}
  </style><div class="dock" role="group" aria-label="Reactions">${faces.map(([symbol,label])=>`<button aria-label="${label}" aria-pressed="false"><span aria-hidden="true">${symbol}</span></button>`).join('')}</div>`
  const all=[...root.querySelectorAll('button')]
  all.forEach(b=>{
    b.onclick=()=>{
      const select=b.getAttribute('aria-pressed')!=='true'
      all.forEach(el=>el.setAttribute('aria-pressed',String(el===b&&select)))
      if(!select||matchMedia('(prefers-reduced-motion:reduce)').matches)return
      const float=b.firstChild.cloneNode(true)
      float.style.cssText='position:absolute;inset:0;display:grid;place-items:center;pointer-events:none'
      b.appendChild(float)
      float.animate([{transform:'translateY(-10px) scale(.6)'},{transform:'translateY(-45px) rotate(15deg)',opacity:1},{transform:'translateY(-75px) scale(1.35) rotate(-20deg)',opacity:0}],{duration:670,easing:'ease-out'}).onfinish=()=>float.remove()
    }
  })
},[],'Hover or focus to enlarge an emoji. Select it again to clear the reaction.')
Object.assign(items.at(-1),{type:'Motion',key:'microinteraction emoji reaction dock hover magnify scale',genre:'Interactions',interactive:true})
add(0,'joy-wave','Waveform scrubber','Scrub or play a short visual waveform with a travelling pulse.', ['Citrus','Lilac','Sky'],function(root,v,locale){
  const tone=['#ddff69','#c9b2ff','#82e8ff'][v]
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
  root.innerHTML=`<style>
    .wave{margin:auto;width:min(100%,268px);background:linear-gradient(145deg,#34333e,#16151c 72%);border-radius:23px;padding:17px;box-shadow:0 14px 23px -10px #211b4650;color:white;--tone:${tone}}
    .wave .bars{display:flex;align-items:center;justify-content:space-between;height:52px;position:relative}
    .bars input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:ew-resize;margin:0;z-index:1}
    .bars:focus-within{outline:2px solid var(--tone);outline-offset:3px}
    .bars i{background:#777383;width:1.15%;border-radius:5px;transition:transform .16s,background .16s}
    .wave button{border-radius:50%;background:var(--tone);color:#121219;width:44px;font-size:1rem;padding:0;border:none}
    .wave output{margin-inline-start:auto;font-variant-numeric:tabular-nums;font-size:.875rem;color:var(--tone)}
  </style><div class="wave"><div class="bars"><input type="range" min="0" max="30" step=".1" value="12" aria-label="Position">${Array.from({length:50},(_,i)=>'<i style="height:'+(8+23*Math.abs(Math.sin(i*.5+v))+34*Math.abs(Math.sin(i*.14))+16*Math.cos(i*2.4))+'%"></i>').join('')}</div>
  <div class="row" style="margin-top:12px"><button aria-label="Play">▶</button><strong>${['Echo','Velvet','Drift'][v]}</strong><output aria-live="off"></output></div></div>`
  const b=root.querySelector('button'),range=root.querySelector('input'),bars=root.querySelectorAll('i'),out=root.querySelector('output')
  let timer
  const fmt=new Intl.NumberFormat(locale,{minimumIntegerDigits:2,maximumFractionDigits:0})
  function paint(){
    const t=range.valueAsNumber
    bars.forEach((bar,i)=>{
      bar.style.background=i<t/30*50?tone:''
      if(!reduce)bar.style.transform='scaleY('+(1+.35*Math.max(0,1-Math.abs(i-t/30*50)/3))+')'
    })
    out.textContent='0:'+fmt.format(Math.floor(t))+' / 0:'+fmt.format(30)
    range.setAttribute('aria-valuetext',t.toLocaleString(locale)+' seconds')
  }
  function pause(){clearInterval(timer);timer=null;b.textContent='▶';b.setAttribute('aria-label','Play')}
  b.onclick=()=>{
    if(timer)return pause()
    if(range.valueAsNumber>=30)range.value=0
    b.textContent='Ⅱ';b.setAttribute('aria-label','Pause')
    timer=setInterval(()=>{range.stepUp();paint();if(range.valueAsNumber>=30)pause()},100)
  }
  range.oninput=paint;paint();return pause
},[],'Visual timer only. Drag the waveform or use the arrow keys to seek. No audio is loaded.')
Object.assign(items.at(-1),{type:'Motion',key:'microinteraction wave player seek range scrubber slider animated sound',genre:'Interactions',interactive:true})

add(0,'joy-plane','Paper plane','Launch a folded plane with a spring-loaded send button.', ['Azure','Punch','Violet'],function(root,v){
  const [a,b,c]=[['#66c4ff','#2465e8','#103990'],['#ff7f9e','#e02956','#970d34'],['#cd91ff','#8646ee','#4c1e93']][v]
  root.innerHTML=`<style>
    .launch{display:flex;align-items:center;justify-content:center;gap:.7rem;margin:auto;position:relative;background:linear-gradient(173deg,${a} -35%,${b} 58%,${c} 150%);box-shadow:inset 0 2px 2px #ffffff88,inset 0 -2px 2px #0001,0 5px ${c},0 12px 22px -8px ${b};color:white;border:none;border-radius:18px;font-weight:720;padding:14px 25px;min-width:min(100%,168px);letter-spacing:-.02em}
    .launch:active:not(:disabled){transform:translateY(4px);box-shadow:0 1px ${c}}
    .launch svg{filter:drop-shadow(0px 3px 3px #0003);transition:transform .35s}
    .launch:hover svg{transform:rotate(10deg) translateX(4px)}
  </style><button class="launch"><svg width="26" height="26" viewBox="0 0 30 30" aria-hidden="true"><path fill="#fff" d="M1 11 29 1 20 29 12 18Z"/><path fill="#becbfa" d="M10 16 29 1 13 19 10 26Z"/><path fill="#909be2" d="M10 26 13 19 16 22Z"/></svg><span>Send it</span></button><span role="status" class="sr"></span>`
  const button=root.querySelector('button'),plane=root.querySelector('svg'),text=root.querySelector('.launch span'),status=root.querySelector('[role=status]')
  let timer
  button.onclick=()=>{
    if(timer)return
    const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
    if(!reduced)plane.animate([{transform:'none'},{transform:'translate(-8px,6px) rotate(-10deg)',offset:.2},{transform:'translate(75px,-70px) scale(.65)',opacity:0,offset:.55},{transform:'translate(-48px,32px) scale(.35)',opacity:0,offset:.56},{transform:'none',opacity:1}],{duration:810,easing:'ease-in-out'})
    button.setAttribute('aria-disabled','true')
    text.textContent='Sent ✓';status.textContent='Demo sent'
    timer=setTimeout(()=>{button.removeAttribute('aria-disabled');text.textContent='Send it';status.textContent='';timer=null},1450)
  }
  return ()=>clearTimeout(timer)
},[],'The send action is simulated. Repeated presses are ignored while the plane is in flight.')
Object.assign(items.at(-1),{type:'Motion',key:'microinteraction send submit button paper plane spring',genre:'Interactions',interactive:true})

add(0,'joy-swatches','Swatch fan','Bring a color sample to the front of a fanned deck.', ['Sorbet','Dusk','Forest'],function(root,v){
  const palette=[['#ff755d','#ffaf43','#ffe682','#a5d8fc','#bb9aff'],['#463588','#7458db','#b774eb','#fc80ae','#ffd5a4'],['#095848','#07967a','#88d774','#e1e998','#ffd460']][v]
  root.innerHTML=`<style>
    .fan{position:relative;width:min(100%,260px);height:146px;margin:auto}
    .fan button{position:absolute;width:62px;height:98px;top:14px;left:calc(50% - 31px);transform-origin:50% 100%;border-radius:13px;box-shadow:0 4px 12px #130f2726,inset 0 0 1px #0004;border:4px solid white;background:var(--t);transition:transform .48s cubic-bezier(.22,1.4,.32,1);transform:translateX(calc(var(--i) * 32px)) rotate(calc(var(--i) * 14deg))}
    .fan button:is([aria-pressed=true],:focus-visible,:hover){z-index:3;transform:translate(calc(var(--i) * 32px),-11px) rotate(calc(var(--i) * 7deg))}
    .fan button:is(:hover,:focus-visible){z-index:4}
    .fan button[aria-pressed=true]:after{content:'✓';color:#1a1621;background:white;border-radius:50%;display:grid;place-items:center;width:24px;height:24px;margin:auto;font-size:16px}
    .fan output{position:absolute;width:100%;bottom:0;text-align:center;font-size:.88rem;font-weight:650;letter-spacing:.04em}
    .fan:dir(rtl) button{left:auto;right:calc(50% - 31px)}
    .fan output{left:0}
  </style><div class="fan" role="group" aria-label="Swatches">${palette.map((color,i)=>`<button style="--t:${color};--i:${(i-2)*(getComputedStyle(root).direction==='rtl'?-1:1)}" aria-pressed="${i===2}" aria-label="${color}"></button>`).join('')}<output dir="ltr">${palette[2].toUpperCase()}</output></div>`
  const buttons=root.querySelectorAll('button')
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
    root.querySelector('output').textContent=palette[i].toUpperCase()
  })
},[],'Select a swatch with a pointer or focus it and press Space to reveal its hex value.')
Object.assign(items.at(-1),{type:'Motion',key:'microinteraction colors fan swatches hex palette hover',genre:'Interactions',interactive:true})
})()
