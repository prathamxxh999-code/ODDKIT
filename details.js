const nameOf=x=>'Kit'+x.id.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join('')
function react(x,v=0,locale='en-US',state='default',dark=false,scale=100,rtl=false,look="Original"){
 const style=(base+(look==="Original"?"":palette(look,dark))).replaceAll(':root',':scope').replace('body{',':scope{').replace(/main\{min-height:100dvh;/,'main{').replaceAll('main{','.kit-stage{')
 return `/* ${license} */
"use client";
import React, { useId, useLayoutEffect, useRef } from "react";

// ${x.variants.map((n,i)=>i+' = '+n).join(' | ')}
// States: ${x.states.join(', ')}
export default function ${nameOf(x)}({
  variant = ${v}, locale = "${locale}", state = "${state}",
  dark = ${dark}, scale = ${scale}, rtl = ${rtl}
}) {
  const target = useRef(null);
  const id = "kit-" + useId().replace(/[^a-zA-Z0-9_-]/g, "_");
  useLayoutEffect(() => {
    const root = target.current;
    const cleanup = renderSample(root, variant, locale, state, "${x.id}");
    root.querySelectorAll("style").forEach(el => {
      el.textContent = "@scope (#" + id + ") {" + el.textContent + "}";
    });
    return () => {
      if (typeof cleanup === "function") cleanup();
      root.replaceChildren();
    };
  }, [variant, locale, state, dark, scale, rtl, id]);

  return (
    <div id={id} dir={rtl ? "rtl" : "ltr"} lang={locale}
         className={dark ? "dark" : ""} style={{fontSize: scale + "%"}}>
      <style>{"@scope (#" + id + ") {" + css + "}"}</style>
      <div className="kit-stage"><div key={[variant,locale,state,dark,scale,rtl].join("-")} className="kit" ref={target} /></div>
    </div>
  );
}

// Shared interaction logic used in the Oddkit preview.
const renderSample = ${x.fn};

const css = ${JSON.stringify(style)};
`
}
function download(name,data,mime='text/plain;charset=utf-8'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:mime}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function copy(s){
 try{await navigator.clipboard.writeText(s);toast('Copied to clipboard')}catch{
 let ta=document.createElement('textarea');ta.value=s;document.body.append(ta);ta.select()
 let ok=false;try{ok=document.execCommand('copy')}catch{}ta.remove()
 if(ok)toast('Copied to clipboard');else{popup('Copy manually','<textarea readonly aria-label="Code">'+esc(s)+'</textarea>');dialog.querySelector('textarea').select()}
 }
}
async function bundle(x){
 try{
 const files={'LICENSE.txt':fflate.strToU8(license)}
 if(x.type==='Icons')for(let [i,n] of x.variants.entries()){
 if(x.id!=='candy') files[n+'.svg']=fflate.strToU8(symbolArt(x,i))
 else {const res=await fetch(i+'.png');if(!res.ok)throw Error();files[n+'.png']=new Uint8Array(await res.arrayBuffer())}
 }else{
 for(let id of x.variants)files[nameOf(by(id))+'.jsx']=fflate.strToU8(react(by(id)))
 files['README.txt']=fflate.strToU8('Import the default export of each JSX file into a React 18+ client. Use modern browsers with CSS @scope support. Each file contains its own styles and sample data. Actions such as payment and authentication are simulations.')
 }
 download(x.id+'.zip',fflate.zipSync(files,{level:1}),'application/zip')
 }catch{toast('Download failed. Reload and try again.')}
}
const opts=(a,v)=>a.map((n,i)=>`<option value="${i}" ${i===v?'selected':''}>${esc(n)}</option>`).join('')
function popup(title,content){
 dialog.innerHTML=`<div class="line"><h2 id="modalTitle">${title}</h2><button class="single push" aria-label="Close" onclick="dialog.close()">${ico('x')}</button></div>${content}`
 dialog.setAttribute('aria-labelledby','modalTitle');dialog.showModal()
}
function filters(){
 popup('Filters',`<form class="stack"><label>Category<select name="category">${opts(cats,cat)}</select></label><label>Resource type<select name="kind">${opts(['All','Components','UI kits','Icons','Motion','Illustrations'],['All','Components','UI kits','Icons','Motion','Illustrations'].indexOf(type))}</select></label><div class="line"><button type="button" class="outline" onclick="dialog.close();reset()">Reset</button><button class="solid push">Apply filters</button></div></form>`)
 dialog.querySelector('form').onsubmit=e=>{e.preventDefault();genre='All';cat=+e.target.category.value;type=['All','Components','UI kits','Icons','Motion','Illustrations'][+e.target.kind.value];if(['Motion','Icons','Illustrations'].includes(type))cat=0;limit=18;dialog.close();browse()}
}
let current,settings,source,promptText,tabName,backURL,oldScroll,oldSearch
function detail(x){
 current=x;settings={v:0,dark:document.documentElement.classList.contains('dark'),scale:100,locale:'en-US',state:'default',rtl:false,width:0,look:"Original"};tabName='Preview'
 const meta=`<div class="line detailNav"><button class="outline" onclick="backToList()">${ico('arrow-left',17)} Back</button><span class="tag">${x.type==='Components'?cats[x.cat]:x.type}</span><span class="push">${heart(x.id)}</span><button aria-label="Copy link" class="outline single" onclick="copy(location.href)">${ico('link',18)}</button></div><div class="intro"><h1>${x.name}</h1><p>${x.desc}</p><div class="sub">By ${x.author} · ${x.license} license ${x.fn?'· React':''}</div></div>`
 if(x.type==='UI kits'){
 main.innerHTML=meta+`<div class="line intro"><strong>${x.info}</strong><button class="solid push" onclick="bundle(current)">${ico('download',18)} Download kit</button></div><div class="grid">${x.variants.map(id=>card(by(id))).join('')}</div>`;return
 }
 if(x.type==='Illustrations'){main.innerHTML=meta;return artPage(x)}if(x.type==='Icons'){main.innerHTML=meta+'<div id="icons"></div>';return iconPage(x)}
 main.innerHTML=meta+`<div class="line detailTabs"><div class="types">${['Preview','React code','Prompt'].map(n=>`<button onclick="tabName='${n}';show()">${n}</button>`).join('')}</div><button class="solid push jsxDownload" aria-label="Download JSX" onclick="download(nameOf(current)+'.jsx',source)">${ico('download',18)} <span>Download JSX</span></button></div>
 <section class="bench"><div class="line controls">
 <label>Variant<select id="variant" onchange="settings.v=+this.value;if(!settings.v&&settings.design)setDesign(0);else show()">${opts(liveVariants(x),0)}</select></label>
 ${x.type==="Motion"?"":`<label>Style<select id="appearance" onchange="settings.look=lookOptions[+this.value];show()">${opts(lookOptions,0)}</select></label>`}<label>State<select id="state" onchange="settings.state=current.states[+this.value];show()">${opts(x.states,0)}</select></label>
 <button class="access outline" onclick="this.parentNode.classList.toggle('expanded');this.setAttribute('aria-expanded',this.parentNode.classList.contains('expanded'))" aria-expanded="false">Locale, text size & RTL</button><label>Locale<select id="locale" onchange="settings.locale=this.value;$('#rtl').checked=settings.rtl=this.value==='ar-EG';show()"><option>en-US</option><option>de-DE</option><option>hi-IN</option><option>ar-EG</option></select></label>
 <label>Text<select aria-label="Text size" onchange="settings.scale=parseInt(this.value);show()"><option>80%</option><option selected>100%</option><option>150%</option><option>200%</option></select></label>
 <label class="flex"><input id="rtl" type="checkbox" onchange="settings.rtl=this.checked;show()"> RTL</label>
 </div><div id="stage"></div></section>
 <div class="intro"><h3>Usage notes</h3><p>${esc(x.notes||'Try the available variants and states with the preview controls.')} React 18+ client component with a shared DOM renderer and scoped CSS. Locale changes supported data formats and labels. Sample services are simulated. ${x.type==='Components'&&!x.landing?'Gallery matches the card. Choose another variant to customize styles and states.':''}</p></div>`
 if(x.landing)heroNav(x);setupDesigns(x);show()
}
function switchWidth(button){
 settings.width=+button.dataset.width
 for(const el of button.parentNode.querySelectorAll('[data-width]')){
 el.classList.toggle('on',el===button)
 el.setAttribute('aria-pressed',String(el===button))
 }
 fitStage()
}
function show(){
 const x=edition(current,settings.design), gallery=!settings.design&&x.type==="Components"&&!x.landing&&!settings.v; if(gallery){settings.look="Original";settings.state="default";$("#state").selectedIndex=0;$("#appearance").selectedIndex=0}
 const {v,dark,scale,locale,state,rtl,width}=settings
 const controls=$('.bench .controls')
 controls.hidden=x.landing&&!current.landing||liveVariants(current).length===1&&x.states.length===1
 controls.classList.toggle('simpleControls',!!(gallery||x.duration||x.landing))
 controls.classList.toggle('oneState',x.states.length===1)
 if($('#appearance'))$('#appearance').parentElement.hidden=gallery
 $('#state').parentElement.hidden=gallery||x.states.length===1
 const renderV=settings.design&&liveControls[x.id]?Math.max(0,v-1):v;source=(settings.design?oldReact:react)(x,renderV,locale,state,dark,scale,rtl,settings.look)
 promptText=`Build a responsive React component for ${x.name.toLowerCase()} in the ${liveVariants(x)[v]} variant with ${settings.look} styling. ${x.desc} ${x.type==='Motion'&&!x.interactive?`Use a ${v?3.6:1.8}-second loop on a midnight violet stage. Include replay, pause, a speed selector and a still frame for reduced motion.`:`Design for ${state} state, with rounded 10px controls, generous spacing and high contrast violet accents. Support ${x.states.join(', ')}. ${x.notes}`} Use a ${dark?'dark':'light'} theme, ${rtl?'right-to-left':'left-to-right'} flow, ${locale} locale, ${scale}% type scale and ${width?width+'px':'fluid'} width. Include keyboard controls, visible focus and descriptive accessible labels.`
 if(x.duration)promptText='Create a React animation called '+x.name+' ('+x.variants[v]+'). '+x.desc+' Use a 660 × 400 canvas and a '+x.duration+' second seamless loop, with responsive sizing, drag seeking, replay, keyboard controls, adjustable speed and a reduced motion still.';if(settings.design)promptText+=" Oddkit design #"+settings.design+".";main.querySelectorAll('.types button').forEach(b=>b.classList.toggle('active',b.textContent===tabName))
 $('#stage').innerHTML=tabName==='Preview'?`<div class="line tools screenTools">${['maximize','monitor','tablet','smartphone'].map((n,i)=>`<button class="single ${width===[0,1280,768,375][i]?'on':''}" aria-label="${['Fit width','Desktop 1280px','Tablet 768px','Phone 375px'][i]}" data-width="${[0,1280,768,375][i]}" aria-pressed="${width===[0,1280,768,375][i]}" onclick="switchWidth(this)">${ico(n,18)}</button>`).join('')}<small id="readWidth"></small><button class="push outline" aria-label="${dark?'Light':'Dark'} preview" onclick="settings.dark=!settings.dark;show()">${ico(dark?'sun':'moon',17)} ${dark?'Light':'Dark'}</button><button class="single" aria-label="Restart preview" onclick="show()">${ico('rotate-ccw',17)}</button></div><div class="canvas ${gallery?"sampleboard":x.duration?"reelboard":x.landing?"landingboard":""}"><iframe title="${x.name} preview" style="width:${width?width+'px':'100%'}" srcdoc="${esc((settings.design?oldDoc:doc)(x,renderV,locale,state,dark,scale,rtl,settings.look))}"></iframe></div>`:`<div class="line tools"><b>${tabName==='Prompt'?'Design prompt':nameOf(x)+'.jsx'}</b><button class="outline push" onclick="copy(tabName==='Prompt'?promptText:source)">${ico('copy',17)} Copy ${tabName==='Prompt'?'prompt':'code'}</button></div><pre tabindex="0" class="${tabName==='Prompt'?'prompt':''}">${esc(tabName==='Prompt'?promptText:source.replace(/data:image\/jpeg;base64,[a-zA-Z0-9+/=]+/g,'[image included when copied or downloaded]'))}</pre>`
 fitStage()
}
function iconPage(x){
 const svg=x.id!=='candy'
 $('#icons').innerHTML=`<div class="line"><label class="search">${ico('search',18)}<input type="search" id="filterIcon" placeholder="Find an icon" aria-label="Find an icon"></label><button class="solid push" onclick="bundle(current)">${ico('download',17)} Download set</button></div><div class="iconzone"><div id="choices"></div><section class="bench"><div id="large"></div>${svg?`<div class="line controls"><label>Color<input type="color" value="#6435e4" id="color"></label><label>Container<select id="iconShape"><option>None</option><option>Circle</option><option>Rounded</option><option>Square</option></select></label><label>Background<input type="color" id="backColor" value="#dddaff"></label><label>Stroke<input id="stroke" type="range" min="1" step=".25" max="3" value="1.75"></label><label>Size<select id="size"><option>16</option><option selected>24</option><option>32</option><option>48</option><option>64</option></select></label></div>`:''}<div class="line tools">${svg?`<button class="solid" onclick="copy(source)">${ico('copy',17)} Copy SVG</button>`:''}<button id="getIcon" class="outline">${ico('download',17)} Download ${svg?'SVG':'PNG'}</button></div></section></div>`
 function draw(){
 const list=x.variants.map((n,i)=>n.toLowerCase().includes($('#filterIcon').value.toLowerCase().trim())?`<button class="${i===settings.v?'on':''}" data-index="${i}">${svg?symbolArt(x,i).replace('<svg','<svg aria-hidden="true"'):`<img alt="" width="64" src="${i}.png">`}${n}</button>`:'').join('')
 $('#choices').innerHTML=list||'<p>No matching icons.</p>'
 $('#choices').querySelectorAll('button').forEach(b=>b.onclick=()=>{settings.v=+b.dataset.index;draw();$('#choices .on').focus()})
 const i=settings.v,n=x.variants[i]
 if(svg)source=svgStyle(x,i,+$('#size').value)
 $('#large').innerHTML=(svg?svgStyle(x,i,105):`<img width="145" alt="" src="${i}.png">`)+`<b>${n}</b>`
 $('#getIcon').onclick=()=>{if(svg)download(n+'.svg',source,'image/svg+xml');else{let a=document.createElement('a');a.download=n+'.png';a.href=i+'.png';a.click()}}
 }
 $('#icons').oninput=draw;draw()
 if(!svg){const host=document.createElement('section');host.className='intro';main.append(host);stickerStudio(host,0)}
}

