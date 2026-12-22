const editorialScenes={
 starter:`<div class="designSheet"><div class="specFont">Aa<small>Grotesk / 64</small></div><div class="specColors"><i></i><i></i><i></i></div><div class="specTool">${ico('mouse-pointer-2',20)}${ico('layers',20)}${ico('palette',20)}</div><div class="specButton">Create ↗</div><span class="specCursor">${ico('mouse-pointer-2',25)}<b>Mika</b></span></div>`,
 store:`<div class="photo"></div><div class="airTitle"><small>STEREO  /  01</small><b>Air<br>Play.</b></div><span class="buyTag">$149 <i>+</i></span>`,
 identity:`<div class="photo"></div><div class="passCard"><div>${ico('shield',17)}<small>MEMBER</small></div><strong>Sign in</strong><div class="passDots"><i></i><i></i><i></i><i></i></div><div class="accessBtn">Continue <span>→</span></div></div>`,
 insights:`<div class="chartText"><small>Net revenue</small><div>$48,210 <i>↗ 18.4%</i></div></div><svg class="chartLines" viewBox="0 0 360 125" preserveAspectRatio="none"><path d="M0 93Q20 98 33 83T69 71T105 76T137 52T171 62T205 54T239 42T270 44T300 24T333 28T366 11V130H0Z" fill="#a7ef510e"/><path d="M0 93Q20 98 33 83T69 71T105 76T137 52T171 62T205 54T239 42T270 44T300 24T333 28T366 11" stroke="#d2ff70" stroke-width="3" fill="none" pathLength="1"/><path d="M0 108Q30 109 46 96T96 98T143 80T189 87T230 67T280 66T343 58T373 44" stroke="#8e9eff" stroke-width="2" fill="none" pathLength="1"/></svg><div class="axis">JAN<span>JUN</span>DEC</div>`,
 launch:`<div class="photo"></div><div class="bloom"><small>VOL. 04 &nbsp; / &nbsp; SPRING</small><b>In full<br><em>bloom.</em></b><span>View collection ↗</span></div>`,
 'navigation-kit':`<div class="photo"></div><div class="wayNav"><strong>North.</strong><small>Journal</small><small>Map</small>${ico('menu',14)}</div><div class="wayTitle">The Highlands<span>64°08′ N &nbsp; 21°56′ W</span></div><i class="wayGo">↗</i>`
}
thumb=function(x){
 if(!editorialScenes[x.id])return galleryThumb(x)
 return `<div class="thumb editorial scene-${x.id}" aria-hidden="true">${editorialScenes[x.id]}</div>`
}

