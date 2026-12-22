const bursts=new Map()
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 if(process.env.ODDKIT_IDEA_STUDIO!=='enabled')return res.status(404).json({error:'Not available.'})
 const fail=(status,error)=>res.status(status).json({error})
 if(req.method!=='POST'||!req.headers['content-type']?.startsWith('application/json'))return fail(405,'Expected a JSON request.')
 if(req.headers.origin!=='https://'+req.headers.host)return fail(403,'Open Idea studio on Oddkit.')
 const key=process.env.OPENROUTER_API_KEY
 if(!key)return fail(503,'Generation is waiting for the site owner to connect OpenRouter. Your prompt is saved.')
 const prompt=req.body?.prompt
 if(typeof prompt!=='string'||!prompt.trim()||prompt.length>8800)return fail(400,'Please shorten your prompt.')
 const now=Date.now(),ip=req.headers['x-real-ip']||'shared'
 for(const [k,v] of bursts)if(v.until<now)bursts.delete(k)
 const count=bursts.get(ip)||{n:0,until:now+60000}
 bursts.set(ip,count)
 if(++count.n>5)return fail(429,'Please wait one minute before generating again.')
 const deadline=Date.now()+90000
 for(let attempt=0;attempt<2;attempt++)try{
 const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:'openrouter/free',max_tokens:3600,reasoning:{enabled:false},provider:{max_price:{prompt:0,completion:0}},messages:[{role:'system',content:'You design polished, functional, original product UI. Return only a responsive body fragment with a single style block. Use semantic HTML, accessible labels, CSS grids, varied type hierarchy, real product copy and example data. Use the full canvas. No markdown, scripts, URLs, images, imports, SVG or inline event handlers. Use native controls, details and summary for disclosure, and search inputs to filter article cards. Include focus, hover and reduced-motion behavior. Avoid placeholder copy. Scope styles using classes. Keep the entire response under 1400 tokens.'},{role:'user',content:prompt}]}),signal:AbortSignal.timeout(attempt?deadline-Date.now():45000)})
 if(r.status===429)return fail(429,'Free generation is rate limited. Please try again later.')
 if(!r.ok && r.status<500)return fail(503,'Free model unavailable. Try again later.')
 const choice=r.ok?(await r.json()).choices?.[0]:null
 const text=choice?.message?.content?.trim()
 if(!text || choice.finish_reason==='length' || !/<(div|section|main|article|form|header|h1|h2|button)\b/i.test(text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi,''))){
   if(!attempt && deadline-Date.now()>12000)continue
   return fail(502,'Free model did not finish the design. Try again with a shorter brief.')
 }
 return res.json({text})
 }catch{if(!attempt)continue;return fail(504,'Generation timed out. Try a shorter brief.')}
}
