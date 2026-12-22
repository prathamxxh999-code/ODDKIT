const layouts=['Centered','Side rail','Stacked','Wide','Inset','Docked']
const entrances=['Still','Spring','Rise','Reveal','Turn','Slide','Focus']
const materials=['Plain','Keyline','Glass','Paper','Brutalist','Contour']
function directions(m){
 const x=by(m.id),motion=x.type==='Motion',l=m.layout||0,a=m.animation||0,t=m.material||0
 const surface=[
 'background:transparent',
 'border:1px solid var(--line);box-shadow:0 0 0 5px var(--paper),0 0 0 6px var(--line)',
 'background:color-mix(in srgb,var(--paper) 74%,transparent);box-shadow:inset 0 1px 1px #ffffff75,0 18px 35px #0002;backdrop-filter:blur(14px)',
 'background:var(--paper);box-shadow:0 5px 0 -1px var(--line),0 10px 0 -2px var(--paper),0 14px 30px #0003',
 'border:2px solid var(--ink);background:var(--paper);box-shadow:5px 5px 0 var(--ink)',
 'border:1px dashed var(--ink);outline:1px solid var(--line);outline-offset:6px;background:var(--paper)'
 ][t]
 const frames=['none','inset(6% 10% round 32px)','inset(6% 24% round 90px)','inset(18% 3% round 12px)','ellipse(43% 45%)','polygon(6% 0,100% 0,94% 100%,0 100%)']
 const poses=['','0%{scale:.82;opacity:.3}65%{scale:1.025}','from{translate:0 27px;opacity:0}','from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}','from{rotate:x 72deg;opacity:.2}','from{translate:-9% 0;opacity:0}','from{filter:blur(12px);opacity:.1}']
 const action=['','scale:1.04','translate:0 -4px','box-shadow:inset 0 -4px currentColor','rotate:-3deg','translate:4px 0','filter:brightness(1.2)']
 const speed=m.speed||560
 const unique='ok'+a+'x'+speed
 const fx=a?`@media(prefers-reduced-motion:no-preference){@keyframes ${unique}{${poses[a]}}main{animation:${unique} ${speed}ms cubic-bezier(.18,.72,.22,1)}.kit :is(button,.btn):not(:disabled){transition-property:transform,filter,box-shadow,translate,rotate,scale;transition-duration:${Math.round(speed*.32)}ms}.kit :is(button,.btn):not(:disabled):is(:hover,:focus-visible){${action[a]}}.kit button:not(:disabled):active{scale:.96}}`:''
 if(motion){
 const full=/^(bg-|kin-|ripple)/.test(x.id)
 return `main{filter:hue-rotate(${m.h}deg);${full?'clip-path:'+frames[l]+';':''}}
 ${full?'':`main{place-items:${['center','center start','start center','center','center end','end center'][l]}!important}.kit{width:${[100,76,95,100,76,93][l]}%!important;max-width:${[640,390,360,960,420,640][l]}px!important;${l===3?'scale:1':''}}@media(max-width:480px){.kit{width:100%!important;scale:1}}`}
 ${fx}`
 }
 const styles=[
 '.kit>.row{justify-content:center}',
 '.kit>.box,.kit>.row{margin-inline:0 auto}.kit>.box{border-inline-start:5px solid var(--accent)}.kit>.col>.row{justify-content:flex-start!important}.kit>.col{align-items:start!important}',
 '.kit>.row,.kit>.col>.row:not([role]){flex-direction:column;align-items:stretch}.kit>.box{max-width:21rem}.kit>.col>.row{width:min(100%,19rem)}',
 '.kit>.box{max-width:100%!important;width:100%}.kit>.col>.row{width:100%}.kit>.col>.row>:is(button,.btn){flex:1}.kit>.row{justify-content:space-between}',
 '.kit>.box{margin-inline:auto 0}.kit>.col{align-items:end!important}.kit>.row{justify-content:end}',
 'main{align-items:end}.kit>.box{max-width:100%;border-block-start:4px solid var(--accent)}.kit>.row{justify-content:space-evenly}'
 ][l]
 const structure=[2,11,12].includes(x.cat)&&[1,3,5].includes(l)?`@container (min-width:30rem){.kit>.box.col:not([role]),.kit>form.col{display:grid;grid-template-columns:${l===1?'minmax(0,2fr) minmax(0,3fr)':'repeat(2,minmax(0,1fr))'};align-items:center;max-width:100%!important}.kit>.box.col>:is(h1,h2,h3,small,[role=status],table,button:only-of-type,:last-child:nth-child(odd)){grid-column:1/-1}}`:''
 return `main{padding:clamp(14px,3vw,36px);${t===2?'background-image:radial-gradient(ellipse at 14% 22%,var(--soft),transparent 55%),radial-gradient(ellipse at 90% 85%,var(--line),transparent 55%)':t===4?'background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:16px 16px':''}}
 .kit{min-width:0;max-width:${[32,41,26,60,37,52][l]}rem;${t?'padding:clamp(10px,3vw,26px);border-radius:'+m.radius+'px;'+surface:''}}
 .kit>.box{min-width:0;width:100%;}.kit [aria-label="Daily counts"]{position:relative;min-width:0;max-width:100%;overflow:auto}.kit :is(button,.btn){white-space:normal;overflow-wrap:anywhere}.kit p:empty{margin:0}
 ${styles}${structure?'.kit{container-type:inline-size}'+structure:''}
 ${x.cat===3?`.kit>.col>.row{max-width:100%}.kit>.col>.row>:is(button,.btn){display:inline-flex;align-items:center;justify-content:center;flex-direction:${['row','row-reverse','column','row','column-reverse','row-reverse'][l]}!important;gap:${m.gap}px!important;min-height:${[48,54,68,58,72,52][l]}px;${l===3?'justify-content:space-between!important;':''}${t===4?'border:2px solid var(--ink)!important;box-shadow:4px 4px var(--ink)!important;':''}}.kit>.col>.row button svg{flex:none;width:${[20,22,28,24,28,18][l]}px;height:auto}`:''}
 ${fx}`
}


