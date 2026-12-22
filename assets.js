const inksets={
 commerce:{
 Cart:'M2 4H5L8 16H19L22 7H6M10 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0M19 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0',
 Bag:'M5 7H19L21 21H3ZM8 10V6A4 4 0 0 1 16 6V10',
 Wallet:'M20 9H14A3 3 0 1 0 14 15H20ZM20 8V6H5A2 2 0 0 1 5 2H16V6M3 4V19Q3 21 5 21H20V16',
 Card:'M2 5H22V19H2ZM2 10H22M6 15H10',
 Coupon:'M3 5H21V9Q15 12 21 15V19H3V15Q9 12 3 9ZM13 6V8M13 11V13M13 16V18',
 Receipt:'M5 3L8 5L12 3L16 5L19 3V21L15 19L12 21L9 19L5 21ZM9 10H15M9 14H13',
 Tag:'M3 3H12L22 13L13 22L3 12ZM9 8A1 1 0 1 1 7 8A1 1 0 1 1 9 8',
 Gift:'M2 8H22V12H2ZM4 12V21H20V12M12 8V21M12 8C1 9 6-4 12 8C19-4 23 9 12 8',
 Package:'M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22M7 5L16 10',
 Shop:'M3 10L5 4H19L21 10Q19 15 15 10Q12 14 9 10Q5 14 3 10M5 13V21H19V13M10 21V16H14V21',
 Coins:'M3 6A8 3 0 1 1 19 6A8 3 0 1 1 3 6M3 6V17C3 22 19 22 19 17V6M3 12C3 17 19 17 19 12',
 Discount:'M5 19L19 5M10 7A3 3 0 1 1 4 7A3 3 0 1 1 10 7M20 17A3 3 0 1 1 14 17A3 3 0 1 1 20 17',
 Refund:'M4 5V11H10M4 11A8 8 0 1 1 6 18M12 8V13L15 14',
 Shipping:'M2 17V5H14V17H8M14 9H18L22 14V17H20M8 18A2 2 0 1 1 4 18A2 2 0 1 1 8 18M20 18A2 2 0 1 1 16 18A2 2 0 1 1 20 18',
 Bank:'M2 9L12 3L22 9ZM6 12V17M12 12V17M18 12V17M3 21H21',
 Secure:'M4 6L12 2L20 6V13Q20 18 12 22Q4 18 4 13ZM8 12L11 15L16 9'
 },creative:{
 Cursor:'M4 3L21 11L14 13L12 21Z',Vector:'M3 4L17 8L21 16L16 21L8 17ZM3 4L12 13M14 13A1 1 0 1 1 12 13A1 1 0 1 1 14 13',
 Layers:'M2 8L12 3L22 8L12 13ZM3 13L12 17L21 13M3 17L12 21L21 17',
 Grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
 Crop:'M7 2V17H22M2 7H17V22',Frame:'M7 2L5 22M19 2L17 22M2 7H22M2 17H22',
 Pen:'M4 15L17 2L22 7L9 20L2 22ZM14 5L19 10',
 Contrast:'M12 3A9 9 0 1 1 12 21A9 9 0 1 1 12 3V21M15 6V18M18 7V17',
 Sparkle:'M11 3Q11 12 2 13Q10 13 11 22Q12 13 20 13Q11 12 11 3M19 2V8M16 5H22',
 Palette:'M12 3A9 9 0 1 0 12 21Q15 20 14 17Q13 14 18 14Q22 14 21 10Q20 3 12 3M7 12H8M10 8H11M15 8H16',
 Layout:'M3 4H21V20H3ZM3 9H21M9 9V20',
 Align:'M3 3V21M7 6H16V10H7ZM7 14H21V18H7Z',
 Code:'M7 7L2 12L7 17M17 7L22 12L17 17M14 3L10 21',
 Terminal:'M3 4H21V20H3ZM7 9L10 12L7 15M13 15H17',
 File:'M5 3H14L20 9V21H5ZM14 3V9H20M9 13H16M9 17H14',
 Typography:'M3 7V4H21V7M12 4V20M8 20H16'
 }}
for(const [id,name,tint] of [['commerce','Checkout icons','#99eddb'],['creative','Studio icons','#d0acff']]){
 const map=inksets[id];special(id,name,'Icons',Object.keys(map),'Adjust and export original SVG symbols for '+(id==='commerce'?'commerce and payments.':'design and development.'),'svg vector')
 const x=by(id);x.info=x.variants.length+' SVGs';x.bg=tint;x.cover=`<div class="tiles">${Object.values(map).slice(0,8).map(d=>`<span style="background:#ffffff66;color:#17131c"><svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none" stroke-linejoin="round"><path d="${d}"/></svg></span>`).join('')}</div>`
}
function symbolArt(x,i,color='currentColor',size=24,stroke=1.8){
 return x.id==='outline'?vector(i,color,size,stroke):`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${x.variants[i]}"><path d="${inksets[x.id][x.variants[i]]}"/></svg>`
}
const scenes=[
 ['Lift off','Onboarding','M-30 18Q-29-32 0-51Q29-32 30 18L15 34H-15ZM-12 41L0 58L12 41Z','<circle cy="-11" r="12" fill="#fef8ff"/><path d="M-25 4L-42 32L-18 23M25 4L42 32L18 23" fill="#ff997e"/>'],
 ['New mail','Messages','M-58-30H58V40H-58Z','<path d="M-58-30L0 13L58-30M-58 40L-10 6M58 40L10 6" fill="#fff6ec"/><circle cx="46" cy="-28" r="19" fill="#fe9fc5"/><path d="M39-28L44-23L54-34"/>'],
 ['Quiet inbox','Empty state','M-56 5L-39-35H39L56 5V40H-56Z','<path d="M-56 5H-23Q0 38 23 5H56V40H-56Z" fill="#fff6ed"/><path d="M-21-50L-32-63M0-52V-70M21-50L32-63"/>'],
 ['Off course','Error and 404','M-38 0A38 38 0 1 1 38 0A38 38 0 1 1-38 0Z','<path d="M-12-5Q-6-35 10-18Q21-7 2 5V12M2 20V21"/><path d="M-39-7C-112 30 35 60 61 20Q66 9 40-4" fill="none"/>'],
 ['Good to go','Success','M-46 0A46 46 0 1 1 46 0A46 46 0 1 1-46 0Z','<path d="M-22 1L-6 18L25-16" stroke="#fffaf4" stroke-width="13"/><path d="M-22 1L-6 18L25-16" stroke-width="5"/>'],
 ['Safe space','Privacy','M-44-33L0-51L44-33V1Q44 33 0 53Q-44 35-44 1Z','<rect x="-20" y="-5" width="40" height="31" rx="6" fill="#fff5dd"/><path d="M-12-5V-17A12 12 0 0 1 12-17V-5M0 7V15" fill="none"/>'],
 ['Fresh file','File management','M-56-31Q-56-40-47-40H-9L5-25H45Q58-25 58-13V39H-56Z','<path d="M-45-17H49V32H-45Z" fill="#fff6ea"/><path d="M-60-4H62L53 42H-55Z" fill="#ffa5cd"/><path d="M-9 19H9M0 10V28"/>'],
 ['Good signal','Offline recovery','M-31 31A23 23 0 0 1-30-15A32 32 0 0 1 32-8A20 20 0 1 1 35 31Z','<path d="M-12 4V10M12 4V10M-5 16Q0 20 5 16M-31-47L-37-57M0-54V-65M31-47L37-57"/>']
]
function sceneSVG(i,color='#c1a0ff',v=0){
 const [name,,shape,detail]=scenes[i]
 return `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="240" viewBox="0 0 360 240" role="img" aria-label="${name}"><g stroke="#191422" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="180" cy="202" rx="73" ry="7" fill="#211623" opacity=".18" stroke="none"/><g transform="translate(180 118) rotate(${v===1?8:-9}) scale(1.29)"><path d="${shape}" fill="#1c1424" transform="translate(4 5)"/><path d="${shape}" fill="${color}"/><g fill="none">${detail}</g></g>${v===2?'':`<path d="M68 35Q70 62 48 64Q69 66 70 87Q72 66 91 64Q70 61 68 35Z" fill="#e5ff70"/><path d="M293 124Q295 148 274 150Q294 152 295 173Q297 152 315 150Q295 147 293 124Z" fill="#ff99c3"/><circle cx="277" cy="68" r="7" fill="#ff9667"/><path d="M59 135L75 151M57 152L76 134"/>`}</g></svg>`
}
scenes.forEach(([name,tag],i)=>{
 const color=['#c09aff','#fdcd77','#9ae7cf','#ff9468','#cafa77','#fc9fce','#ffde72','#8bdcff'][i]
 items.push({name,id:'art-'+i,idx:i,color,type:'Illustrations',author:'Oddkit',license:'MIT',key:'illustration svg vector artwork '+tag,desc:tag+' artwork with editable color and a transparent background.',variants:['Sticker','Tilt','Minimal'],info:tag,cover:sceneSVG(i,color),bg:'#f3ecdd'})
})
function artPage(x){
 main.insertAdjacentHTML('beforeend',`<div class="bench"><div class="line tools"><label class="flex">Accent<input type="color" id="artColor" value="${x.color}"></label><select aria-label="Composition" id="artVariant">${opts(x.variants,0)}</select><button class="outline push" onclick="copy(source)">Copy SVG</button><button class="solid" onclick="download(current.id+'.svg',source,'image/svg+xml')">Download SVG</button></div><div class="artboard"></div></div><div class="intro"><h3>More illustrations</h3></div><div class="grid">${items.filter(o=>o.type==='Illustrations'&&o!==x).slice(0,3).map(card).join('')}</div>`)
 const draw=()=>{source=sceneSVG(x.idx,$('#artColor').value,+$('#artVariant').value);$('.artboard').innerHTML=source}
 $('#artColor').oninput=$('#artVariant').oninput=draw;draw()
}
