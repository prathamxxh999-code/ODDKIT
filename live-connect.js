const oldDoc=doc,oldReact=react
function liveVariants(x){return x.type==='Components'&&liveControls[x.id]?['Gallery','Framed','Compact',...x.variants]:x.variants}
function resolveSample(x,look='Original',embed=false){
 if(x.type!=='Components'||!liveControls[x.id]||typeof look==='object')return x
 let html=thumb(x),css=matchCSS
 if(embed&&html.includes('<figure')){html=html.replaceAll('url(cards.jpg)','var(--oddPhoto)');css=css.replaceAll('url(cards.jpg)','var(--oddPhoto)')+'.spec{--oddPhoto:url(data:image/jpeg;base64,'+cardBytes+')}'}
 const body=liveControls[x.id].toString(),wired=liveSample.toString().replace('/*WIRE*/',()=>body.slice(body.indexOf('{')+1,-1))
 const renderer='function(root,v,locale,state,id){if(v>=3||state!=="default"||'+(look!=='Original')+')return ('+x.fn+')(root,v<3?0:v-3,locale,state,id);return ('+wired+')(root,v,locale,state,id,'+[html,css,matchFX,x.name].map(v=>JSON.stringify(v)).join(',')+')}'
 return {...x,variants:liveVariants(x),fn:{toString:()=>renderer}}
}
doc=(x,...args)=>oldDoc(resolveSample(x,args[6]),...args)
react=(x,...args)=>{const sample=resolveSample(x,args[6],true);return oldReact(sample,...args)+(sample!==x?licenseIcons:'')}
