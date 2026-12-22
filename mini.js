function consoleDemo(root,v,locale,state,id){
 const scenes={
 section:`<div class="unit console"><div class="screen"><span>Oscillator</span><svg viewBox="0 0 240 69"><path fill="none" stroke="#86ffd5" stroke-width="2"/></svg><output>Sine</output></div><div class="rack"><button>Sine</button><button>Square</button><button>Pulse</button></div></div>`,
 footer:`<footer class="unit"><div class="orbitMark">◒</div><strong>Orbit FM</strong><div class="air"><span>Studio signal</span><button>Connect</button></div><small>© Orbit Radio · <output>Standby</output></small></footer>`,
 shell:`<div class="unit terminal"><div class="statusbar">● &nbsp; FIELD RECORDER <output>01</output></div><div class="rack"><nav><button>Rain</button><button>Forest</button><button>Waves</button></nav><div class="tape"><i></i><i></i><b>Rain</b></div></div></div>`,
 container:`<div class="unit measure"><div class="lens"><output>72%</output></div><input aria-label="Container width" type="range" min="28" max="100" value="72"></div>`,
 grid:`<div class="unit pads">${['Kick','Snare','Hat','Clap','Bass','Lead','FX','Vox','Loop'].map(t=>'<button aria-pressed="false">'+t+'</button>').join('')}</div>`,
 stack:`<div class="unit files">${['Master','Drums','Synth'].map((t,i)=>`<button aria-pressed="${!i}">0${i+1} &nbsp; ${t} <span>▮▮▮▮▮</span></button>`).join('')}</div>`,
 header:`<div class="unit watch"><small>World clock</small><output></output><div class="rack"><button>Tokyo</button><button>Paris</button><button>NYC</button></div></div>`
 }
 root.innerHTML=scenes[id]+`<style>
 .unit{margin:auto;max-width:330px}
 .unit button{border:0;min-width:0;color:#ddd;padding:8px 10px;box-shadow:inset 0 1px #ffffff42,0 3px 4px #0007;background:linear-gradient(#464849,#242628);font:600 12px Arial}
 .unit button[aria-pressed=true]{color:var(--signal,#98ffcf);box-shadow:inset 0 3px 9px #000,0 1px #ffffff38;background:#151919;text-shadow:0 0 9px currentColor}
 .unit .rack,.unit .air,.statusbar{display:flex;gap:6px;align-items:center;justify-content:space-between}
 .unit .rack button{flex:1}
 .console,.terminal,.pads{padding:12px;border:1px solid #ffffff33;border-radius:17px;background:linear-gradient(#3f4241,#212325);box-shadow:inset 0 2px #ffffff12,0 12px 20px #0006}
 .console .screen{background:repeating-linear-gradient(0deg,#14201d 0 2px,#0a1613 2px 3px);border-radius:8px;margin-bottom:11px;padding:10px;font:11px monospace;color:#9beed4;box-shadow:inset 0 4px 8px #000}
 .screen svg{display:block;width:100%;filter:drop-shadow(0 0 4px #77ffce)}
 footer.unit{border-top:1px solid #aaa8;padding:16px 0;--signal:#ffc561}
 footer.unit strong{font:bold 32px Arial!important;letter-spacing:-.06em!important}
 .orbitMark{float:right;color:#ffc561;font:36px/1 Arial}
 footer.live .orbitMark{animation:turnDisc 1.9s linear infinite}
 @keyframes turnDisc{to{rotate:360deg}}
 .air{margin:12px 0;border-block:1px solid #fff3;padding:10px 0;color:#ffc561}
 .unit.terminal{--signal:#ffaa64;background:linear-gradient(#34373b,#121418);border-radius:8px}
 .statusbar{font:11px monospace;color:#ffc393;padding:0 0 12px}
 .terminal nav{display:grid;gap:4px}
 .tape{align-self:stretch;display:grid;grid-template-columns:1fr 1fr;align-items:center;justify-items:center;gap:6px;flex:1;border-radius:8px;background:linear-gradient(#0e0f10 66%,#cc7141 66%);padding:10px 4px 0;box-shadow:inset 0 3px 8px black}
 .tape i{width:min(13vw,54px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#171819 15%,transparent 17% 52%,#828282 54%,#161615 58%),repeating-conic-gradient(#c7c4bf 0 25deg,#3d4041 25deg 60deg);animation:turnDisc 4s linear infinite}
 .tape b{grid-column:span 2;color:#20170f;font:italic bold 16px Georgia}
 .unit.measure{padding:12px;border:1px solid #6789a3;background:repeating-linear-gradient(90deg,#6488ae55 0 1px,transparent 1px 12px)}
 .lens{width:72%;margin:0 auto 12px;height:92px;display:grid;place-items:center;border-inline:2px solid #9ad8ff;background:#65b1ff38;box-shadow:0 0 19px #73c9ff33;color:white;font:18px monospace}
 .measure input{width:100%;margin:0}
 .pads{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#151516}
 .pads button{height:54px;border-radius:6px;border-bottom:4px solid #171518}
 .pads button[aria-pressed=true]{background:#ff9d63;box-shadow:inset 0 1px 3px #fff,0 0 14px #ff971e99;color:#421a08}
 .files{display:grid;gap:5px;perspective:460px}
 .files button{padding:13px;transform:rotateX(23deg);text-align:left;transition:.33s;--signal:#deb9ff}
 .files span{float:right;letter-spacing:3px}
 .files button[aria-pressed=true]{transform:translateZ(18px);border-left:4px solid #c2a8ff}
 .watch{background:#111916;padding:16px;border:1px solid #5a766e;border-radius:19px;box-shadow:0 0 0 5px #0b1415,0 12px 25px #0008}
 .watch output{display:block;font:clamp(28px,10vw,50px) monospace;letter-spacing:.04em;color:#c1ffe4;text-shadow:0 0 12px #67ffaa80;margin:10px 0}
 </style>`
 const $=q=>root.querySelector(q),all=[...root.querySelectorAll('button')];let k=0
 function clock(){$('output').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:['Asia/Tokyo','Europe/Paris','America/New_York'][k]})}
 function run(i){
 k=i
 if(id==='container')return
 if(id==='grid'){const b=all[i];b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');return}
 all.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 if(id==='section'){
 $('output').textContent=all[i].textContent
 $('path').setAttribute('d',Array.from({length:241},(_,x)=>{const t=Math.sin(x*.102);return (x?'L':'M')+x+' '+(34-23*(i===0?t:i===1?Math.sign(t):t>.74?1:-1))}).join(' '))
 }else if(id==='footer'){
 const on=$('footer').classList.toggle('live');$('button').textContent=on?'Disconnect':'Connect';$('button').setAttribute('aria-pressed',on);$('output').textContent=on?'On air · demo':'Standby'
 }else if(id==='shell'){
 $('b').textContent=all[i].textContent;$('output').textContent='0'+(i+1);root.querySelectorAll('i').forEach(t=>t.style.animationDuration=(4-i*1.4)+'s')
 }else if(id==='header')clock()
 }
 all.forEach((b,i)=>b.onclick=()=>run(i))
 if(id==='container')$('input').oninput=e=>$('.lens').style.width=$('output').textContent=e.target.value+'%'
 if(!['grid','footer'].includes(id))run(0)
 if(id==='header'){const t=setInterval(clock,1000);return ()=>clearInterval(t)}
}
