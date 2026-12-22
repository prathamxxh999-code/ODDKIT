const bursts=new Map()
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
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
 try{
 const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:'openrouter/free',max_tokens:2300,messages:[{role:'system',content:'You design polished, functional, original product UI. Return only a responsive body fragment with a single style block. Use semantic HTML, accessible labels, CSS grids, varied type hierarchy, real product copy and example data. Use the full canvas. No markdown, scripts, URLs, images, imports, SVG or inline event handlers. Use native controls, details and summary for disclosure, and search inputs to filter article cards. Include focus, hover and reduced-motion behavior. Avoid placeholder copy. Scope styles using classes.'},{role:'user',content:prompt}]}),signal:AbortSignal.timeout(50000)})
 if(!r.ok)return fail(503,'Free model unavailable. Try again later.')
 const text=(await r.json()).choices?.[0]?.message?.content
 if(!text)return fail(502,'The model returned no design. Try again.')
 res.json({text})
 }catch{return fail(504,'Generation timed out. Try a shorter brief.')}
}
