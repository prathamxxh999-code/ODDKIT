function edition(x,n){
 if(!n)return x
 const heroes=items.filter(t=>t.landing)
 let k=((n-1)*3121)%10240
 const take=b=>{let a=k%b;k=Math.floor(k/b);return a}
 const layout=take(8),edge=take(4),font=take(4),motion=take(5),tone=take(16)
 const target=x.id==='hero'?heroes[(n-1)%heroes.length]:x
 const ink=['#a7c8ff','#fd9872','#e4fe86','#a8ece5','#ffb5d5','#bcaaff','#ffd890','#fcfaf1','#7bd1ff','#94f3b0','#f69088','#95b4eb','#f2caff','#d9d4ce','#f1ab67','#b4eaff'][tone]
 const type=['Arial','Georgia','monospace','Trebuchet MS'][font]
 const move=['translateY(25px)','scale(.86)','translateX(-30px)','perspective(700px) rotateX(-25deg)','rotate(-4deg) scale(.96)'][motion]
 const style=`.edition{--tone:${ink};font-family:${type};width:100%;max-width:${target.landing?'100%':['580px','830px','640px','940px','720px','820px','540px','1000px'][layout]};margin:auto;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);isolation:isolate;color:#f7f7fa;background:radial-gradient(ellipse at ${layout*14}% 0%,${ink}40,transparent 85%),#141519;border:${['1px solid #ffffff32','double 5px var(--tone)','2px solid var(--tone)','1px solid #ffffff16'][edge]};border-radius:${[0,12,22,36][edge]}px;padding:clamp(10px,2vw,26px);box-shadow:0 16px 40px #0003;gap:16px}
 .edition>.kit{min-width:0;width:100%;align-self:center;justify-self:center}
 .edition .edTitle{font:600 clamp(14px,2.4vw,23px)/1.2 ${type};letter-spacing:-.035em;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;color:#fafafa;overflow-wrap:anywhere}
 .edTitle:before{content:"";width:22px;height:22px;background:repeating-linear-gradient(${layout*20}deg,var(--tone) 0 2px,transparent 2px 4px);border-radius:${edge*6}px}
 .edTitle small{font:11px monospace;letter-spacing:.07em;color:var(--tone)}
 .edition :is(button,input,select,textarea){border-radius:${[3,9,16,40][edge]}px!important;font-family:${type}!important}
 .edition :is(h1,h2,h3,strong){font-family:${type}!important}
 .edition :is(button,input):focus-visible{outline:3px solid var(--tone);outline-offset:3px}
 .edition .landing{border-radius:${edge*7}px;min-height:${59+layout*2}cqw;padding:${3+layout*.42}cqw}
 .edition .landing h2{font-size:${font===2?7:8.5}cqw!important;letter-spacing:-.055em}
 ${['.edTitle{justify-content:start!important}',' .edTitle{order:2;border-top:1px solid #fff3;padding-top:15px}',' .edTitle{flex-direction:column;text-align:center}','@media(min-width:650px){.edition{grid-template-columns:1fr 3fr}.edTitle{flex-direction:column;justify-content:center!important}}','.edTitle{flex-direction:row-reverse;border-bottom:1px solid var(--tone);padding-bottom:12px}','.edTitle{order:2;justify-content:center!important;background:#0004;padding:12px}','.edTitle{padding:14px;background:var(--tone);color:#131416!important}.edTitle small{color:inherit}','@media(min-width:650px){.edition{grid-template-columns:4fr 1fr}.edTitle{order:2;flex-direction:column;justify-content:end!important}}'][layout]}
 @media(prefers-reduced-motion:no-preference){.edition>.kit{animation:edIn .58s cubic-bezier(.2,.85,.27,1.12)}@keyframes edIn{from{opacity:0;transform:${move}}}}`
 const fn={toString:()=>`function(root,v,locale,state,id){
 const wrap=document.createElement('div');wrap.className="edition";
 const host=root;host.style.cssText='max-width:none;width:100%';host.append(wrap);root=document.createElement('div');root.className='kit';wrap.innerHTML=${JSON.stringify('<div class="edTitle">'+esc(target.name)+'<small>'+['Studio','Journal','Spotlight','Sidebar','Index','Caption','Signal','Rail'][layout].toUpperCase()+'</small></div>')};
 wrap.append(root);
 const cleanup=(${target.fn})(root,${target.landing&&!x.landing?0:'v'},locale,state,"${target.id}");
 const css=document.createElement('style');css.textContent=${JSON.stringify(style)};root.append(css);
 return ()=>{if(typeof cleanup==='function')cleanup();wrap.remove()}
 }`}
 return {...target,fn}
}
function setDesign(n){
 settings.design=Math.min(10240,Math.max(0,Math.round(+n||0)))
 const active=settings.design
 $('#designNo').value=active
 $('#original').disabled=!active
 $('#designName').textContent=active?edition(current,active).name:'Original'
 $('#variant').parentElement.hidden=!!(active&&current.id==='hero')||liveVariants(current).length<2
 if(active&&settings.v===0&&liveControls[current.id]&&current.id!=='hero')$('#variant').value=settings.v=1
 if(!active)$('#variant').value=settings.v=0
 show()
}
function setupDesigns(x){
 if(x.type!=='Components')return
 $('.bench').insertAdjacentHTML('beforebegin',`<details class="edBrowse"><summary>Explore designs <small>10,240 combinations</small></summary><div class="line"><button id="original" class="outline" disabled onclick="setDesign(0)">Reset</button><button class="outline" aria-label="Previous design" onclick="setDesign(settings.design>1?settings.design-1:10240)">←</button><input id="designNo" type="number" min="0" max="10240" aria-label="Design number" value="0" onchange="setDesign(this.value)"><button aria-label="Next design" class="outline" onclick="setDesign((settings.design||0)%10240+1)">→</button><button class="solid" onclick="setDesign(((settings.design||0)+Math.floor(Math.random()*10239))%10240+1)">Shuffle</button><strong id="designName">Original</strong></div><p>Generated from 8 arrangements, 4 frame styles, 4 typefaces, 5 entrances and 16 accents. Enter a number to revisit a combination.</p></details>`)
}
let sizeWatch
function fitStage(){
 sizeWatch?.disconnect()
 const box=$('#stage .canvas'),frame=box?.querySelector('iframe')
 if(!frame)return
 const resize=()=>{
 const room=box.clientWidth,w=settings.width||room
 if(!room)return
 const z=Math.min(1,room/w),h=Math.max(340,Math.min(box.classList.contains("sampleboard")?470:820,Math.round(w*.7)))
 box.style.setProperty('height',Math.round(h*z)+'px','important')
 frame.style.cssText=`position:absolute!important;top:0;left:50%;margin:0 0 0 -${w/2}px!important;transform-origin:top center;transform:scale(${z})!important;width:${w}px!important;max-width:none!important;height:${h}px!important;min-height:0!important`
 $('#readWidth').textContent=w+'px'+(z<1?' · '+Math.round(z*100)+'%':'')
 }
 resize();sizeWatch=new ResizeObserver(resize);sizeWatch.observe(box);cleanupStudio=()=>sizeWatch.disconnect()
}
