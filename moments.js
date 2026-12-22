;(()=>{
const catalog=[
 ['No data available','Empty states','chart-no-axes-column','No metrics for this period.','Try another date range','chart','data dashboard analytics chart missing reports zero'],
 ['No search results','Empty states','search','We couldn’t find a match.','Clear search','lens','search results not found magnifier'],
 ['Empty inbox','Empty states','mail','You’re all caught up.','View archive','inbox','email messages mail'],
 ['No files yet','Empty states','file-plus','Drop in your first file.','Upload a file','folder','documents drive folder'],
 ['Nothing saved','Empty states','bookmark','Your collection starts here.','Browse resources','album','favorites saved bookmark'],
 ['No notifications','Empty states','bell','It’s quiet here for now.','Notification settings','bell','notification alerts silent'],
 ['Empty cart','Commerce','shopping-cart','Your basket is empty.','Continue shopping','cart','shop basket e-commerce'],
 ['No orders yet','Commerce','package','Purchases will appear here.','Explore products','parcel','shipping box order history'],
 ['No transactions','Commerce','wallet','Your activity will appear here.','Add funds','wallet','money balance payment history'],
 ['Payment unsuccessful','Commerce','credit-card','Your payment didn’t go through.','Try another method','credit','declined failed billing card'],
 ['Payment received','Success','check','Your payment is confirmed.','View receipt','receipt','success paid order'],
 ['Offline','Errors','wifi-off','Check your internet connection.','Reconnect','cloud','offline internet lost connection'],
 ['Page not found','Errors','unplug','This page has moved or no longer exists.','Back home','404','broken link error 404'],
 ['Server unavailable','Errors','server','We couldn’t reach the server.','Try again','server','500 error downtime unavailable'],
 ['No access','Errors','lock','This page needs permission.','Request access','lock','403 permission denied unauthorized'],
 ['Session expired','Errors','clock','Please sign in again to continue.','Sign in','clock','timeout login authentication'],
 ['Under maintenance','Errors','wrench','We’re making a few updates.','View status','tools','construction downtime repair'],
 ['Upload failed','Errors','arrow-up','Your file couldn’t be uploaded.','Retry upload','broken','upload failed cloud file'],
 ['Check your email','Onboarding','mail','Open the link we sent you.','Resend email','letter','verification verify sign up account'],
 ['Welcome aboard','Onboarding','rocket','Your workspace is ready.','Get started','rocket','welcome onboarding launch start'],
 ['Invite teammates','Onboarding','user-plus','Make this space your own.','Invite people','people','collaboration add team'],
 ['Connect an account','Onboarding','link','Bring your tools together.','Connect','chain','integrations apps sync'],
 ['No events scheduled','Empty states','calendar','Your calendar is clear.','Create event','calendar','calendar events schedule upcoming'],
 ['No conversations','Empty states','message-circle','Start your first conversation.','New message','chat','chat messages dm conversation'],
 ['No tasks left','Success','check-check','Everything is checked off.','View completed','tasks','done completed checklist'],
 ['Upload complete','Success','check','Your files are ready.','View files','upload','uploaded file success'],
 ['Changes saved','Success','check','Everything is up to date.','Continue','save','saved confirmation sync'],
 ['Storage full','Errors','hard-drive','You’ve reached your storage limit.','Manage files','drive','disk quota full limit'],
 ['Location unavailable','Errors','map-pin','Turn on location to find nearby places.','Enable location','map','location permission gps'],
 ['No matching filters','Empty states','sliders-horizontal','Try removing a filter.','Reset filters','filters','filter zero results'],
 ['Coming soon','Onboarding','hourglass','Something new is on the way.','Notify me','hourglass','upcoming waitlist'],
 ['No photos yet','Empty states','image','Add a photo to your collection.','Add photo','album2','gallery empty image camera']
]
catalog.push(...[["Loading data","Progress","file","We’re fetching the latest records.","Cancel","loading","loading We’re fetching the latest records."],["Sync in progress","Progress","file","Changes are syncing across devices.","View progress","sync","sync Changes are syncing across devices."],["Processing payment","Progress","file","Keep this page open while we confirm your payment.","View status","pending","pending Keep this page open while we confirm your payment."],["Import in progress","Progress","file","Your rows are being added.","View import","import","import Your rows are being added."],["Out of stock","Commerce","file","This product is currently unavailable.","Notify me","stock","stock This product is currently unavailable."],["Refund issued","Commerce","file","The refund is on its way to your payment method.","View refund","refund","refund The refund is on its way to your payment method."],["Delivery in transit","Commerce","file","Your order has left the warehouse.","Track package","truck","truck Your order has left the warehouse."],["Password changed","Account","file","Your new password is active.","Sign in","password","password Your new password is active."],["Verify identity","Account","file","Complete verification to continue.","Verify now","identity","identity Complete verification to continue."],["Account locked","Account","file","Recover access to continue.","Recover account","locked","locked Recover access to continue."],["No team members","Empty states","file","Invite someone to collaborate.","Invite teammate","members","members Invite someone to collaborate."],["No internet access","Errors","file","The network is unavailable.","Network settings","network","network The network is unavailable."],["Rate limit reached","Errors","file","Wait before sending another request.","View limits","rate","rate Wait before sending another request."],["Download complete","Success","file","The file is ready on your device.","Open file","download","download The file is ready on your device."],["Subscription active","Success","file","Your new plan is ready.","Manage plan","plan","plan Your new plan is ready."],["Two-step verification","Account","file","Enter the code from your authenticator.","Enter code","security","security Enter the code from your authenticator."]])
const stills=[]
const extras=['Departure','Architectural forms','Base camp','Open water','Glasshouse','Mixtape','Museum','Coffee break','First draft','Radio','Observatory','Paper lantern']
extras.forEach((name,i)=>catalog.push([name,'Originals','image','',name,'original-'+i,'travel design editorial objects '+name]))
catalog.forEach(([name,info,icon,msg,action,k,kw],index)=>{
 const id=index>=48?'art-'+(index-48):'state-'+k
 let x=by(id);if(!x){x={id};items.push(x)}
 Object.assign(x,{name,info,type:'Illustrations',desc:msg||'Editorial object illustration.',key:'static 3d illustration png '+kw+' '+info,author:'Oddkit · AI-generated artwork',license:'MIT',variants:['PNG'],bg:'#fff',cover:'<img class="stillArt" loading="lazy" decoding="async" alt="" style="position:absolute;inset:6%;width:88%!important;height:88%!important;object-fit:contain;animation:none;transform:none" src="still-'+index+'.png">',still:index,msg,action})
 if(index<48)x.moment=index
 stills.push(x)
})
order.splice(order.indexOf('art-0'),1,...stills.map(x=>x.id))
artPage=function(x){
 main.insertAdjacentHTML('beforeend',`<section class="bench"><div class="line tools"><span id="dimensions">PNG · White background</span>${x.msg?'<button id="useText" class="outline push">Copy UI text</button>':''}<a class="btn solid" download="${x.id}.png" href="still-${x.still}.png">Download PNG</a></div><div style="background:white;color:#181921;text-align:center;padding:30px 16px 46px"><img id="stillDetail" style="width:min(100%,360px)" alt="${x.name}" src="still-${x.still}.png"><h2 style="color:#181921">${x.name}</h2><p style="color:#53575e">${x.msg}</p></div></section><div class="intro"><h3>More ${x.info.toLowerCase()}</h3></div><div class="grid">${stills.filter(o=>o.id!==x.id&&o.info===x.info).map(card).join('')}</div>`)
 if(x.msg)$('#useText').onclick=()=>copy([x.name,x.msg,x.action].join('\n'))
 let img=$('#stillDetail');const dimensions=$('#dimensions');img.onload=()=>dimensions.textContent='PNG · '+img.naturalWidth+' × '+img.naturalHeight+' · White background'
}
window.exportMoments=async function(){
 const b=$('.artFilters .push');b.disabled=true;b.textContent='Preparing…'
 try{const pack={'LICENSE.txt':fflate.strToU8(license+'\nIllustrations generated with OpenAI image generation.')}
 for(const x of stills){const res=await fetch('still-'+x.still+'.png');if(!res.ok)throw Error();pack[x.info+'/'+x.name+'.png']=new Uint8Array(await res.arrayBuffer())}
 download('Oddkit-Illustrations.zip',fflate.zipSync(pack,{level:0}),'application/zip')
 }catch{toast('Unable to download artwork. Please try again.')}finally{b.disabled=false;b.textContent='Download 60 illustrations'}
}
})()
