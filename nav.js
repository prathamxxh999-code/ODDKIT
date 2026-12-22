(() => {
  function links(root,variant,locale,state,id) {
    const side = id==='sidebar', tabs = id==='tabs';
    const labels = {
      'en-US':['Overview','Assets','Settings'],
      'de-DE':['Übersicht','Ressourcen','Einstellungen'],
      'hi-IN':['सारांश','संसाधन','सेटिंग्स'],
      'ar-EG':['نظرة عامة','الأصول','الإعدادات']
    }[locale] || ['Overview','Assets','Settings'];
    const data = ['Organize your visual identity in one place.','24 illustrations and 6 icon sets','Project access · Private'];
    const icons = ['M3 10 12 3l9 7v10h-6v-6H9v6H3Z','M3 6h7l2 2h9v12H3Z','M3 6h4m4 0h10M3 18h10m4 0h4M7 4v4h4V4zM13 16v4h4v-4Z'];
    root.innerHTML = `<style>
      .frame{display:flex;flex-wrap:wrap;gap:1rem;background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:1rem;box-shadow:var(--shadow)}
      .track{max-width:100%;display:flex;flex-direction:${side?'column':'row'};gap:.25rem;overflow:auto;align-items:stretch;padding:4px;${side?'':'width:100%'}}
      .track button,.track a{display:flex;align-items:center;justify-content:flex-start;gap:.5rem;padding:.55rem .8rem;border:0;min-height:44px;min-width:44px;flex-shrink:0;white-space:nowrap;color:var(--muted);font-weight:600;background:transparent;border-radius:.7rem;text-decoration:none}
      .track :is(button,a):not(:disabled):hover{background:var(--soft);color:var(--ink)}
      .track :disabled{text-decoration:line-through}
      .track :is([aria-current],[aria-selected=true]){${variant && !side?'border-radius:0;box-shadow:inset 0 -3px var(--accent);color:var(--ink)':'background:var(--accent);color:white'}}
      .compact .track span{display:none}
      .reading{flex:1;min-width:min(100%,9rem);padding-block:.65rem;overflow-wrap:anywhere}
      .track svg{flex:none}
    </style><div class="frame ${side&&variant?'compact':''}">
      <nav class="track" ${tabs?'role="tablist"':''} aria-label="Workspace">
      ${side?'<button aria-label="Library navigation" title="Toggle navigation" aria-expanded="'+!variant+'">☰ <span>Library</span></button>':''}
      ${labels.map((l,i)=>{
        const tag=tabs?'button':'a';
        const attr=tabs?'role="tab" aria-controls="reading"'+(state==='disabled'&&i===1?' disabled':''):'href="#workspace/'+i+'"';
        return `<${tag} ${attr} id="link-${i}" title="${l}" aria-label="${l}">${side||(!tabs&&!variant)?`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"><path d="${icons[i]}"/></svg>`:''}<span>${l}</span></${tag}>`;
      }).join('')}</nav>
      <section class="reading" id="reading" tabindex="0" ${tabs?'role="tabpanel"':'aria-live="polite"'}></section>
    </div>`;
    const items = [...root.querySelectorAll('[id^="link-"]')];
    const panel = root.querySelector('.reading');
    if(side) root.querySelector('button').onclick = e => {
      const compact = root.querySelector('.frame').classList.toggle('compact');
      e.currentTarget.setAttribute('aria-expanded',String(!compact));
    };
    function activate(i){
      items.forEach((el,j)=>{
        if(tabs){el.setAttribute('aria-selected',String(i===j));el.tabIndex=i===j?0:-1}
        else if(i===j)el.setAttribute('aria-current','page');
        else el.removeAttribute('aria-current');
      });
      panel.setAttribute('aria-labelledby',items[i].id);
      panel.innerHTML = `<h3>${labels[i]}</h3><p class="muted">${data[i]}</p>${!tabs&&i===2?'<a href="#workspace/2/access">Manage access</a>':''}`;
      const access=panel.querySelector('a');
      if(access) access.onclick = e=>{e.preventDefault();panel.innerHTML='<h3>Access settings</h3><p>Invited collaborators only</p>';panel.focus()};
    }
    items.forEach((item,i)=>{
      item.onclick = e=>{e.preventDefault();activate(i)};
      item.onkeydown=e=>{
        const sign=getComputedStyle(root).direction==='rtl'?-1:1;
        const change = side ? {ArrowUp:-1,ArrowDown:1} : {ArrowLeft:-sign,ArrowRight:sign};
        let j = e.key==='Home'?0:e.key==='End'?items.length-1:(i+change[e.key]+items.length)%items.length;
        if(!items[j])return;
        if(items[j].disabled)j=(j+change[e.key]+items.length)%items.length;
        e.preventDefault();items[j].focus();if(tabs)activate(j);
      };
    });
    activate(state==='nested'?2:0);
  }
  add(4,'navbar','Navbar','Switch workspace views with active route indicators.', ['With icons','Underlined'], links,['nested'],'Nested access settings keep the parent selected. Routes are local demo views.');
  add(4,'sidebar','Sidebar','Collapse a workspace menu to a labelled icon rail.', ['Expanded','Compact'], links,['nested'],'Arrow keys move focus. Compact controls retain accessible names and browser tooltips.');
  add(4,'tabs','Tabs','Explore panels using directional keys, Home and End.', ['Pills','Underline'], links,['disabled'],'The tab list scrolls horizontally when labels grow. Arrow keys follow the reading direction and skip disabled tabs.');

  add(4,'breadcrumbs','Breadcrumbs','Navigate up a project hierarchy.', ['Inline','Condensed'], function(root,variant){
    const path=['Studio','Design','Brand assets','Logotypes'];
    function show(end,expand=false){
      root.innerHTML=`<nav aria-label="Breadcrumb" class="box row" style="max-width:100%">${path.slice(0,end+1).map((label,i)=>{
        if(variant&&!expand&&end>2&&i===1)return '<button aria-label="Show full path" data-more>…</button>';
        return (i!==end?'<button data-step="'+i+'">'+label+'</button>':'<strong aria-current="page">'+label+'</strong>')+(i===end?'':'<span class="muted" aria-hidden="true">/</span>');
      }).join('')}${end<3?'<button data-step="3">Restore path</button>':''}</nav>`;
      root.querySelectorAll('button').forEach(el=>el.onclick=()=>{show(el.hasAttribute('data-more')?end:Number(el.dataset.step),el.hasAttribute('data-more'));root.querySelector('button').focus()});
    }
    show(3);
  });
  add(4,'pagination','Pagination','Move through a paginated collection.', ['Numbered','Compact'],function(root,variant,locale,state){
    const format=new Intl.NumberFormat(locale);
    let page=state==='last'?20:1;
    root.innerHTML='<nav class="row" aria-label="Pagination" style="justify-content:center"><button>Previous</button><span class="row"></span><button>Next</button></nav><p role="status" style="text-align:center;margin-block-start:1rem"></p>';
    const [prev,next]=root.querySelectorAll('button'),pages=root.querySelector('span');
    function draw(p){
      page=p;
      const start=Math.max(1,Math.min(18,p-1));
      pages.innerHTML=variant?`${format.format(p)} / ${format.format(20)}`:[start,start+1,start+2].map(n=>`<button aria-label="Page ${format.format(n)}" style="min-width:44px" ${n===p?'aria-current="page" class="primary"':''}>${format.format(n)}</button>`).join('');
      prev.disabled=p===1;next.disabled=p===20;
      root.querySelector('p').textContent='Results '+format.format((p-1)*10+1)+'–'+format.format(p*10)+' of '+format.format(200);
      pages.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{draw(start+i);pages.querySelector('[aria-current]').focus()});
    }
    prev.onclick=()=>{draw(page-1);if(prev.disabled)next.focus()};
    next.onclick=()=>{draw(page+1);if(next.disabled)prev.focus()};
    draw(page);
  },['last']);
  add(4,'stepper','Stepper','Walk through project setup with reversible steps.', ['Horizontal','Vertical'],function(root,variant,locale,state){
    const steps=['Name','Invite','Review'];
    let current=state==='review'?2:0;
    root.innerHTML=`<div class="box col"><nav aria-label="Setup" class="${variant?'col':'row'}"></nav><div aria-live="polite"></div><div class="row"><button>Back</button><button class="primary">Continue</button></div></div>`;
    const [back,next]=root.querySelectorAll('button');
    const note=root.querySelector('[aria-live]');
    function go(n){
      current=n;
      root.querySelector('nav').innerHTML=steps.map((s,i)=>`<button ${i>n?'disabled':i===n?'aria-current="step" class="primary"':''}>${i<n?'✓':(i+1).toLocaleString(locale)} ${s}</button>`).join('');
      note.textContent=['Project name · Studio','Team · Design','Review · Studio, Design team','✓ Setup complete'][n];
      back.disabled=n===0;next.textContent=['Continue','Continue','Finish','Start over'][n];
      root.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{go(i);next.focus()});
    }
    back.onclick=()=>{go(current-1);if(back.disabled)next.focus()};
    next.onclick=()=>go((current+1)%4);
    go(current);
  },['review'],'Back and completed steps revisit earlier stages. The demo does not take ownership of browser history.');
  add(4,'skip-links','Skip links','Bypass navigation with keyboard shortcuts that appear on focus.', ['On focus','Always visible'],function(root,variant){
    root.innerHTML=`<style>.bypass{display:inline-flex;min-height:44px;align-items:center;color:var(--ink);text-decoration:underline}${variant?'':'.bypass:not(:focus){position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}'}</style><div class="box col"><p class="muted">Press Tab to access the skip link.</p><a class="bypass" href="#main-content">Skip to content</a><nav class="row" aria-label="Example"><button>Home</button><button>About</button><button>Contact</button></nav><section id="main-content" tabindex="-1"><h3>Home</h3><p>This is the main content.</p></section></div>`;
    root.querySelector('a').onclick=e=>{e.preventDefault();root.querySelector('#main-content').focus()};
    root.querySelectorAll('button').forEach(b=>b.onclick=()=>root.querySelector('h3').textContent=b.textContent);
  });
  add(4,'mega-menu','Mega menu','Browse grouped links in an expandable navigation panel.', ['Two columns','List'],function(root,variant,locale,state){
    const groups=[['Resources','Guides','Templates'],['Company','Team','Careers']];
    root.innerHTML=`<nav class="box col" aria-label="Explore"><button aria-expanded="true" aria-controls="links">Explore ▾</button><div id="links" style="display:grid;gap:1rem;grid-template-columns:${variant?'1fr':'repeat(auto-fit,minmax(min(100%,9rem),1fr))'}">${groups.map(([title,...items])=>'<section class="col"><strong>'+title+'</strong>'+items.map(t=>'<button>'+t+'</button>').join('')+'</section>').join('')}</div><p role="status"></p></nav>`;
    const trigger=root.querySelector('button'),links=root.querySelector('#links');
    function set(open){links.style.display=open?'grid':'none';trigger.setAttribute('aria-expanded',String(open));trigger.textContent=open?'Explore ▴':'Explore ▾'}
    trigger.onclick=()=>set(links.style.display==='none');
    links.querySelectorAll('button').forEach(b=>b.onclick=()=>{root.querySelector('p').textContent=b.textContent+' selected';set(false);trigger.focus()});
    root.onkeydown=e=>{if(e.key==='Escape'){set(false);trigger.focus()}};
    set(state!=='closed');
  },['closed']);
  function modal(root,variant,locale,state,id){
    const command=id==='command-palette',drawer=id==='drawer',sheet=id==='sheet';
    const title=command?'Quick actions':drawer?'Filters':sheet?'Share project':'Archive project?';
    const trigger=command?'Search commands':drawer?'Show filters':sheet?'Share':'Archive project';
    const actions=command?['Create project','Invite people','Export files','Find a template']:sheet?['Invite team','Create private link','Send by email']:[];
    const place=drawer?'margin-block:0;margin-inline:'+(variant?'0 auto':'auto 0')+';height:100dvh;max-height:100dvh;border-radius:0;':sheet?'margin-block:auto 0;margin-inline:auto;border-radius:22px 22px 0 0;':'';
    root.innerHTML=`<style>
      .surface{background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:var(--shadow);padding:1.35rem;border-radius:20px;width:min(92vw,25rem);max-height:90dvh;overflow:auto;overscroll-behavior:contain}
      .surface::backdrop{background:#110c295e;backdrop-filter:blur(4px)}
      .surface.main{${place}}
      html:has(.surface[open]),body:has(.surface[open]){overflow:hidden}
    </style>
    <div class="col" style="align-items:center">
      <button class="primary" aria-haspopup="dialog">${trigger}${command?' ⌘ K':''} ${variant?({dialog:'· Review',drawer:'←',sheet:'↔', 'command-palette':'· Compact'})[id]:''}</button>
      <p role="status"></p>
      <dialog class="surface main" aria-labelledby="label"><div class="col">
        <div class="row" style="justify-content:space-between"><h3 id="label">${title}</h3><button aria-label="Close" style="min-width:44px">×</button></div>
        ${command?'<input aria-label="Filter commands" type="search" placeholder="Type a command" autocomplete="off">':''}
        ${command||sheet?`<div class="${variant?'row':'col'}" data-actions>${actions.map(a=>'<button>'+a+'</button>').join('')}</div><p role="status"></p>`:
          drawer?'<label><input type="checkbox" checked> Free resources</label><label><input type="checkbox"> Recently updated</label>':
          '<p class="muted">You can restore this project from the archive.</p>'}
        ${command||sheet?'':'<div class="row"><button data-cancel>Cancel</button><button class="primary" data-apply>'+(drawer?'Apply':'Archive')+'</button></div>'}
      </div></dialog>
      ${id==='dialog'&&variant?'<dialog class="surface" aria-label="Confirm archive"><div class="col"><strong>Confirm this change?</strong><div class="row"><button>Go back</button><button class="primary">Confirm</button></div></div></dialog>':''}
    </div>`;
    const [main,child]=root.querySelectorAll('dialog'), open=root.querySelector('button'), note=root.querySelector('p');
    const input=main.querySelector('input[type=search]');
    const committed=[true,false];
    function show(){
      if(main.open)return;
      note.textContent='';
      if(drawer)main.querySelectorAll('input').forEach((box,i)=>box.checked=committed[i]);
      open.focus();main.showModal();
      if(input){input.value='';input.oninput();input.focus()}
    }
    function finish(message=''){main.close();note.textContent=message;open.focus()}
    open.onclick=show;
    main.querySelector('button').onclick=()=>finish();
    main.onclose=()=>open.focus();
    if(child){
      child.querySelector('button').onclick=()=>child.close();
      child.querySelector('.primary').onclick=()=>{child.close();finish('✓ Project archived')};
    }
    if(!command&&!sheet){
      main.querySelector('[data-cancel]').onclick=()=>finish();
      main.querySelector('[data-apply]').onclick=()=>{
        if(child){child.showModal();return}
        if(drawer)main.querySelectorAll('input').forEach((box,i)=>committed[i]=box.checked);
        finish(drawer?'Filters applied · '+main.querySelectorAll(':checked').length.toLocaleString(locale):'✓ Project archived');
      };
    }
    const list=[...main.querySelectorAll('[data-actions] button')];
    list.forEach(b=>b.onclick=()=>finish('Selected · '+b.textContent));
    if(input){
      input.oninput=()=>{
        for(const b of list)b.hidden=!b.textContent.toLocaleLowerCase(locale).includes(input.value.trim().toLocaleLowerCase(locale));
        main.querySelector('p').textContent=list.every(b=>b.hidden)?'No matching commands':'';
      };
      main.onkeydown=e=>{
        if(e.isComposing)return;
        const choices=list.filter(b=>!b.hidden);
        if(e.key==='Enter'&&e.target===input) choices[0]?.click();
        if(['ArrowUp','ArrowDown'].includes(e.key)){
          e.preventDefault();
          const all=[input,...choices];
          const i=all.indexOf(e.target);
          all[(i+(e.key==='ArrowDown'?1:-1)+all.length)%all.length].focus();
        }
      };
    }
    function shortcut(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();show()}}
    if(command)document.addEventListener('keydown',shortcut);
    if(state==='open'&&root.isConnected)show();
    return ()=>{if(command)document.removeEventListener('keydown',shortcut);if(child?.open)child.close();if(main.open)main.close()};
  }
  add(4,'command-palette','Command palette','Search and choose a local command with Ctrl or ⌘ K.', ['List','Compact'],modal,['open'],'Use Up, Down, Enter and Escape inside the preview. Commands report the choice without modifying files.');
  add(6,'dialog','Dialog','Confirm a reversible archive action.', ['Simple','Nested'],modal,['open'],'Native modal dialogs keep focus inside, support Escape and return focus on close. Archive actions are simulated.');
  add(6,'drawer','Drawer','Show filters from the logical start or end of the screen.', ['End','Start'],modal,['open'],'Uses the native dialog focus boundary and locks background scrolling.');
  add(6,'sheet','Sheet','Present a group of share actions from the bottom edge.', ['Stacked','Inline'],modal,['open'],'Selection is local. No message is sent.');

  function floating(root,variant,locale,state,id){
    const hint=id==='tooltip',context=id==='context-menu',menu=context||id==='dropdown-menu';
    const label=hint?'Access info':context?'Right-click or tap':menu?'Project actions':'View details';
    const actions=variant?['Copy name','Rename','Delete']:['Open','Duplicate','Archive'];
    root.innerHTML=`<style>
      .floater{position:fixed;z-index:99;inset:auto;margin:0;max-width:calc(100vw - 24px);max-height:calc(100dvh - 24px);width:max-content;overflow:auto;padding:.6rem;border-radius:14px;background:var(--paper);color:var(--ink);box-shadow:var(--shadow);border:1px solid var(--line)}
      .floater button{width:100%;text-align:start;border-color:transparent;display:block}
      .floater button:is(:hover,:focus){background:var(--soft)}
    </style>
    <div class="col" style="align-items:center"><button class="primary" aria-controls="floating-panel" aria-expanded="false" ${menu?'aria-haspopup="menu"':''} ${hint?'aria-describedby="floating-panel"':''}>${menu&&variant?'Edit actions':label}${menu&&!context?' ▾':menu?'':variant?' ↑':' ↓'}</button>
    <div class="floater" popover="manual" id="floating-panel" role="${hint?'tooltip':menu?'menu':'region'}" aria-label="${label}">
    ${hint?'Only invited people can edit.':menu?actions.map(a=>'<button role="menuitem" tabindex="-1">'+a+'</button>').join(''):'<strong>Design library</strong><p class="muted">12 files · Private</p><button>Done</button>'}
    </div><p role="status"></p></div>`;
    const trigger=root.querySelector('button'),panel=root.querySelector('.floater'),choices=[...panel.querySelectorAll('button')];
    let point,pinned=false,timer;
    function place(){
      const a=trigger.getBoundingClientRect(),b=panel.getBoundingClientRect();
      const x=point?point.x:getComputedStyle(root).direction==='rtl'?a.right-b.width:a.left;
      const y=point?point.y:a.bottom+8,above=(point?point.y:a.top)-b.height-8;
      const top=variant&&!menu&&above>=12||y+b.height>innerHeight-12?above:y;
      panel.style.left=Math.max(12,Math.min(x,innerWidth-b.width-12))+'px';
      panel.style.top=Math.max(12,Math.min(top,innerHeight-b.height-12))+'px';
    }
    function visible(){return panel.matches(':popover-open')}
    function show(coords,focus=true){
      clearTimeout(timer);point=coords;
      if(!visible())panel.showPopover();
      trigger.setAttribute('aria-expanded','true');place();
      if(focus)choices[0]?.focus({preventScroll:true});
    }
    function hide(restore=false){
      clearTimeout(timer);pinned=false;
      if(visible())panel.hidePopover();
      trigger.setAttribute('aria-expanded','false');
      if(restore&&!hint)trigger.focus();
    }
    trigger.onclick=()=>{if(visible()&&(!hint||pinned))hide();else {pinned=true;show()}};
    if(hint){
      trigger.onfocus=()=>show();
      trigger.onblur=()=>hide();
      trigger.onpointerenter=e=>{if(e.pointerType==='mouse')show()};
      trigger.onpointerleave=panel.onpointerleave=()=>{if(!pinned&&document.activeElement!==trigger)timer=setTimeout(()=>hide(),180)};
      panel.onpointerenter=()=>clearTimeout(timer);
    }
    if(context)trigger.oncontextmenu=e=>{e.preventDefault();show(e.clientX||e.clientY?{x:e.clientX,y:e.clientY}:null)};
    choices.forEach(btn=>btn.onclick=()=>{
      if(menu)root.querySelector('p').textContent=btn.textContent+' selected';
      hide(true);
    });
    root.onkeydown=e=>{
      if(e.key==='Escape'){hide(true);return}
      if(context&&e.shiftKey&&e.key==='F10'){e.preventDefault();show();return}
      if(!menu)return;
      const i=choices.indexOf(e.target);
      const j={ArrowDown:(i+1)%choices.length,ArrowUp:i<0?choices.length-1:(i-1+choices.length)%choices.length,Home:0,End:choices.length-1}[e.key];
      if(choices[j]){e.preventDefault();if(!visible())show();choices[j].focus()}
    };
    const outside=e=>{if(e.target!==trigger&&!panel.contains(e.target))hide()};
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    function move(){if(visible())place()}
    window.addEventListener('resize',move);
    window.addEventListener('scroll',move,true);
    if(state==='open'&&root.isConnected)show(undefined,false);
    return ()=>{clearTimeout(timer);document.removeEventListener('pointerdown',outside);document.removeEventListener('focusin',outside);window.removeEventListener('resize',move);window.removeEventListener('scroll',move,true);if(visible())panel.hidePopover()};
  }
  add(6,'popover','Popover','Show brief details beside a trigger.', ['Below','Above'],floating,['open'],'Uses the Popover API and adjusts for available space.');
  add(6,'tooltip','Tooltip','Reveal contextual help on focus, hover or tap.', ['Below','Above'],floating,['open'],'Tap again, press Escape or tap outside to dismiss.');
  add(6,'dropdown-menu','Dropdown menu','Select a project action using the keyboard or pointer.', ['File actions','Edit actions'],floating,['open'],'Actions report the selection only. Home and End jump to the first or last item.');
  add(6,'context-menu','Context menu','Open a menu by right-click, Shift + F10 or tap.', ['File actions','Edit actions'],floating,['open'],'Actions report the selection only. The menu flips and clamps to viewport edges.');
  function notice(root,variant,locale,state,id){
    const banner=id==='banner', error=state==='error';
    const title=error?'Could not save changes':banner?'A new library is available':'Project saved';
    const description=error?'Check your connection and retry.':banner?'Explore the latest icon collection.':'Your changes are up to date.';
    root.innerHTML=`<div class="box row" style="max-width:${banner?'100%':'26rem'};${variant?'background:var(--soft)':'border-inline-start:4px solid var('+(error?'--danger':'--accent')+')'}">
       <span aria-hidden="true" style="display:inline-grid;place-items:center;width:2rem;height:2rem;border-radius:50%;color:white;font-weight:bold;background:${error?'#ba2442':banner?'var(--accent)':'#05734d'}">${error?'!':banner?'i':'✓'}</span>
       <div style="flex:1;min-width:min(100%,8rem)" role="${error?'alert':'status'}"><strong>${title}</strong><p class="muted">${description}</p></div>
       <button aria-label="Dismiss" style="min-width:44px">×</button>
    </div><button hidden>Show again</button>`;
    const [dismiss,again]=root.querySelectorAll('button');
    dismiss.onclick=()=>{dismiss.parentElement.style.display='none';again.hidden=false;again.focus()};
    again.onclick=()=>{dismiss.parentElement.style.display='flex';again.hidden=true;dismiss.focus()};
  }
  add(5,'alert','Alert','Surface a success or a persistent error with a clear label.', ['Bordered','Tinted'],notice,['error']);
  add(5,'banner','Banner','Display a dismissible update across the page.', ['Bordered','Tinted'],notice,['error']);
  add(5,'toast','Toast','Stack and dismiss notifications independently.', ['Elevated','Tinted'],function(root,variant,locale,state){
    root.innerHTML='<div class="col" style="align-items:center"><div class="row"><button class="primary">Save</button><button>Show error</button></div><div class="col" style="width:min(100%,24rem)"></div></div>';
    const [save,fail]=root.querySelectorAll('button'),stack=root.querySelector('.col .col');
    const timers=new Set();
    let count=0;
    function push(error){
      const row=document.createElement('div');
      row.className='box row';
      row.style.cssText='width:100%;padding:1rem;'+(variant?'background:var(--soft)':'');
      row.innerHTML=`<div style="flex:1" role="${error?'alert':'status'}"></div><button style="min-width:44px" aria-label="Dismiss notification">×</button>`;
      stack.prepend(row);
      row.firstChild.textContent=(error?'! Save failed':'✓ Saved')+' · '+(++count).toLocaleString(locale);
      let timer;
      function pause(){clearTimeout(timer);timers.delete(timer)}
      function remove(){pause();row.remove()}
      function start(){
        if(error||row.contains(document.activeElement)||row.matches(':hover'))return;
        pause();timer=setTimeout(remove,6000);timers.add(timer);
      }
      row.onfocusin=row.onpointerenter=pause;
      row.onfocusout=row.onpointerleave=start;
      row.querySelector('button').onclick=()=>{remove();(error?fail:save).focus()};
      start();
    }
    save.onclick=()=>push(false);fail.onclick=()=>push(true);
    push(state==='error');
    return ()=>timers.forEach(clearTimeout);
  },['error'],'Errors require manual dismissal. Success messages expire after six seconds and pause on focus or hover.');
  add(5,'badge','Badge','Identify project states with a symbol and text.', ['Soft','Outline'],function(root,variant,locale,state){
    const labels={
      'de-DE':['Veröffentlicht','In Prüfung','Entwurf'],
      'ar-EG':['منشور','قيد المراجعة','مسودة'],
      'hi-IN':['प्रकाशित','समीक्षा में','मसौदा']
    }[locale]||['Published','In review','Draft'];
    root.innerHTML='<div class="row" style="justify-content:center">'+labels.map((label,i)=>{
      const [color,bg,icon]=[['#006147','#d7f9ec','✓'],['#71440b','#fff1cb','◷'],['#5245a3','#eeeaff','◇']][i];
      return `<span class="pill" style="font-weight:600;gap:.4rem;background:${variant?'var(--paper)':bg};color:${variant?'var(--ink)':color};border:1px solid ${variant?'var(--line)':'transparent'};padding:.4rem .8rem"><span aria-hidden="true">${icon}</span>${label}</span>`;
    }).join('')+'</div>';
  });
  add(5,'tag','Tag','Remove labels and restore the set after clearing.', ['Tinted','Outlined'],function(root,variant,locale,state){
    root.innerHTML='<div class="row" style="justify-content:center"></div><p role="status" class="sr"></p>';
    const row=root.querySelector('.row');
    function draw(empty=false){
      row.innerHTML=empty?'<button class="primary">Restore tags</button>':['Design','Research','Prototype'].map(tag=>`<button style="background:${variant?'var(--paper)':'var(--soft)'};border-radius:30px" aria-label="Remove ${tag}">${tag}　×</button>`).join('');
      row.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        if(empty)draw();
        else {b.remove();if(!row.children.length)draw(true)}
        root.querySelector('p').textContent=empty?'Tags restored':b.textContent.replace('×','')+'removed';
        row.firstChild.focus();
      });
    }
    draw(state==='empty');
  },['empty']);
  add(5,'progress-bar','Progress bar','Adjust a labelled progress indicator.', ['Continuous','Segmented'],function(root,variant,locale,state){
    let value=state==='empty'?0:state==='complete'?100:60;
    root.innerHTML=`<div class="box col"><div class="row" style="justify-content:space-between"><strong>Upload progress</strong><output aria-live="polite"></output></div>
    <div role="progressbar" aria-label="Upload progress" aria-valuemin="0" aria-valuemax="100" style="display:flex;gap:.25rem">${'<div style="height:.7rem;background:var(--soft);border-radius:1rem;flex:1;overflow:hidden"><div style="background:var(--accent);height:100%"></div></div>'.repeat(variant?10:1)}</div>
    <div class="row"><button aria-label="Decrease progress" style="min-width:44px">−</button><button aria-label="Increase progress" style="min-width:44px" class="primary">+</button></div></div>`;
    const [minus,plus]=root.querySelectorAll('button');
    function draw(){
      const bar=root.querySelector('[role=progressbar]');
      bar.setAttribute('aria-valuenow',value);
      [...bar.children].forEach((c,i)=>c.firstChild.style.width=(variant?(i<value/10?100:0):value)+'%');
      root.querySelector('output').textContent=new Intl.NumberFormat(locale,{style:'percent'}).format(value/100);
      minus.disabled=!value;plus.disabled=value===100;
    }
    minus.onclick=()=>{value-=10;draw();if(!value)plus.focus()};
    plus.onclick=()=>{value+=10;draw();if(value===100)minus.focus()};
    draw();
  },['empty','complete']);
  function waiting(root,variant,locale,state,id){
    const skeleton=id==='skeleton-loader';
    root.innerHTML=`<style>
      @keyframes wheel{to{transform:rotate(360deg)}}
      @keyframes light{to{opacity:.42}}
      .ring{height:2rem;width:2rem;border:4px solid var(--soft);border-block-start-color:var(--accent);border-radius:50%;animation:wheel .8s linear infinite}
      .placeholder{background:var(--soft);height:.9rem;border-radius:12px;animation:light .8s ease-in-out infinite alternate}
      .dot{display:inline-block;width:.6rem;height:.6rem;background:var(--accent);border-radius:50%;animation:light .6s ease-in-out infinite alternate}
      @media(prefers-reduced-motion:reduce){.ring,.placeholder,.dot{animation:none}}
    </style><div class="box col"><div role="status"></div><button>Reload</button></div>`;
    const region=root.querySelector('[role=status]'),btn=root.querySelector('button');
    let timer;
    function load(fail){
      clearTimeout(timer);
      region.innerHTML=skeleton?`<div class="col" aria-hidden="true">${variant?'<div class="placeholder" style="height:6rem"></div>':''}<div class="placeholder" style="width:60%"></div><div class="placeholder"></div><div class="placeholder" style="width:80%"></div></div><span class="sr">Loading project</span>`:
        `<div class="row">${variant?'<span class="row" aria-hidden="true">'+[0,1,2].map(i=>'<span class="dot" style="animation-delay:'+i*150+'ms"></span>').join('')+'</span>':'<div class="ring"></div>'}Loading project…</div>`;
      btn.disabled=true;
      timer=setTimeout(()=>{
        btn.disabled=false;btn.textContent=fail?'Try again':'Reload';
        region.innerHTML=fail?'<strong>Loading took too long.</strong><p>Check your connection.</p>':'<strong>✓ Project ready</strong><p class="muted">Brand guidelines · 6 files</p>';
      },fail?1400:3600);
    }
    btn.onclick=()=>load(false);
    load(state==='error');return ()=>clearTimeout(timer);
  }
  add(5,'spinner','Spinner','Indicate a short wait with live text.', ['Ring','Dots'],waiting,['error'],'A timed simulation supports retry and respects reduced motion.');
  add(5,'skeleton-loader','Skeleton loader','Reserve space during a simulated request.', ['Text','Media'],waiting,['error'],'The demo resolves after a short wait or presents a retry action.');
  function fallback(root,variant,locale,state,id){
    const empty=id==='empty-state';
    const [symbol,title,text,action]=state==='denied'?['⊘','Access restricted','Ask an owner for access.','View public example']:empty?
      ['◇','No projects yet','Create your first project to get started.','Create project']:
      state==='error'?['500','Service unavailable','The library could not load. Please try again.','Retry']:
      ['404','Page not found','This page may have moved.','Back to library'];
    root.innerHTML=`<div class="box col" style="${variant?'align-items:start':'align-items:center;text-align:center'}">
    <strong class="pill" style="font-size:1.5rem;padding:.4rem 1rem">${symbol}</strong><h2>${title}</h2><p class="muted">${text}</p>
    <button class="primary">${action}</button><p role="status"></p></div>`;
    const btn=root.querySelector('button');
    btn.onclick=()=>{
      root.querySelector('h2').textContent=state==='denied'?'Public example':empty?'Untitled project':'Library';
      root.querySelector('strong').textContent='✓';
      root.querySelector('.muted').textContent='Design resources';
      root.querySelector('[role=status]').textContent='Example loaded';
      btn.disabled=true;
    };
  }
  add(5,'empty-state','Empty state','Offer a first action or explain missing permissions.', ['Centered','Aligned'],fallback,['denied'],'The action switches to local sample content.');
  add(5,'error-page','Error page','Distinguish missing pages, access restrictions and server errors.', ['Centered','Aligned'],fallback,['error','denied'],'Error responses and recovery are simulated.');
})();
