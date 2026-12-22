/* npm install --no-save playwright-core esbuild
   node tests/market.cjs http://localhost:4891/ */
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),es=require('esbuild')
;(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER||'msedge',chromiumSandbox:true})
 const url=process.argv[2]||'http://127.0.0.1:4891/'
 try{
 for(const width of [360,1440]){
 const p=await browser.newPage({viewport:{width,height:860},isMobile:width<500,hasTouch:width<500,permissions:['clipboard-write','clipboard-read'],reducedMotion:'reduce'})
 p.setDefaultTimeout(15000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const go=async id=>{await p.goto(url+'#'+id,{waitUntil:'domcontentloaded'});await p.waitForTimeout(190);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,id)}
 const download=async(sel,pattern)=>{const waiting=p.waitForEvent('download');await p.click(sel);const d=await waiting;assert.match(d.suggestedFilename(),pattern);assert.ok(require('fs').statSync(await d.path()).size>500)}
 await go('playground')
 const catalog=await p.evaluate(()=>[playArt.size,new Set([...playArt.values()].map(x=>x.css)).size,new Set([...playArt.values()].map(x=>x.from)).size])
 assert.deepEqual(catalog,[119,119,119])
 const deck=id=>p.frameLocator('[data-demo="'+id+'"]')
 const hold=deck('hold').locator('button')
 await hold.focus();await p.keyboard.down('Space');await p.waitForTimeout(130);await p.keyboard.up('Space')
 assert.equal(await deck('hold').locator('output').textContent(),'Hold to confirm')
 await hold.hover();await p.mouse.down();await p.waitForTimeout(1350);await p.mouse.up()
 assert.equal(await deck('hold').locator('output').textContent(),'Verified')
 await deck('toggle').locator('button').click()
 assert.equal(await deck('toggle').locator('button').getAttribute('aria-pressed'),'true')
 await p.locator('[data-demo=slider]').scrollIntoViewIfNeeded();await deck('slider').locator('button').press('ArrowUp')
 assert.equal(await deck('slider').locator('button').getAttribute('aria-valuenow'),'63')
 await p.locator('.playGrid article button').first().click()
 assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/function instrument/)
 await p.locator('.playGrid article a').first().click()
 await download('#demoSave',/jsx$/)
 await p.keyboard.press('Escape')
 await p.selectOption('#playFilter','2');assert.ok(await p.locator('article').count())
 await p.evaluate(()=>{search.value='button';search.dispatchEvent(new Event('input'))})
 await p.waitForSelector('#results')
 assert.match(await p.locator('#results').innerText(),/Button/i)
 await go('button')
 assert.ok(await p.evaluate(()=>{const a=document.querySelector('#variant'),b=a.parentElement;return Math.abs(a.getBoundingClientRect().top-b.getBoundingClientRect().top)<4}))
 for(const w of [1280,768,375]){
 await p.click('.screenTools [aria-label*="'+w+'px"]')
 await p.waitForFunction(w=>document.querySelector('.canvas iframe').contentWindow.innerWidth===w,w)
 assert.ok(await p.evaluate(()=>document.querySelector('iframe').getBoundingClientRect().right<=innerWidth+1))
 }
 for(const id of ['button','hero','hero-travel','login','data-table']){
 if(!await p.evaluate(id=>!!by(id),id))continue
 await go(id);await p.click('.edBrowse summary')
 for(const seed of [1,8,10240]){
 await p.fill('#designNo',String(seed));await p.press('#designNo','Tab')
 await p.frameLocator('#stage iframe').locator('.edition').waitFor()
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 es.transformSync(await p.evaluate(()=>source),{loader:'jsx'})
 }
 await p.click('#original')
 }
 await download('.jsxDownload',/jsx$/)
 await go('ideas')
 await p.route('**/api/design',r=>r.fulfill({json:{text:'<template><section><input type="search"><article>Tokyo</article><article>Osaka</article><button onclick="alert(1)">Book</button></section></template><style>section{color:blue}</style>'}}))
 await p.fill('#brief','Booking');await p.click('#make')
 const ai=p.frameLocator('.aiFrame')
 await p.waitForSelector('.aiFrame');await ai.locator('input').fill('Tokyo')
 assert.equal(await ai.locator('article:visible').count(),1)
 assert.equal(await ai.locator('button').getAttribute('onclick'),null)
 await ai.locator('button').click();assert.match(await ai.locator('output').innerText(),/selected/)
 await p.click('#switchAI');es.transformSync(await p.locator('#aiOutput pre').textContent(),{loader:'jsx'})
 await download('#saveAI',/jsx$/)
 if(width<1040)await p.click('#seeDraft');await p.fill('#brief','Add Kyoto')
 await p.press('#brief','Enter')
 await p.waitForFunction(()=>document.querySelectorAll('#messages .reply').length===2)
 await p.click('#newChat');assert.equal(await p.locator('#messages .sent').count(),0)
 await go('guide');await p.click('[onclick="inspireGuide()"]')
 await go('mockups');await p.waitForSelector('#model')
 for(let i=0;i<9;i++)await p.selectOption('#model',String(i))
 await p.setInputFiles('#artwork',require('path').resolve(__dirname,'../stage-2.jpg'))
 await p.selectOption('#model','3');await p.waitForTimeout(950)
 await download('#saveFrame',/png$/)
 await p.selectOption('#studioMode','3d')
 await p.waitForTimeout(230);await download('#saveFrame',/png$/)
 if(width===1440&&await p.isVisible('#clip'))await download('#clip',/webm$/)
 await go('playground')
 const gaps=[]
 for(let page=0;page<10;page++){
 for(const el of await p.locator('iframe[data-demo]').all()){
 await el.scrollIntoViewIfNeeded()
 const name=await el.getAttribute('data-demo')
 const inner=deck(name).locator('.kit').first()
 await inner.waitFor({state:'attached'})
 const extra=await inner.evaluate(e=>e.ownerDocument.documentElement.scrollWidth-e.ownerDocument.defaultView.innerWidth)
 if(extra>2)gaps.push([name,extra])
 }
 const next=p.getByRole('button',{name:'Next',exact:true}).last()
 if(!await next.isEnabled())break
 await next.click()
 }
 console.log(width,{errors,gaps});assert.deepEqual(errors,[]);assert.deepEqual(gaps,[])
 await p.close()
 }
 }finally{await browser.close()}
})()
