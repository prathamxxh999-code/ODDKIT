// Oddkit original motion studies · MIT
;(() => {
add(0,'kin-pulse','Pulse press','A condensed wordmark pulses between offset outline impressions.', ['Acid','Ink','Chili'],function(root,variant){
  const [paper,ink,word]=[['#c6ff32','#162008','PULSE'],['#17151e','#f6eafc','TEMPO'],['#fc462b','#20181a','NOISE']][variant]
  const stage=root.parentElement
  if(stage.matches('main,.kit-stage'))stage.style.padding='0'
  root.style.cssText='max-width:none;width:100%;'+(stage.matches('.kit-stage')?'aspect-ratio:8/5':'height:100dvh')
  root.innerHTML=`<svg role="img" aria-label="${word} repeated in blackletter-inspired block impressions" dir="ltr" viewBox="0 0 720 450" style="display:block;background:${paper};height:100%;width:100%">
    <g transform="translate(360,225) skewX(-9) scale(1,1.38)">
    ${[-3,3,-2,2,-1,1,0].map(i=>`<g transform="translate(${i*4},${i*39})">
      <text style="font:900 148px 'Arial Black',Arial,sans-serif;letter-spacing:-.05em" textLength="562" lengthAdjust="spacingAndGlyphs" text-anchor="middle" y="53" fill="${i?paper:ink}" stroke="${ink}" stroke-width="${i?2:5}">${word}</text></g>`).join('')}
    </g></svg>`
  const svg=root.querySelector('svg'), stack=svg.firstElementChild
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const motions=Array.from(svg.querySelectorAll('text'),(el,i)=>{
    const layer=[-3,3,-2,2,-1,1,0][i]
    el.style.transformOrigin='0 0'
    return el.animate([
      {transform:`translate(${layer*7}px,${layer*5}px) scaleY(.94)`},
      {transform:`translate(${-layer*10}px,${-layer*8}px) scaleY(1.1)`},
      {transform:`translate(${layer*7}px,${layer*5}px) scaleY(.94)`}
    ],{duration:3100,delay:-i*85,easing:'ease-in-out',iterations:Infinity})
  })
  const sync=()=>motions.forEach(a=>reduce.matches?a.pause():a.play())
  sync();reduce.addEventListener('change',sync)
  svg.onpointermove=e=>{
    if(reduce.matches)return
    const r=svg.getBoundingClientRect()
    stack.setAttribute('transform',`translate(360,225) skewX(${-9+18*((e.clientX-r.left)/r.width-.5)}) scale(1,1.38)`)
  }
  svg.onpointerleave=()=>stack.setAttribute('transform','translate(360,225) skewX(-9) scale(1,1.38)')
  return ()=>{motions.forEach(a=>a.cancel());reduce.removeEventListener('change',sync)}
},[],'Shift the pointer sideways to change the slant. Reduced motion holds the impressions still.')
Object.assign(items.at(-1),{type:'Motion',key:'kinetic typography poster text compressed outline pulse press repeat slant',genre:'Typography',interactive:true})

add(0,'kin-stamp','Round trip','A rotating circular wordmark frames a counter-rotating geometric flower.', ['Candy','Sesame','Lagoon'],function(root,variant){
  const [paper,ink,petal,pip,word]=[
    ['#fdaace','#701233','#f54527','#ffe648','ROUND TRIP'],
    ['#ffdb58','#151815','#171914','#fff9ed','GOOD DAYS'],
    ['#133134','#c2ffda','#92e9f2','#108870','SLOW DOWN']
  ][variant]
  const stage=root.parentElement
  if(stage.matches('main,.kit-stage'))stage.style.padding='0'
  root.style.cssText='max-width:none;width:100%;'+(stage.matches('.kit-stage')?'aspect-ratio:8/5':'height:100dvh')
  const letters=(word+' ✳ ').repeat(2).split('')
  const n=[9,12,6][variant]
  root.innerHTML=`<svg role="img" aria-label="${word} flower seal" viewBox="0 0 720 450" dir="ltr" style="display:block;background:${paper};height:100%;width:100%">
    <g transform="translate(360 225)">
      <g class="seal" style="font:900 54px 'Arial Black',Arial,sans-serif;fill:${ink}" text-anchor="middle">
        ${letters.map((l,i)=>`<text transform="rotate(${i*360/letters.length})" y="-155">${l}</text>`).join('')}
      </g>
      <g class="flower" fill="${petal}">${Array.from({length:n},(_,i)=>`<ellipse transform="rotate(${i*360/n})" cx="0" cy="-69" rx="${[36,24,48][variant]}" ry="65"/>`).join('')}</g>
      <circle r="46" fill="${pip}"/>
      <g class="face"><ellipse cx="-14" cy="-9" rx="4.5" ry="10"/><ellipse cx="14" cy="-9" rx="4.5" ry="10"/><path d="M-22 8Q0 36 22 8" stroke="black" stroke-width="5" stroke-linecap="round" fill="none"/></g>
    </g></svg>`
  const svg=root.querySelector('svg'),face=root.querySelector('.face')
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const motions=['.seal','.flower'].map((s,i)=>root.querySelector(s).animate([{transform:'rotate(0deg)'},{transform:'rotate('+(i?'-':'')+'360deg)'}],{duration:i?18000:24000,iterations:Infinity}))
  const sync=()=>motions.forEach(a=>reduce.matches?a.pause():a.play())
  sync();reduce.addEventListener('change',sync)
  svg.onpointermove=e=>{
    if(reduce.matches)return
    const r=svg.getBoundingClientRect()
    face.setAttribute('transform',`translate(${((e.clientX-r.left)/r.width-.5)*14} ${((e.clientY-r.top)/r.height-.5)*14})`)
  }
  svg.onpointerleave=()=>face.removeAttribute('transform')
  return ()=>{motions.forEach(a=>a.cancel());reduce.removeEventListener('change',sync)}
},[],'The face follows your pointer. The lettering, petals and face stay still when reduced motion is on.')
Object.assign(items.at(-1),{type:'Motion',key:'kinetic typography rotating seal badge smiley flower text circular sticker',genre:'Typography',interactive:true})

add(0,'kin-swell','Swell','Overlapping serif impressions build a flowing dimensional headline.', ['Dusk','Poolside','Wild berry'],function(root,variant){
  const [paper,word,colors]=[
    ['#251546','Swell',['#6b44c3','#c75fec','#fa4b88','#ff6f60','#ffc75d','#fff0bc']],
    ['#053542','Drift',['#056a73','#0e9187','#0bb989','#53dbab','#aee68a','#fffbe7']],
    ['#58122e','Fleur',['#911749','#c32a50','#f23e5d','#ff828f','#feb29c','#feeed1']]
  ][variant]
  const stage=root.parentElement
  if(stage.matches('main,.kit-stage'))stage.style.padding='0'
  root.style.cssText='max-width:none;width:100%;'+(stage.matches('.kit-stage')?'aspect-ratio:8/5':'height:100dvh')
  const shine='M0-36Q2-3 25 0Q2 3 0 36Q-2 3-25 0Q-2-3 0-36'
  root.innerHTML=`<svg role="img" aria-label="${word} in cascading ribbons of color" viewBox="0 0 720 450" dir="ltr" style="display:block;width:100%;height:100%;background:${paper}">
    <g transform="translate(360 225)">
      <g class="tilt" transform="rotate(-10)">
        ${colors.map((color,i)=>`<text transform="translate(${15-i*6},${43-i*17})" y="71" text-anchor="middle" textLength="519" lengthAdjust="spacingAndGlyphs" style="font:italic bold 240px Georgia,'Times New Roman',serif;letter-spacing:-.06em;fill:${color};stroke:${color};stroke-width:3px">${word}</text>`).join('')}
      </g>
      <g fill="${colors.at(-1)}">${[[-263,-98,1],[-213,-133,.5],[216,108,1.2],[266,65,.6]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="${shine}"/></g>`).join('')}</g>
    </g></svg>`
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),svg=root.querySelector('svg')
  const motions=Array.from(svg.querySelectorAll('text'),(t,i)=>{
    const delta=2.5-i
    return t.animate([0,1,0,-1,0].map(n=>({transform:`translate(${delta*(6+n*12)}px,${delta*(16+n*4)}px)`})),{duration:4800,easing:'ease-in-out',iterations:Infinity})
  })
  svg.querySelectorAll('path').forEach((p,i)=>motions.push(p.animate([{transform:'scale(.55)'},{transform:'scale(1.15)'},{transform:'scale(.55)'}],{duration:2200,delay:-i*600,easing:'ease-in-out',iterations:Infinity})))
  const sync=()=>motions.forEach(a=>reduce.matches?a.pause():a.play())
  sync();reduce.addEventListener('change',sync)
  const tilt=root.querySelector('.tilt')
  svg.onpointermove=e=>{
    if(reduce.matches)return
    const r=svg.getBoundingClientRect()
    tilt.setAttribute('transform',`rotate(${-17+14*(e.clientX-r.left)/r.width})`)
  }
  svg.onpointerleave=()=>tilt.setAttribute('transform','rotate(-10)')
  return ()=>{motions.forEach(a=>a.cancel());reduce.removeEventListener('change',sync)}
},[],'Move across the artwork to tilt the word. Reduced motion displays a still composition.')
Object.assign(items.at(-1),{type:'Motion',key:'kinetic typography serif retro text lettering rainbow headline trail layers',genre:'Typography',interactive:true})

add(0,'kin-coil','Coil','Offset contours fold into an optical tunnel with a movable center.', ['Electric','Solar','After hours'],function(root,variant){
  const [paper,ink,core]=[['#241fc4','#b7e8ff','#ff6637'],['#ff5d1c','#371212','#fff69b'],['#14121f','#d68cff','#c4ff4c']][variant]
  const stage=root.parentElement
  if(stage.matches('main,.kit-stage'))stage.style.padding='0'
  root.style.cssText='max-width:none;width:100%;'+(stage.matches('.kit-stage')?'aspect-ratio:8/5':'height:100dvh')
  const count=27
  root.innerHTML=`<svg role="img" aria-label="Spiraling nested contours" viewBox="0 0 720 450" style="display:block;width:100%;height:100%;background:${paper}">
    <g transform="translate(360 225)">
      <g class="coil">${Array.from({length:count},(_,i)=>{
        const a=350*Math.pow(.91,i),b=a*[.68,.82,1][variant]
        return `<g transform="rotate(${i*7})"><rect x="${-a}" y="${-b}" width="${2*a}" height="${2*b}" rx="${a*[.32,.05,.58][variant]}" stroke="${ink}" stroke-width="${Math.max(2,a*.019)}" fill="${paper}"/></g>`
      }).join('')}<circle r="14" fill="${core}"/></g>
    </g></svg>`
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),svg=root.querySelector('svg')
  const motions=Array.from(svg.querySelectorAll('rect'),(r,i)=>r.animate(
    [0,1,0].map(n=>({transform:`rotate(${(n-.5)*i*5}deg)`})),
    {duration:9000,delay:-i*60,easing:'ease-in-out',iterations:Infinity}
  ))
  const sync=()=>motions.forEach(a=>reduce.matches?a.pause():a.play())
  sync();reduce.addEventListener('change',sync)
  const coil=svg.querySelector('.coil')
  svg.onpointermove=e=>{
    if(reduce.matches)return
    const r=svg.getBoundingClientRect()
    coil.setAttribute('transform',`translate(${((e.clientX-r.left)/r.width-.5)*140} ${((e.clientY-r.top)/r.height-.5)*85})`)
  }
  svg.onpointerleave=()=>coil.removeAttribute('transform')
  return ()=>{motions.forEach(a=>a.cancel());reduce.removeEventListener('change',sync)}
},[],'Move the pointer to reposition the tunnel. Reduced motion keeps all contours stationary.')
Object.assign(items.at(-1),{type:'Motion',key:'kinetic shapes optical art tunnel op art perspective loop rotation depth nested rectangles',genre:'Shapes',interactive:true})

add(0,'kin-rhythm','Color score','A vivid row of rounded bars rises and falls in a traveling wave.', ['Spectrum','Orchid','Seaglass'],function(root,variant){
  const [paper,hues]=[
    ['#111115',['#9765fe','#8476ff','#588eff','#48bdff','#3af8ed','#48ffbd','#9efa56','#d3ff59','#fdf56c','#ffce56','#ffa84c','#ff7548','#ff5569','#f852a3','#e64df0']],
    ['#fcebf8',['#471446','#671f68','#902586','#b02c98','#da419a','#fb628f','#fe846b','#ff955b']],
    ['#052827',['#31638f','#4690bc','#35babb','#56dcc9','#86eec2','#b4f885','#e5ed68']]
  ][variant]
  const stage=root.parentElement
  if(stage.matches('main,.kit-stage'))stage.style.padding='0'
  root.style.cssText='max-width:none;width:100%;'+(stage.matches('.kit-stage')?'aspect-ratio:8/5':'height:100dvh')
  root.innerHTML=`<svg role="img" aria-label="Multicolored sound wave" viewBox="0 0 720 450" style="display:block;width:100%;height:100%;background:${paper}">
    <g transform="translate(360 225) rotate(${[-10,0,10][variant]})">
      ${Array.from({length:29},(_,i)=>{
        const h=180+140*Math.sin(Math.PI*i/28)
        return `<g transform="translate(${(i-14)*21} 0)"><rect x="-8.5" y="${-h/2}" width="17" height="${h}" rx="${variant===1?1:8.5}" fill="${hues[Math.round(i*(hues.length-1)/28)]}"/></g>`
      }).join('')}
    </g></svg>`
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),svg=root.querySelector('svg')
  const columns=Array.from(svg.querySelectorAll('rect'))
  const motions=columns.map((bar,i)=>bar.animate(
    [1,.18,.7,.12,1].map(s=>({transform:`scaleY(${s})`,easing:'ease-in-out'})),
    {duration:4400,delay:-i*125,iterations:Infinity}
  ))
  const sync=()=>motions.forEach(a=>reduce.matches?a.pause():a.play())
  sync();reduce.addEventListener('change',sync)
  const groups=columns.map(c=>c.parentElement)
  svg.onpointermove=e=>{
    if(reduce.matches)return
    const r=svg.getBoundingClientRect()
    const index=((e.clientX-r.left)/r.width-.5)*34+14
    groups.forEach((g,i)=>g.setAttribute('transform',`translate(${(i-14)*21} ${-55*Math.exp(-((i-index)**2)/11)})`))
  }
  svg.onpointerleave=()=>groups.forEach((g,i)=>g.setAttribute('transform',`translate(${(i-14)*21} 0)`))
  return ()=>{motions.forEach(a=>a.cancel());reduce.removeEventListener('change',sync)}
},[],'The pointer lifts nearby bars. The rhythm is procedural and needs no microphone. Reduced motion shows a still wave.')
Object.assign(items.at(-1),{type:'Motion',key:'kinetic shapes rainbow sound music equalizer audio waves spectrum rhythmic bars',genre:'Shapes',interactive:true})

add(0,'kin-fan','Paper iris','Overlapping blades turn around a cutout center like a folding paper sculpture.', ['Butter','Wisteria','Citrus'],function(root,variant){
  const [paper,ink,light,shade,hub]=[
    ['#f9f0dc','#19181a','#ffbc3a','#f35a19','#17161a'],
    ['#201830','#b1a0fe','#f7bbef','#9360ee','#f9e3a4'],
    ['#ecffc2','#152619','#ddff39','#47b458','#17312a']
  ][variant]
  const stage=root.parentElement
  if(stage.matches('main,.kit-stage'))stage.style.padding='0'
  root.style.cssText='max-width:none;width:100%;'+(stage.matches('.kit-stage')?'aspect-ratio:8/5':'height:100dvh')
  const count=[16,12,20][variant]
  const blade=['M0 -30L-12 -193L51 -166L40 -55Z','M0 -28Q-60 -188 30 -200Q90 -150 27 -48Z','M0 -40L-27 -167L30 -191L44 -57Z'][variant]
  root.innerHTML=`<svg role="img" aria-label="A folded paper aperture" viewBox="0 0 720 450" style="display:block;width:100%;height:100%;background:${paper}">
    <g transform="translate(360 225)">
      <g class="rotor">${Array.from({length:count},(_,i)=>`<g transform="rotate(${i*360/count})">
        <g class="blade"><path d="${blade}" fill="${i%2?light:ink}" stroke="${paper}" stroke-width="2"/>
          <path d="M0 -30L29 -161L40 -55Z" fill="${i%2?shade:paper}" opacity=".65"/></g>
      </g>`).join('')}</g>
      <circle fill="${paper}" r="46"/><circle fill="${hub}" r="34"/><circle fill="${paper}" r="9"/>
    </g></svg>`
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),svg=root.querySelector('svg')
  const motions=Array.from(svg.querySelectorAll('.blade'),(b,i)=>{
    b.style.transformOrigin='0 -68px'
    return b.animate(['-20deg','20deg','-20deg'].map(a=>({transform:'rotate('+a+')',easing:'ease-in-out'})),{duration:6200,delay:-i*6200/count,iterations:Infinity})
  })
  motions.push(svg.querySelector('.rotor').animate([{transform:'rotate(0deg)'},{transform:'rotate(-360deg)'}],{duration:30000,iterations:Infinity}))
  const sync=()=>motions.forEach(a=>reduce.matches?a.pause():a.play())
  sync();reduce.addEventListener('change',sync)
  const fan=svg.firstElementChild
  svg.onpointermove=e=>{
    if(reduce.matches)return
    const r=svg.getBoundingClientRect()
    fan.setAttribute('transform',`translate(360 225) rotate(${((e.clientX-r.left)/r.width-.5)*100})`)
  }
  svg.onpointerleave=()=>fan.setAttribute('transform','translate(360 225)')
  return ()=>{motions.forEach(a=>a.cancel());reduce.removeEventListener('change',sync)}
},[],'Move horizontally to turn the fan. Reduced motion keeps the blades in place.')
Object.assign(items.at(-1),{type:'Motion',key:'kinetic shapes rotating geometric origami aperture iris folded paper petals',genre:'Shapes',interactive:true})
})();
