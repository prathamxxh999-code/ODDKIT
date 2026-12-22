const domains=[
 ['E-commerce','help shoppers compare options and check out without losing their cart','pricing-table cart-line coupon checkout-steps rating commerce'],
 ['Fintech','help people understand a transaction and verify a transfer','stat table otp-verification line date-range commerce'],
 ['Health & wellness','let a visitor book a check-in and control reminder preferences','date-picker stepper radio phone-input toggle art-5'],
 ['SaaS','take a new team from an empty workspace to its first project','empty-state dialog file-upload tabs command-palette art-6'],
 ['Travel','find a destination and schedule an itinerary that works across time zones','combobox date-range carousel filter-bar card art-0'],
 ['Education','help a learner discover a course and resume a lesson','accordion progress-bar video list tree art-4'],
 ['Creator tools','turn a creative brief into an organized project','editor multi-select file-upload split creative art-6'],
 ['Portfolio','show selected work and lead visitors to a project inquiry','hero carousel testimonial textarea cta creative'],
 ['Productivity','find a task quickly, assign it and track its progress','command-palette avatar checkbox timeline toast art-2'],
 ['Media & entertainment','browse a collection, preview a clip and save favorites','carousel video tabs icon-button tag art-1'],
 ['Community','introduce someone to a group and help them write their first post','sign-up editor avatar dropdown-menu badge art-1'],
 ['Real estate','compare listings and request a viewing','card slider filter-bar date-picker form-validation art-7']
]
const tasks=[['First visit','Explain the value in one sentence. Offer one clear starting action.','hero stepper'],['Discovery','Use a searchable list with filters and a helpful no-results recovery.','combobox filter-bar'],['Decision','Compare two choices and make the trade-offs explicit.','radio details'],['Confirmation','Show what changed and a safe way to undo or correct it.','dialog alert'],['Returning user','Let the visitor pick up where they left off.','timeline breadcrumbs']]
const moods=[['Acid pop','#E3FF60','#17151C','#FC9DD4','rounded type, playful sticker art and bold contrast'],['Editorial','#FFBA8A','#201D20','#FBF4DB','oversized serif headings, fine rules and expressive spacing'],['Deep glass','#B9A0FF','#19172B','#79E7FA','translucent layers and directional gradients'],['Soft studio','#C2EBDC','#153338','#FCE0AD','generous spacing, quiet shadows and friendly line art'],['Monochrome','#FFFFFF','#171719','#CCCBD2','a crisp grid, bold type and restrained borders'],['Retro print','#FFAEF2','#32213C','#FFD86E','ink outlines, graphic shapes and offset shadows']]
const beats=['orbit','reveal','burst','ripple','flip','typewave','bounce','aurora']
let setup=read('idea',[3,0,0,2]),brief='',briefIds=[],savedIdeas=read('ideas',[])
function ideas(){
 main.innerHTML=`<div class="intro"><h1>Idea studio</h1><p>Describe a product to match a layout, palette, interaction and set of React components.</p></div>
 <div class="line controls ideacontrol">${[domains,tasks,moods,beats.map(id=>[by(id).name])].map((a,i)=>`<label>${['Industry','Screen','Style','Motion'][i]}<select onchange="setup[${i}]=+this.value;compose()">${opts(a.map(b=>b[0]),setup[i])}</select></label>`).join('')}<button class="solid" onclick="setup=[12,5,6,8].map(n=>Math.floor(Math.random()*n));ideas()">${ico('sparkles',17)} Shuffle</button></div>
 <div id="concept"></div><div id="savedIdeas"></div><div class="intro"><h2>Build this flow</h2></div><section id="matches" class="grid"></section>`
 ideaBox();compose()
}
function compose(){
 write('idea',setup)
 const [d,t,m,b]=setup,domain=domains[d],task=tasks[t],mood=moods[m],motion=by(beats[b])
 briefIds=[...new Set([...domain[2].split(' '),...task[2].split(' '),motion.id])]
 const palette=mood.slice(1,4),hero=ideaHero(d);briefIds=[hero.id,...briefIds.filter(id=>id!==hero.id&&id!=="hero")]
 brief=(setup[4]?setup[4]+"\n\n":"")+`Create a responsive ${domain[0]} web experience to ${domain[1]}. Focus on the ${task[0].toLowerCase()} screen. ${task[1]}\n\nUse ${mood[0].toLowerCase()} styling with ${mood[4]}. Palette: ${palette.join(', ')}. Build in React using ${briefIds.map(id=>by(id).name).join(', ')}.\n\nMotion direction: ${motion.desc} Provide a still alternative. Plan loading, empty, error, success and permission states. Test keyboard operation, visible focus, RTL, localized copy, contrast and narrow screens.`
 $('#concept').innerHTML=`<section class="concept" style="--tone:${mood[1]};--sheet:${mood[2]}"><div><span class="tag">${domain[0]} · ${task[0]}</span><h2>${mood[0]}</h2><p>Design a flow to ${domain[1]}. ${task[1]}</p><div class="line">${palette.map(c=>`<button class="swatch" onclick="copy('${c}')"><i style="background:${c}"></i>${c}</button>`).join('')}</div></div></section><div class="line ideabtn"><button class="solid" onclick="copy(brief)">${ico('copy',16)}Copy prompt</button><button class="outline" onclick="saveIdea()">${ico('heart',16)}Save idea</button><button class="outline" onclick="download('oddkit-brief.txt',brief)">Download brief</button><button class="outline" onclick="bundle({id:'oddkit-flow',variants:briefIds.filter(id=>by(id).fn)})">Download React files</button></div><details class="promptDetail"><summary>Full design prompt</summary><p>${esc(brief)}</p></details>`
 const preview=document.createElement('iframe');preview.className='ideaFrame';preview.title='Interactive layout suggestion';preview.srcdoc=doc(hero);preview.onload=()=>{const landing=preview.contentDocument?.querySelector('.landing');if(!landing)return;preview.contentDocument.querySelector('main').style.background=palette[1];landing.style.setProperty('--back',palette[1]);landing.style.setProperty('--fg',palette[0]);landing.querySelector('.barHero span').textContent=task[0];landing.querySelector('h2').style.fontFamily=m===1?'Georgia':'Arial';landing.querySelector('button').style.cssText='background:'+palette[2]+';color:'+onColor(palette[2]);};$('#concept').prepend(preview);$('#matches').innerHTML=briefIds.map(id=>card(by(id))).join('')
 $('#savedIdeas').innerHTML=savedIdeas.length?`<div class="intro"><h3>Saved ideas</h3></div><div class="line">${savedIdeas.map(([d,t,m,b],i)=>`<button class="outline" onclick="setup=savedIdeas[${i}].slice();ideas()">${domains[d][0]} · ${tasks[t][0]} · ${moods[m][0]} · ${by(beats[b]).name}</button>`).join('')}</div>`:''
}
function saveIdea(){
 if(savedIdeas.some(a=>String(a)===String(setup)))return toast('Already in saved ideas')
 savedIdeas.unshift(setup.slice());if(write('ideas',savedIdeas))toast('Idea saved in this browser');compose()
}
