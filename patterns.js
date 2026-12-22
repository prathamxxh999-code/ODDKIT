function patterns(x,m){
 const l=m.layout,a=contrastFix(m),t=m.art
 if(x.type==='Motion')return `main{overflow-x:clip}.kit{scale:1!important}${m.animation?`@media(prefers-reduced-motion:no-preference){.kit svg:not(button svg){transition:opacity .25s}.kit button:active{scale:.95}}`:''}`
 const i=x.id,side=[1,4].includes(l),vertical=l===2,wide=l===3,low=l===5
 const panel=`.kit>.box{max-width:${wide||low?'none':vertical?'21rem':'30rem'}!important}
 .kit>.box:not(form){text-align:${['start','start','center','start','end','start'][l]}}
 .kit>.box :is(input,textarea,select){text-align:start}
 .kit .box{overflow-wrap:anywhere}
 .kit>.box:not(form) :is(h1,h2,h3){font-weight:${m.weight};letter-spacing:${t===1?'-.045em':'-.022em'}}
 .kit button.primary{background:${[a,'var(--paper)','linear-gradient(130deg,'+a+',#171725)',a,'var(--soft)'][m.finish]}!important}
 .kit .box>.row{justify-content:${['start','start','center','space-between','end','space-around'][l]}}
 `
 if(x.cat===3){
 const bg=[a,'var(--paper)','linear-gradient(130deg,'+a+',#171725)',a,'var(--soft)'][m.finish]
 const ink=[1,4].includes(m.finish)?'var(--ink)':'white'
 const shadow=['0 7px 0 #10132e55','0 0 0 5px #ffffff81','inset 0 2px 1px #ffffff99,0 8px 22px #0005','0 6px 0 #251c3680','5px 5px 0 #151519','0 0 0 4px #ffffff91,0 0 0 5px #151519'][m.material]
 return `.kit{backdrop-filter:none!important}.kit>.col>.row>:is(button,.btn){background:${bg}!important;color:${ink}!important;box-shadow:${shadow}!important;border:${m.material===4?3:2}px solid ${m.material===4?'#151519':a}!important}.kit>.col>.row button svg{color:inherit}.kit>.col>.row button[aria-pressed=true]{outline-offset:5px}.kit>.col>.row button:active{box-shadow:none!important}`
 }
 if(i==='pricing-table'||i==='login')return ''
 let css=panel
 if(i==='grid'||i==='stack'||i==='shell'||i==='split'){
 const target=i==='stack'?'.kit>.box':i==='grid'?'.kit>.box>div':'.kit>.box>div:nth-child(2)'
 css+=`${target}{gap:${m.gap}px!important}${target}>div{padding:clamp(8px,2vw,16px)!important;border-radius:${m.radius}px!important}
 ${i==='split'?'':`@media(min-width:520px){${target}{display:grid;grid-template-columns:${['repeat(2,minmax(0,1fr))','minmax(0,1fr) minmax(0,2fr)','1fr','repeat(auto-fit,minmax(7rem,1fr))','minmax(0,2fr) minmax(0,1fr)','1fr'][l]}!important}${i==='grid'&&side?target+'>div:first-child{grid-row:span 2}':''}}`}`
 }
 if(i==='card'||x.cat===13||['empty-state','error-page','image','section','header'].includes(i)){
 css+=`.kit>.box{margin-inline:${side?'0 auto':'auto'};align-items:${vertical?'center':l===4?'end':'stretch'}}
 .kit>.box h2{font-size:${[1.4,1.7,1.55,2,1.5,1.2][l]}rem}
 ${side||wide?`@media(min-width:580px){.kit>.box.col{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);max-width:none!important;align-items:center}.kit>.box.col>:first-child{grid-row:span 3;grid-column:${l===4?2:1};height:100%!important}}`:''}`
 }
 if(x.cat===2||x.cat===12)css+=`.kit form label{font-weight:${m.weight}}.kit form button[type=submit],.kit form button.primary{align-self:${['stretch','start','center','stretch','end','stretch'][l]}}.kit form :is(input,select,textarea){min-width:0}.kit form input:not([type=checkbox],[type=radio]):focus{box-shadow:0 0 0 3px var(--soft)}`
 if(x.cat===4||x.cat===6)css+=`.kit :is([role=tablist],nav){gap:${m.gap}px!important;justify-content:${['start','start','safe center','space-between','safe end','space-around'][l]}!important}.kit [role=tab][aria-selected=true]{box-shadow:inset 0 -3px ${a}}.kit [role=menuitem]{padding-block:${low?6:10}px}`
 if([7,8].includes(x.cat))css+=`.kit :is(th,td){padding-block:${[9,12,6,14,10,5][l]}px!important}.kit tbody tr:nth-child(even){background:${side||low?'var(--soft)':'transparent'}}.kit>.box>ul,.kit>.box>ol{padding-inline-start:${m.gap+16}px}.kit [role=region]{max-width:100%;overflow:auto;position:relative}`
 if([5,10,11].includes(x.cat))css+=`.kit>.box>.row{flex-direction:${vertical?'column':'row'}}.kit summary{padding:${m.gap}px;border-block-end:1px solid var(--line)}.kit :is(video,img,pre){max-width:100%;border-radius:${m.radius}px}.kit [role=status]:not(:empty){border-inline-start:3px solid ${a};padding-inline-start:10px}`
 return css
}

