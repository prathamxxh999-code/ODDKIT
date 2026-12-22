const moreLinks={"UI inspiration":[["Mobbin","Screen flows","mobbin.com"],["Godly","Website curation","godly.website"],["Awwwards","Award-winning websites","www.awwwards.com"],["Land-book","Landing pages","land-book.com"],["Lapa Ninja","Page design","www.lapa.ninja"],["Page Flows","Product journeys","pageflows.com"]],"React libraries":[["React Aria","Accessible controls","react-spectrum.adobe.com","/react-aria/"],["MUI","Material components","mui.com"],["Chakra UI","Component recipes","chakra-ui.com"],["Headless UI","Unstyled components","headlessui.com"],["React Bits","Animated components","reactbits.dev"],["Magic UI","React effects","magicui.design"]],"Animation tools":[["Motion","React animation","motion.dev"],["GSAP","Timeline animation","gsap.com"],["Rive","Interactive graphics","rive.app"],["LottieFiles","Vector animation","lottiefiles.com"]],"Icon libraries":[["Lucide","Stroke icons","lucide.dev"],["Phosphor","Multiple weights","phosphoricons.com"],["Tabler Icons","SVG icon system","tabler.io","/icons"],["Heroicons","Interface symbols","heroicons.com"]],"Illustration":[["unDraw","Recolorable SVGs","undraw.co"],["Blush","Illustration collections","blush.design"],["Storyset","Illustrated scenes","storyset.com"],["Open Doodles","Hand-drawn characters","www.opendoodles.com"]],"3D resources":[["Spline","3D scenes","spline.design"],["Three.js","WebGL examples","threejs.org"],["Poly Haven","Textures and lighting","polyhaven.com"],["Blender","3D modeling","www.blender.org"]],"Typography":[["Google Fonts","Web fonts","fonts.google.com"],["Fontshare","Type families","www.fontshare.com"],["Typewolf","Font pairings","www.typewolf.com"],["Fonts In Use","Type in context","fontsinuse.com"]],"Color & gradients":[["Coolors","Color palettes","coolors.co"],["Adobe Color","Color harmonies","color.adobe.com"],["Color Hunt","Curated colors","colorhunt.co"],["Realtime Colors","Live theme preview","www.realtimecolors.com"]],"Accessibility":[["WCAG","Accessibility guidance","www.w3.org","/WAI/standards-guidelines/wcag/"],["WebAIM","Contrast checker","webaim.org","/resources/contrastchecker/"],["The A11Y Project","Implementation checklist","www.a11yproject.com"],["Stark","Design checks","www.getstark.co"]],"UX research":[["Nielsen Norman Group","Usability research","www.nngroup.com"],["Baymard Institute","E-commerce research","baymard.com"],["Laws of UX","Design principles","lawsofux.com"],["UX Collective","Product design essays","uxdesign.cc"]],"Design tools":[["Figma","Interface design","www.figma.com"],["Penpot","Open design workspace","penpot.app"],["Framer","Website design","www.framer.com"],["Storybook","Component documentation","storybook.js.org"]]}

let dirChoice='All',dirQuery=''
function resources(){
 if(q.trim()&&page==='systems')return browse()
 if(typeof brandMarks==='undefined'){ensureAsset('marks.js',resources,'systems');return}
 const lib={'Design systems':systems,'Motion inspiration':refs,...moreLinks}
 main.innerHTML=`<div class="sectionhead"><h2>Resource directory</h2><span>${Object.values(lib).flat().length} sites · ${Object.keys(lib).length} categories</span></div>
 <div id="cross"></div>
 <div class="dirlinks">${['All',...Object.keys(lib)].map(n=>`<button aria-pressed="${dirChoice===n}" class="${dirChoice===n?'on':''}" onclick="dirChoice=this.textContent;resources()">${n}</button>`).join('')}</div><div id="dirGrid"></div>`
 function filter(){
 dirQuery=search.value;q=dirQuery;crossResults()
 $('#dirGrid').innerHTML=Object.entries(lib).filter(([k])=>dirChoice==='All'||dirChoice===k).map(([k,a])=>{
 let matches=a.filter(n=>(k+' '+n.join(' ')).toLowerCase().includes(dirQuery.trim().toLowerCase()))
 return !matches.length?'':`<h2>${k}</h2><div class="grid dirgrid">${matches.map(([n,author,h,path])=>`<a class="entry" href="https://${h}${path||'/'}" rel="noopener noreferrer" target="_blank"><span class="siteMark" aria-hidden="true">${brandMarks[h]||h==='designspells.com'?siteMark(h):ico(({'UI inspiration':'layout-template','Color & gradients':'palette','Illustration':'image','3D resources':'box','UX research':'book-open','Typography':'text-cursor-input','Design tools':'layers'})[k]||'globe')}</span><div><b>${n}</b><div class="sub">${author}</div></div><span class="push">${ico('external-link',17)}</span></a>`).join('')}</div>`}).join('')||'<div class="empty">No matching sites.<button class="outline" onclick="search.value=dirQuery=\'\';dirChoice=\'All\';resources()">Reset search</button></div>'
 }
 filter()
 const strip=$('.dirlinks'),selected=strip.querySelector('.on')
 if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=selected.getBoundingClientRect().left-strip.getBoundingClientRect().left-14
}
function svgStyle(x,i,size){
 let art=symbolArt(x,i,$('#color').value,size,+$('#stroke').value)
 const shape=$('#iconShape').selectedIndex
 if(!shape)return art
 return art.replace('><path',`><rect width="24" height="24" rx="${shape===1?12:shape===2?6:0}" fill="${$('#backColor').value}" stroke="none"/><g transform="translate(4 4) scale(.666667)"><path`).replace('</svg>','</g></svg>')
}
