// Original Oddkit samples. MIT.
;(() => {
add(7,'table','Data table','Sort, filter, select and inspect transactions in a scrollable ledger.', ['Transactions','12,000 rows','Mixed values'],function(root,variant,locale,state){
  root.innerHTML = `<style>
    .ledger table{width:100%;table-layout:fixed;border-spacing:0}
    .ledger td,.ledger th{padding:0 .45rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start;border-block-end:1px solid var(--line)}
    .ledger td{height:max(4rem,48px)}
    .ledger{overflow-anchor:none;scroll-padding-block-start:max(3rem,48px)}
    .ledger th{background:var(--paper);position:sticky;top:0;z-index:1}
    .ledger button[data-id]{white-space:normal;overflow-wrap:anywhere;text-align:start;line-height:1.15;font-size:.83rem}.ledger button{border:none;background:none;padding-inline:.35rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .ledger td button{text-decoration:underline;text-underline-offset:.2rem}
    .ledger label{display:grid;place-items:center;min-height:44px}
    .ledger tr:has(input:checked){background:var(--soft)}
    .ledger :focus-visible{outline-offset:-3px}
  </style>
  <section class="box col" style="max-width:100%;padding:1rem">
    <div class="row"><strong>Transactions</strong><input type="search" placeholder="Filter by client" aria-label="Filter by client" style="margin-inline-start:auto"></div>
    <div class="ledger" role="region" aria-label="Transactions" tabindex="0" style="overflow:auto;max-height:20rem">
      <table aria-label="Transactions"><colgroup><col style="width:4rem"><col><col style="width:10rem"><col style="width:8rem"></colgroup>
        <thead><tr><th><label><input type="checkbox" aria-label="Select all filtered rows"></label></th>
        ${['Client','Total','Status'].map(s=>'<th><button type="button">'+s+' ↕</button></th>').join('')}</tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <div class="row"><small role="status"></small><label class="row">Client width <input type="range" min="10" max="32" value="13"></label></div>
    <p hidden class="muted" role="status" style="overflow-wrap:anywhere"></p>
  </section>`
  const $ = s => root.querySelector(s), wrap = $('.ledger'), body = $('tbody'), all = $('thead input')
  const names = ['Orbit Studio','Studio Aria','Atelier 42','Northwind Creative & Digital','वसंत','أطلس','Goodday']
  const money = new Intl.NumberFormat(locale,{style:'currency',currency:'USD'}), number = n => n.toLocaleString(locale)
  const rows = Array.from({length:variant===1?12000:18},(_,i)=>[names[i%7]+(i>6?' '+number(i+1):''),i%7===3?null:variant===2&&i%4===0?'Credit':(3200+i*14513)%213901/100,['Paid','Pending','Paid','Refunded'][i%4],i])
  let view=[], sort=-1, dir=1, busy=state==='loading', timer, start=-1, end=-1
  const selected = new Set(), collator = new Intl.Collator(locale,{numeric:true})
  function update(){
    const n=view.reduce((a,r)=>a+selected.has(r[3]),0)
    all.disabled=!view.length
    all.checked=n>0&&n===view.length
    all.indeterminate=n>0&&n<view.length
    $('small').textContent=busy?'Loading…':number(view.length)+' rows · '+number(selected.size)+' selected'
  }
  function draw(force=false){
    const h=Math.max(48,parseFloat(getComputedStyle(document.documentElement).fontSize)*4)
    const a=Math.max(0,Math.floor(wrap.scrollTop/h)-6), b=Math.min(view.length,a+Math.ceil(wrap.clientHeight/h)+14)
    if(!force&&a===start&&b===end) return
    start=a;end=b
    const spacer=n=>n?`<tr aria-hidden="true"><td colspan="4" style="height:${n*h}px;border:0"></td></tr>`:''
    if(!view.length){body.innerHTML='<tr><td colspan="4">'+(busy?'Loading…':state==='error'?'Records unavailable':state==='empty'?'No transactions yet':'No matching clients')+'</td></tr>';return}
    const focused=body.contains(document.activeElement)?document.activeElement:null
    body.innerHTML=spacer(a)+view.slice(a,b).map(([name,value,status,id],i)=>`<tr aria-rowindex="${a+i+2}">
      <td><label><input type="checkbox" data-id="${id}" aria-label="Select ${name}" ${selected.has(id)?'checked':''}></label></td>
      <td><button type="button" data-id="${id}" title="${name}">${name}</button></td>
      <td>${value==null?'Missing':typeof value==='string'?value:money.format(value)}</td><td>${status}</td></tr>`).join('')+spacer(view.length-b)
    if(focused) (body.querySelector(focused.tagName+'[data-id="'+focused.dataset.id+'"]')||wrap).focus({preventScroll:true})
  }
  function refresh(){
    const q=$('input[type=search]').value.toLocaleLowerCase(locale).trim()
    view=busy||state==='empty'||state==='error'?[]:rows.filter(r=>r[0].toLocaleLowerCase(locale).includes(q))
    if(sort>=0)view.sort((a,b)=>{
      const x=a[sort],y=b[sort]
      if(x==null||y==null)return (x==null)-(y==null)
      if(typeof x!==typeof y)return typeof x==='number'?-dir:dir
      return dir*(typeof x==='number'?x-y:collator.compare(x,y))
    })
    $('p').hidden=true
    $('table').setAttribute('aria-rowcount',view.length+1)
    wrap.scrollTop=0;draw(true);update()
  }
  const heads=root.querySelectorAll('th button')
  heads.forEach((button,i)=>button.onclick=()=>{
    dir=sort===i?-dir:1;sort=i
    heads.forEach((b,j)=>{
      b.parentElement.setAttribute('aria-sort',i!==j?'none':dir===1?'ascending':'descending')
      b.textContent=b.textContent.slice(0,-1)+(i!==j?'↕':dir===1?'↑':'↓')
    })
    refresh()
  })
  $('input[type=search]').oninput=e=>{if(!e.isComposing) refresh()}
  $('input[type=search]').oncompositionend=refresh
  const range=$('input[type=range]')
  range.oninput=()=>{$('table').style.minWidth=(22+Number(range.value))+'rem'}
  range.oninput()
  all.onchange=()=>{for(const r of view)all.checked?selected.add(r[3]):selected.delete(r[3]);draw(true);update()}
  body.onchange=e=>{const id=Number(e.target.dataset.id);e.target.checked?selected.add(id):selected.delete(id);update()}
  body.onclick=e=>{const btn=e.target.closest('button');if(!btn)return;const [name,v,s]=rows[btn.dataset.id];$('p').hidden=false;$('p').textContent=name+' · '+(typeof v==='number'?money.format(v):v??'Missing')+' · '+s}
  wrap.onscroll=()=>draw()
  const observer=new ResizeObserver(()=>draw(true)); observer.observe(wrap)
  refresh()
  if(busy)timer=setTimeout(()=>{busy=false;refresh()},1300)
  return ()=>{observer.disconnect();clearTimeout(timer)}
},['loading','empty','error'],'The large sample renders a buffered window of rows. Null values sort last. Adjust the client column with the slider and select a name to see the full record.')

add(7,'list','List','Select files individually or as a collection.', ['Files','Compact','Reading list'],function(root,variant,locale,state){
  const items=variant===2?['The art of type','Visual rhythm','Designing for change']:['Research notes.pdf','Brand colors.css','Icons.svg']
  root.innerHTML=`<section class="box col"><div class="row"><strong>${variant===2?'Read later':'Design files'}</strong><button type="button" style="margin-inline-start:auto" ${state!=='default'?'disabled':''}>Select all</button></div>
    ${state==='empty'?'<p>Nothing saved yet.</p>':items.map((s,i)=>`<label class="row" style="min-height:${variant===1?44:60}px;border-top:1px solid var(--line);padding-block:${variant===1?0:'.5rem'}"><input type="checkbox" ${state==='disabled'?'disabled':''}><span>${s}</span><small class="muted" style="margin-inline-start:auto">${[32,16,8][i].toLocaleString(locale)} ${variant===2?'min':'KB'}</small></label>`).join('')}
    <small role="status"></small></section>`
  const btn=root.querySelector('button'),inputs=Array.from(root.querySelectorAll('input'))
  function update(){const n=inputs.filter(i=>i.checked).length;btn.textContent=n&&n===inputs.length?'Clear selection':'Select all';root.querySelector('small[role]').textContent=n.toLocaleString(locale)+' selected'}
  btn.onclick=()=>{const on=inputs.some(c=>!c.checked);inputs.forEach(c=>c.checked=on);update()}
  inputs.forEach(c=>c.onchange=update);update()
},['disabled','empty'])

add(7,'card','Content card','Present a resource with a reversible save action.', ['Gradient','Minimal','Outlined'],function(root,variant,locale,state){
  root.innerHTML=`<article class="box col" style="${variant===2?'box-shadow:none;border:2px solid var(--accent)':''}">
  ${variant===0?'<div style="border-radius:12px;height:8rem;background:radial-gradient(ellipse at 70% 120%,#ffcfaa 25%,transparent 60%),linear-gradient(140deg,#5739cc,#bf95ff 60%,#f9dce2)"></div>':''}
  <small class="muted">Field notes · ${(6).toLocaleString(locale)} min read</small>
  <h2>Building a color scale</h2><p>How to choose shades that work on light and dark surfaces.</p>
  <button type="button" aria-pressed="false" style="align-self:flex-start" ${state==='disabled'?'disabled':''}>Save article</button></article>`
  const b=root.querySelector('button')
  b.onclick=()=>{const save=b.getAttribute('aria-pressed')==='false';b.setAttribute('aria-pressed',save);b.textContent=save?'✓ Saved':'Save article';b.classList.toggle('primary',save)}
},['disabled'],'Save state lasts for the current preview.')

add(7,'avatar','Avatar group','Identify teammates with initials and expand an overflow count.', ['Stacked','Rounded','Single'],function(root,variant,locale,state){
  const names=['Ava Li','Rina Rao','Omar Ali','Sol Lin','Luca Zen','May Park'].slice(0,variant===2?1:6)
  let expanded=false
  root.innerHTML='<div class="row" style="justify-content:center"><div class="row" style="gap:0;justify-content:center"></div><button type="button"></button></div><p style="margin-top:12px;text-align:center" role="status"></p>'
  function render(){
    const more=root.querySelector('button')
    root.querySelector('.row .row').innerHTML=names.slice(0,expanded?6:3).map((name,i)=>`<button type="button" aria-label="${name.split(' ').map(n=>n[0]).join('')} · ${name}" title="${name}" style="background:${['#6041ba','#963463','#126556','#8b440a','#345489','#534460'][i]};color:white;padding:0;border:3px solid var(--paper);border-radius:${variant===1?'14px':'50%'};width:3.6rem;height:3.6rem;min-width:44px;margin-inline-start:${i&&variant===0?'-.55rem':'0'}">${state==='empty'?'?':name.split(' ').map(n=>n[0]).join('')}</button>`).join('')
    root.querySelectorAll('.row .row button').forEach(b=>b.onclick=()=>root.querySelector('p').textContent=b.title)
    more.hidden=names.length<=3;more.setAttribute('aria-expanded',expanded);more.textContent=expanded?'Show fewer':'+'+(names.length-3).toLocaleString(locale);more.setAttribute('aria-label',expanded?'Show fewer':more.textContent+' · Show all teammates')
  }
  root.querySelector('button').onclick=()=>{expanded=!expanded;render()};render()
},['empty'])

add(7,'timeline','Timeline','Follow a project through dated milestones.', ['Vertical','Activity feed'],function(root,variant,locale,state){
  const fmt=new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeZone:'UTC'})
  root.innerHTML=`<section class="box col"><h3>${variant?'Activity':'Release plan'}</h3>
  ${state==='empty'?'<p>No updates yet.</p>':(variant?['Ari published the kit','Mira approved changes','Sky added icons']:['✓ Draft complete','✓ Review complete','In progress · Publish']).map((s,i)=>`<div style="border-inline-start:3px solid var(--accent);padding-inline-start:1rem"><strong>${s}</strong><br><small class="muted">${fmt.format(Date.UTC(2026,3,variant?12-i:10+i))}</small></div>`).join('')}</section>`
},['empty'])

add(7,'tree','Tree view','Explore nested folders with the keyboard or pointer.', ['Project','Collections'],function(root,variant,locale,state){
  const groups=variant?[['Favorites','Illustration','Type'],['Archive','2025','2024']]:[['Components','Button.jsx','Menu.jsx'],['Tokens','Color.css','Space.css']]
  root.innerHTML=`<section class="box col"><strong>Explorer</strong>${state==='empty'?'No folders':`<div role="tree" aria-label="Files">${groups.map(([name,...files],i)=>`<div role="treeitem" tabindex="${i?-1:0}" aria-expanded="${!i}"><div class="row" style="min-height:44px;cursor:pointer"><span aria-hidden="true">${i?'+':'−'}</span>${name}</div><div role="group" style="padding-inline-start:1.5rem" ${i?'hidden':''}>${files.map(f=>`<div role="treeitem" tabindex="-1" style="padding:.65rem;cursor:pointer;min-height:44px">${f}</div>`).join('')}</div></div>`).join('')}</div>`}<p class="muted" role="status"></p></section>`
  const items=Array.from(root.querySelectorAll('[role=treeitem]'))
  function move(el){if(!el)return;items.forEach(t=>t.tabIndex=t===el?0:-1);el.focus()}
  for(const el of items){
    const group=el.querySelector('[role=group]')
    function activate(){
      move(el)
      if(!group){root.querySelector('p').textContent='Selected · '+el.textContent;return}
      group.hidden=!group.hidden;el.setAttribute('aria-expanded',!group.hidden);el.querySelector('span').textContent=group.hidden?'+':'−'
    }
    el.onclick=e=>{e.stopPropagation();activate()}
    el.onkeydown=e=>{
      e.stopPropagation()
      const visible=items.filter(t=>!t.closest('[hidden]')),i=visible.indexOf(el),rtl=getComputedStyle(el).direction==='rtl'
      switch(e.key){
        case 'Enter':case ' ':activate();break
        case 'ArrowDown':move(visible[i+1]);break
        case 'ArrowUp':move(visible[i-1]);break
        case 'Home':move(visible[0]);break
        case 'End':move(visible.at(-1));break
        case rtl?'ArrowLeft':'ArrowRight':if(group)group.hidden?activate():move(group.firstElementChild);break
        case rtl?'ArrowRight':'ArrowLeft':if(group&&!group.hidden)activate();else move(el.parentElement.closest('[role=treeitem]'));break
        default:return
      }
      e.preventDefault()
    }
  }
},['empty'])

add(7,'details','Key-value details','Pair descriptive labels with localized values.', ['Order','Stacked'],function(root,variant,locale,state){
  const price=new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format(1200)
  const date=new Date(Date.UTC(2026,4,14)).toLocaleDateString(locale,{dateStyle:'long',timeZone:'UTC'})
  root.innerHTML=`<section class="box"><h3>Order details</h3><dl>${[['Reference','GL-4281'],['Purchased',date],['Total',price]].map(([k,v])=>`<div class="${variant?'col':'row'}" style="justify-content:space-between;gap:4px;border-top:1px solid var(--line);padding-block:12px"><dt class="muted">${k}</dt><dd style="margin:0;font-weight:600">${state==='empty'?'Unavailable':v}</dd></div>`).join('')}</dl></section>`
},['empty'])

function trend(root,variant,locale,state,id){
  const spark=id==='sparkline', bars=id==='bar', area=id==='area'
  const values=[16,32,24,43,38,62,56,78,64,94,76,104].map((v,i)=>{
    if(state==='zero')return 0
    if(state==='missing'&&i%4===1)return null
    if(state==='negative')return v-50
    if(state==='large')return v*1e9
    return v
  })
  const fmt=new Intl.NumberFormat(locale), compact=new Intl.NumberFormat(locale,{notation:'compact',maximumFractionDigits:1})
  const labels=values.map((v,i)=>new Date(Date.UTC(2026,i,1)).toLocaleDateString(locale,{month:'short',timeZone:'UTC'}))
  root.innerHTML=`<section class="box col" style="max-width:${variant?'25rem':spark?'24rem':'34rem'};gap:.6rem;padding:${variant?'1.5rem':'1rem'};overflow-wrap:anywhere">
    <div class="row" style="justify-content:space-between"><strong>Net orders</strong>
      <select aria-label="Time span"><option value="12">Full year</option><option value="6">Last 6 months</option></select>
    </div><div role="status"></div><div class="plot"></div>
    <details><summary style="cursor:pointer;min-height:44px;padding-block:.55rem">Monthly values</summary>
      <table style="width:100%"><thead><tr><th scope="col">Month</th><th scope="col">Orders</th></tr></thead><tbody></tbody></table>
    </details></section>`
  const $=s=>root.querySelector(s)
  function render(){
    const start=12-Number($('select').value), data=values.slice(start), names=labels.slice(start)
    const nums=data.filter(v=>v!=null), total=nums.reduce((a,v)=>a+v,0)
    const lo=Math.min(0,...nums), hi=Math.max(0,...nums), span=hi-lo||1
    const h=spark?80:172,w=380, step=w/data.length
    const x=i=>12+(i+.5)*step, y=v=>10+(hi===lo?h/2:(hi-v)/span*h), baseline=y(0)
    const dashed=variant&&!bars?'stroke-dasharray="7 5"':''
    const accent='var(--accent)'
    let svg=''
    for(const line of new Set([lo,hi,0])){
      svg+=`<path d="M12 ${y(line)}h380" fill="none" stroke="${line?'var(--line)':'var(--muted)'}" stroke-width="1.2"/>`
    }
    data.forEach((v,i)=>{
      const label=names[i]+': '+(v==null?'Missing':fmt.format(v))
      if(v==null){
        svg+=`<path stroke="var(--muted)" d="M${x(i)-4} ${baseline-4}l8 8m0-8l-8 8" stroke-width="2"><title>${label}</title></path>`
        return
      }
      if(bars){
        svg+=`<rect x="${x(i)-step*.32}" y="${Math.min(baseline,y(v))}" width="${step*.64}" height="${Math.max(2,Math.abs(baseline-y(v)))}" fill="${variant?'var(--soft)':accent}" stroke="${accent}" stroke-width="2" rx="${variant?1:5}"><title>${label}</title></rect>`
        return
      }
      const prev=data[i-1]
      if(prev!=null){
        const path=`M${x(i-1)} ${y(prev)}L${x(i)} ${y(v)}`
        if(area)svg+=`<path d="${path}V${baseline}H${x(i-1)}Z" fill="${accent}" opacity=".22"/>`
        svg+=`<path d="${path}" fill="none" stroke="${accent}" stroke-width="3.5" stroke-linecap="round" ${dashed}/>`
      }
    })
    if(!bars)data.forEach((v,i)=>{
      if(v!=null)svg+=`<circle cx="${x(i)}" cy="${y(v)}" r="${spark?2:4.5}" fill="var(--paper)" stroke="${accent}" stroke-width="3"><title>${names[i]} · ${fmt.format(v)}</title></circle>`
    })
    $('[role=status]').innerHTML=state==='empty'?'No orders recorded':`<strong style="font-size:1.75rem;letter-spacing:-.04em">${compact.format(total)}</strong> <small class="muted">${nums.length===data.length?'total':'reported · × missing'}</small>`
    $('.plot').innerHTML=state==='empty'?'':`<div class="row muted"><small>Range · ${compact.format(lo)} … ${compact.format(hi)}</small></div><svg role="img" aria-label="Monthly order trend. Values listed below." viewBox="0 0 404 ${h+20}" style="display:block;width:100%;${getComputedStyle(root).direction==='rtl'?'transform:scaleX(-1)':''}">${svg}</svg>
      <div class="row muted" style="justify-content:space-between"><small>${names[0]}</small><small>${names.at(-1)}</small></div>`
    $('details').hidden=state==='empty'
    $('tbody').innerHTML=data.map((v,i)=>`<tr><th scope="row">${names[i]}</th><td style="text-align:center">${v==null?'Missing':fmt.format(v)}</td></tr>`).join('')
  }
  $('select').onchange=render;render()
}
for(const [id,name,desc] of [
  ['line','Line chart','Compare monthly values with clear breaks for missing months.'],
  ['bar','Bar chart','Track net orders above and below a visible zero line.'],
  ['area','Area chart','Fill the distance between the monthly trend and its zero line.'],
  ['sparkline','Sparkline','Show a compact trend with an expandable list of exact values.']
]) add(8,id,name,desc,id==='bar'?['Rounded','Outline']:['Solid','Dashed'],trend,['zero','missing','negative','large','empty'],'Change the period or expand monthly values. Missing points are excluded from the sum and marked with a cross.')

add(8,'donut','Donut chart','Compare traffic sources with labeled segments and a responsive legend.', ['Wide ring','Thin ring'],function(root,variant,locale,state){
  const counts=state==='zero'?[0,0,0]:state==='missing'?[58,null,15]:state==='negative'?[58,-10,15]:[58,27,15].map(n=>state==='large'?n*1e9:n)
  const names=['Search','Direct','Referral'],colors=['#774bd1','#00846f','#bd5b00']
  const fmt=new Intl.NumberFormat(locale)
  root.innerHTML=`<section class="box col" style="overflow-wrap:anywhere"><strong style="text-align:${variant?'center':'start'}">Site visits</strong>
    <div class="row" style="justify-content:space-evenly;gap:1rem">
      <div class="ring" style="width:min(100%,${variant?8:11}rem);position:relative"></div>
      <div style="max-width:100%">${counts.map((v,i)=>`<label class="row" style="min-height:44px;gap:.6rem"><input type="checkbox" ${v==null||v<0?'disabled':'checked'}><span style="background:${colors[i]};width:12px;height:12px;border-radius:50%"></span>${names[i]} · ${v==null?'Missing':fmt.format(v)}</label>`).join('')}</div>
    </div><p role="status"></p></section>`
  const boxes=Array.from(root.querySelectorAll('input'))
  function render(){
    const total=counts.reduce((sum,v,i)=>sum+(boxes[i].checked?v:0),0)
    let offset=0
    const arcs=counts.map((v,i)=>{
      if(!boxes[i].checked||!v)return ''
      const pct=100*v/total
      const arc=`<circle cx="70" cy="70" r="56" pathLength="100" stroke="${colors[i]}" stroke-dasharray="${pct} 100" stroke-dashoffset="${-offset}"><title>${names[i]} · ${fmt.format(v)}</title></circle>`
      offset+=pct;return arc
    }).join('')
    root.querySelector('.ring').innerHTML=`<svg aria-hidden="true" style="display:block;width:100%" viewBox="0 0 140 140"><g transform="rotate(-90 70 70)" fill="none" stroke-width="${variant?10:22}"><circle cx="70" cy="70" r="56" stroke="var(--line)"/>${arcs}</g></svg><b style="position:absolute;inset:20%;display:grid;place-items:center;text-align:center">${total.toLocaleString(locale,{notation:'compact'})}</b>`
    root.querySelector('p').textContent='Selected visits · '+fmt.format(total)+(counts.some(n=>n<0)?' (negative values excluded)':'')
  }
  boxes.forEach(b=>b.onchange=render);render()
},['zero','missing','negative','large'],'Only nonnegative counts contribute to shares. Uncheck a source to recompute the total.')

add(8,'gauge','Gauge','Track progress toward a target on a semicircular scale.', ['Thick','Thin'],function(root,variant,locale,state){
  const value=state==='zero'?0:state==='negative'?-15:state==='large'?160:74
  const fmt=new Intl.NumberFormat(locale,{style:'percent'})
  root.innerHTML=`<section class="box col"><strong style="text-align:${variant?'center':'start'}">Target reached</strong>
    <svg aria-hidden="true" viewBox="0 0 240 130" style="width:100%;max-width:${variant?14:18}rem;margin:auto;${getComputedStyle(root).direction==='rtl'?'transform:scaleX(-1)':''}"><g fill="none" stroke-linecap="round" stroke-width="${variant?8:19}"><path d="M20 110a100 100 0 0 1 200 0" stroke="var(--line)"/><path d="M20 110a100 100 0 0 1 200 0" pathLength="100" stroke="var(--accent)"/></g></svg>
    <output style="text-align:center;font-size:1.5rem;font-weight:700"></output>
    <input aria-label="Target percentage" type="range" min="-25" max="180" value="${value}" ${state==='missing'?'disabled':''}></section>`
  const slider=root.querySelector('input'),arc=root.querySelector('path:last-child')
  slider.oninput=()=>{
    const n=Number(slider.value),label=state==='missing'?'Unavailable':fmt.format(n/100)
    arc.setAttribute('stroke-dasharray',Math.min(100,Math.max(0,n))+' 100')
    arc.style.opacity=n<=0||state==='missing'?0:1
    slider.setAttribute('aria-valuetext',label);root.querySelector('output').textContent=label
  }
  slider.oninput()
},['zero','negative','large','missing'],'The arc stops at the scale endpoints. The label preserves the exact percentage.')

add(8,'heatmap','Heatmap','Find activity peaks in a grid with visible daily counts.', ['Rounded','Square'],function(root,variant,locale,state){
  const days=Array.from({length:28},(_,i)=>new Date(Date.UTC(2026,5,i+1)))
  const long=new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'})
  const week=new Intl.DateTimeFormat(locale,{weekday:'narrow',timeZone:'UTC'})
  const cells=days.map((date,i)=>{
    const value=state==='missing'&&i%4===0?null:state==='zero'?0:(i*i+2*i+9)%19
    const label=value==null?'Missing':value.toLocaleString(locale)+' edits'
    return `<td title="${long.format(date)} · ${label}" style="text-align:center;padding:.45rem 0;border-radius:${variant?0:'.35rem'};background:${value==null?'var(--bg)':value>=10?'var(--accent)':value>0?'var(--soft)':'var(--paper)'};color:${value>=10?'white':'var(--ink)'}"><span class="sr">${long.format(date)} · </span>${value==null?'–':value.toLocaleString(locale)}</td>`
  })
  root.innerHTML=`<section class="box col"><strong>Daily edits</strong>
  <div style="overflow:auto" role="region" aria-label="Daily counts" tabindex="0"><table style="min-width:16rem;width:100%;table-layout:fixed;border-spacing:3px"><caption style="padding-block-end:.55rem">${long.format(days[0])} – ${long.format(days.at(-1))}</caption><thead><tr>${days.slice(0,7).map(d=>`<th scope="col">${week.format(d)}</th>`).join('')}</tr></thead><tbody>${[0,7,14,21].map(i=>'<tr>'+cells.slice(i,i+7).join('')+'</tr>').join('')}</tbody></table></div><small class="muted">Each cell shows a count. A dash means no report.</small></section>`
},['zero','missing'])

function metric(root,variant,locale,state,id){
  const kpi=id==='kpi',currency=variant===0
  const fmt=new Intl.NumberFormat(locale,currency?{style:'currency',currency:'USD'}:{})
  const current=state==='negative'?-132:state==='large'?2.41e12:state==='zero'?0:variant?2610:12480
  const prior=variant?2900:11200
  const delta=new Intl.NumberFormat(locale,{style:'percent',signDisplay:'exceptZero',maximumFractionDigits:1}).format((current-prior)/prior)
  root.innerHTML=`<div class="box col" style="max-width:22rem;overflow-wrap:anywhere">
    <div class="row" style="justify-content:space-between"><strong>${currency?'Net sales':'New visits'}</strong><small class="muted">April</small></div>
    <strong style="font-size:1.9rem;letter-spacing:-.04em"><bdi>${state==='missing'?'Unavailable':fmt.format(current)}</bdi></strong>
    ${kpi&&state!=='missing'?`<div class="row"><span class="pill"><bdi>${delta}</bdi></span><span class="muted">vs. March · <bdi>${fmt.format(prior)}</bdi></span></div>`:'<small class="muted">Monthly total</small>'}
    </div>`
}
add(8,'stat','Stat card','Show a localized monthly metric.',['Currency','Count'],metric,['zero','missing','negative','large'])
add(8,'kpi','KPI comparison','Compare a monthly result with its previous value.',['Increase','Decrease'],metric,['zero','missing','negative','large'])

add(8,'date-range','Date range picker','Choose an inclusive range of calendar dates in a selected time zone.', ['Past week','Past month'],function(root,variant,locale,state){
  root.innerHTML=`<section class="box col"><strong>Reporting period</strong>
    <label class="col">Time zone<select><option>UTC</option><option>America/New_York</option><option>Europe/Berlin</option><option>Asia/Kolkata</option><option>Pacific/Auckland</option></select></label>
    <div class="row"><label class="col" style="flex:1;min-width:0;flex-basis:9rem">Start<input type="date" required></label><label class="col" style="flex:1;min-width:0;flex-basis:9rem">End<input type="date" required></label></div>
    <div class="row"><button type="button">Last 7 days</button><button type="button">Last 30 days</button></div><p role="status"></p></section>`
  const [start,end]=root.querySelectorAll('input'),zone=root.querySelector('select'),info=root.querySelector('p')
  const fmt=new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeZone:'UTC'})
  function changed(){
    const a=start.valueAsNumber,b=end.valueAsNumber
    const msg=!start.value||!end.value?'Enter both dates.':a>b?'End must be on or after start.':''
    info.style.color=msg?'var(--danger)':'var(--ink)'
    info.textContent=msg||fmt.format(a)+' – '+fmt.format(b)+' · '+((b-a)/86400000+1).toLocaleString(locale)+' days · '+zone.value
    start.setAttribute('aria-invalid',!start.value)
    end.setAttribute('aria-invalid',!end.value||a>b)
  }
  function preset(n){
    const parts=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'numeric',day:'numeric',timeZone:zone.value}).formatToParts(new Date())
    const p=Object.fromEntries(parts.map(t=>[t.type,t.value]))
    end.valueAsNumber=Date.UTC(+p.year,p.month-1,+p.day)
    start.valueAsNumber=end.valueAsNumber-(n-1)*86400000
    changed()
  }
  root.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>preset(i?30:7))
  root.querySelectorAll('select,input').forEach(el=>el.onchange=changed)
  preset(variant?30:7)
  if(state==='error'){end.valueAsNumber=start.valueAsNumber-86400000;changed()}
  if(state==='disabled')root.querySelectorAll('select,input,button').forEach(el=>el.disabled=true)
},['error','disabled'],'Presets use today in the selected zone. Changing the zone keeps chosen calendar dates. Inclusive day counts are independent of daylight saving changes.')

add(8,'filter-bar','Filter bar','Narrow projects by name and status with a reset action.', ['Inline','Stacked'],function(root,variant,locale,state){
  root.innerHTML=`<section class="box col" style="max-width:${variant?'24rem':'36rem'}"><h3>Projects</h3>
    <div class="${variant?'col':'row'}"><input type="search" placeholder="Find a project" aria-label="Project name" style="min-width:0;flex:1 1 auto;width:${variant?'100%':'8rem'}"><select aria-label="Project status"><option value="">All statuses</option><option>Draft</option><option>Live</option></select><button type="button">Reset</button></div><small role="status"></small><div class="col"></div></section>`
  const input=root.querySelector('input'),select=root.querySelector('select')
  const rows=[['Orbit','Live'],['Spectrum','Draft'],['Archive','Live']]
  function display(){
    const matches=rows.filter(([name,s])=>name.toLocaleLowerCase(locale).includes(input.value.toLocaleLowerCase(locale).trim())&&(!select.value||s===select.value))
    root.querySelector('small').textContent=matches.length?matches.length.toLocaleString(locale)+' results':'No projects match these filters.'
    root.querySelector('section > div:last-child').innerHTML=matches.map(([name,s])=>`<div class="row" style="justify-content:space-between">${name}<span class="pill">${s}</span></div>`).join('')
  }
  if(state==='empty')input.value='Untitled'
  if(state==='disabled')root.querySelectorAll('button,select,input').forEach(el=>el.disabled=true)
  root.querySelector('button').onclick=()=>{input.value=select.value='';display();input.focus()}
  input.oninput=e=>{if(!e.isComposing)display()};input.oncompositionend=display;select.onchange=display;display()
},['empty','disabled'])
})();
