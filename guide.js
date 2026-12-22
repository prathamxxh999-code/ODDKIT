const roles=['Primary','Canvas','Surface','Border','Muted','Pressed','Tint','Secondary','Text']
const families=['Inter','DM Sans','Arial','Georgia','Verdana','Trebuchet MS','Courier New','Manrope','Poppins','Hauora Sans']
const baseGuide={name:'Studio',colors:['#1755ed','#f4f6fa','#ffffff','#dbe1ea','#687184','#123e97','#dfeaff','#48566d','#101d3b'],font:'Inter',size:16,space:8,radius:14,speed:220,link:''}
let guide=read('guide',structuredClone(baseGuide))
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
const lum=h=>rgb(h).map(c=>c/255).reduce((s,c,i)=>s+(c<=.04045?c/12.92:((c+.055)/1.055)**2.4)*[.2126,.7152,.0722][i],0)
const onColor=h=>lum(h)>.179?'#080808':'#ffffff'
function guideSvg(g){
 const {colors:c,font,size,space,radius,speed}=g
 const label=(x,y,s,pt=16,color=c[8],w=500,align='start')=>`<text x="${x}" y="${y}" font-size="${pt}" fill="${color}" font-weight="${w}" text-anchor="${align}">${esc(s)}</text>`
 const rect=(x,y,w,h,color,r=radius)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`
 const swatch=(i,x,y,w,h)=>`<g id="${roles[i]}">${rect(x,y,w,h,c[i])}${label(x+w-18,y+32,roles[i],17,onColor(c[i]),650,'end')}${label(x+16,y+h-37,c[i].toUpperCase(),15,onColor(c[i]))}${label(x+16,y+h-16,'RGB '+rgb(c[i]).join('  '),13,onColor(c[i]))}</g>`
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="1080" viewBox="0 0 1100 1080" role="img" aria-label="Style guide" font-family="${esc(font)}, sans-serif">
 ${rect(0,0,1100,1080,c[1],0)}
 ${label(550,78,(g.name||'Project')+' Style Guide',g.name.length>17?32:42,c[8],700,'middle')}
 ${label(550,116,'Color palette  /  Typography  /  UI elements',18,c[7],450,'middle')}
 ${swatch(0,40,164,502,276)}
 ${[1,2,3,4].map((n,i)=>swatch(n,558+i%2*259,164+Math.floor(i/2)*146,243,130)).join('')}
 ${[5,6,7,8].map((n,i)=>swatch(n,40+i*259,456,243,130)).join('')}
 ${label(40,694,font,54,c[8],700)}
 ${label(564,662,'Base '+size+' px     ·     Spacing '+space+' px     ·     Radius '+radius+' px',18,c[7])}
 ${label(564,696,'Transition '+speed+' ms',18,c[7])}
 ${[2,1.5,1.25,1,.875].map((n,i)=>label(40+i*101,757,Math.round(n*size)+'px',Math.min(36,Math.round(n*size)),c[8])).join('')}
 ${[400,500,700].map((w,i)=>label(564+154*i,757,['Regular','Medium','Bold'][i],20,c[8],w)).join('')}
 ${rect(40,808,1020,224,c[2])}
 ${label(70,854,'Actions',20,c[8],700)}${label(406,854,'Form controls',20,c[8],700)}${label(766,854,'Spacing',20,c[8],700)}
 ${[0,5].map((n,i)=>rect(70,880+i*62,278,50,c[n])+label(209,912+i*62,i?'Pressed':'Continue',size,onColor(c[n]),600,'middle')).join('')}
 ${rect(406,880,288,50,c[1])}${label(421,912,'Email address',size,c[7])}
 ${rect(406,954,64,34,c[0],17)}<circle cx="452" cy="971" r="12" fill="#fff"/>
 ${rect(498,954,34,34,c[0],6)}<path d="M506 970l7 7 11-13" fill="none" stroke="${onColor(c[0])}" stroke-width="3"/>
 ${label(545,978,'Selected',size,c[8])}
 ${[1,2,3,4].map((n,i)=>rect(766,878+i*31,n*space*3,15,c[0],4)+label(965,891+i*31,n*space+'px',15,c[7])).join('')}
 </svg>`
}
function guideTokens(g){
 const unit=n=>({$type:'dimension',$value:{value:n,unit:'px'}})
 return {color:Object.fromEntries(g.colors.map((h,i)=>[roles[i],{$type:'color',$value:{colorSpace:'srgb',components:rgb(h).map(n=>n/255),alpha:1,hex:h.toUpperCase()}}])),
 typography:{family:{$type:'string',$value:g.font},body:unit(g.size),heading:unit(g.size*2),caption:unit(Math.round(g.size*.875))},
 space:Object.fromEntries([1,2,3,4,6,8].map(n=>[n,unit(g.space*n)])),radius:unit(g.radius),motionMs:{$type:'number',$value:g.speed}}
}
function guideCSS(g){
 return ':root {\n'+g.colors.map((h,i)=>'  --'+roles[i].toLowerCase()+': '+h+';').join('\n')+`\n  --font: "${g.font}", sans-serif;\n  --body: ${g.size}px;\n  --heading: ${g.size*2}px;\n  --space: ${g.space}px;\n  --radius: ${g.radius}px;\n  --motion: ${g.speed}ms;\n}`
}
function guidePack(){
 const out={'style-guide.svg':guideSvg(guide),'tokens.json':JSON.stringify(guideTokens(guide),null,2),'theme.css':guideCSS(guide),'README.txt':'Open a Figma Design file, open Variables, and import tokens.json into a collection. Drag the SVG onto the canvas separately for a visual reference. The SVG is a snapshot. Text may require the selected font. Your personal Figma link is not included.'}
 download('Oddkit-Style-Guide.zip',fflate.zipSync(Object.fromEntries(Object.entries(out).map(([k,v])=>[k,fflate.strToU8(v)]))),'application/zip')
}
function styleGuide(){
 main.innerHTML=`<div class="line intro"><h1>Style guide</h1><button class="solid push" onclick="guidePack()">${ico('download',18)}Export kit</button></div>
 <div class="guideLayout"><section class="bench guideControls">
 <label>Project name<input id="project" value="${esc(guide.name)}" maxlength="30"></label>
 <div class="line"><b>Colors</b><button class="outline push" onclick="inspireGuide()">Shuffle palette</button></div>
 <div class="colors">${roles.map((role,i)=>`<label>${role}<span><input type="color" aria-label="${role} color" data-i="${i}" value="${guide.colors[i]}"><input aria-label="${role} HEX" data-hex="${i}" value="${guide.colors[i]}" spellcheck="false" maxlength="7" pattern="#[0-9a-fA-F]{6}"></span></label>`).join('')}</div>
 <label>Typeface<select id="font">${opts(families,families.indexOf(guide.font))}</select></label>
 <small>Install the selected font locally for a matching preview. Unavailable fonts fall back to sans serif.</small>
 ${[['size','Base text',14,22,1],['space','Spacing',2,16,1],['radius','Corner radius',0,28,1],['speed','Motion',0,700,10]].map(([id,n,min,max,step])=>`<label>${n} <output id="o${id}"></output><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${guide[id]}"></label>`).join('')}
 <button class="outline" onclick="guide={...structuredClone(baseGuide),link:guide.link};styleGuide()">Reset theme</button>
 </section><section class="guideResult"><div id="board"></div><div id="sampleLine"></div>
 <div class="line"><button class="outline" onclick="download('style-guide.svg',guideSvg(guide),'image/svg+xml')">Download SVG</button><button class="outline" onclick="copy(guideCSS(guide))">Copy CSS</button><button class="outline" onclick="download('tokens.json',JSON.stringify(guideTokens(guide),null,2),'application/json')">Figma tokens</button></div>
 <div class="stack handoff"><h3>Connect your Figma file</h3><p>Save a shortcut in this browser. Open the file, import the token JSON into Variables and drag in the SVG for a visual reference. Re-export after changes. This is a manual import.</p>
 <label>Figma Design URL<input type="url" value="${esc(guide.link)}" id="figma" placeholder="https://www.figma.com/design/…"></label><div class="line" id="filelink"></div><a href="https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables" target="_blank" rel="noopener noreferrer">Figma import instructions</a></div>
 </section></div>`
 $('.guideControls').oninput=e=>{
 let el=e.target
 if(el.id==='project')guide.name=el.value
 else if(el.id==='font')guide.font=families[el.value]
 else if(el.type==='range')guide[el.id]=+el.value
 else if(el.dataset.i!==undefined){guide.colors[el.dataset.i]=el.value;$('[data-hex="'+el.dataset.i+'"]').value=el.value}
 else if(el.dataset.hex!==undefined){if(!/^#[0-9a-f]{6}$/i.test(el.value))return;guide.colors[el.dataset.hex]=el.value;$('[data-i="'+el.dataset.hex+'"]').value=el.value}
 refreshGuide()
 }
 $('#figma').oninput=()=>{
 let s=$('#figma').value.trim()
 let allowed=/^https:\/\/(www\.)?figma\.com\/(design|file)\/[a-zA-Z0-9]+(?:[/?#]|$)/.test(s)
 $('#filelink').innerHTML=allowed?`<a class="btn outline" href="${esc(s)}" rel="noopener noreferrer" target="_blank">Open linked file</a>`:s?'Enter a Figma Design file URL.':'<a href="https://www.figma.com/design/new" target="_blank" rel="noopener noreferrer">New Figma file</a>'
 guide.link=allowed?s:'';write('guide',guide)
 }
 $('#figma').oninput();refreshGuide()
}
function inspireGuide(){const m=[[0,"#d2fd76","#111719","#ffa6a6"],[0,"#ffba79","#231a1a","#f5f6ea"],[0,"#afcaff","#121625","#ff969e"]][Math.floor(Math.random()*3)],c=guide.colors;c[0]=m[1];c[1]=m[2];c[2]=m[2];c[5]=m[3];c[7]=m[3];c[8]=onColor(c[1]);styleGuide()}
function refreshGuide(){
 for(const id of ['size','space','radius','speed'])$('#o'+id).textContent=guide[id]+(id==='speed'?'ms':'px')
 const c=guide.colors,a=lum(c[1]),b=lum(c[8]),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
 $('#board').innerHTML=guideSvg(guide)
 $('#sampleLine').innerHTML=`<button style="font-family:${esc(guide.font)},sans-serif;font-size:${guide.size}px;border-radius:${guide.radius}px;color:${onColor(c[0])};background:${c[0]};transition:transform ${guide.speed}ms" onclick="this.textContent=this.textContent==='Try button'?'Selected ✓':'Try button'">Try button</button><small>Text on canvas · ${ratio.toFixed(2)}∶1 · ${ratio>=4.5?'AA contrast':'Increase contrast'}</small>`
 write('guide',guide)
}

