const bursts=new Map()
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const fail=(status,error)=>res.status(status).json({error})
 if(req.method!=='POST'||!req.headers['content-type']?.startsWith('application/json'))return fail(405,'Expected a JSON request.')
 if(req.headers.origin!=='https://'+req.headers.host)return fail(403,'Open Idea studio on Oddkit.')
 const key=process.env.OPENROUTER_API_KEY
 if(!key)return fail(503,'Shared AI needs a site key. Select On device or use your own free OpenRouter key.')
 const prompt=req.body?.prompt
 if(typeof prompt!=='string'||!prompt.trim()||prompt.length>3500)return fail(400,'Please shorten your prompt.')
 const now=Date.now(),ip=req.headers['x-real-ip']||'shared'
 for(const [k,v] of bursts)if(v.until<now)bursts.delete(k)
 const count=bursts.get(ip)||{n:0,until:now+60000}
 bursts.set(ip,count)
 if(++count.n>5)return fail(429,'Please wait one minute before generating again.')
 try{
 const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:'openrouter/free',max_tokens:2300,messages:[{role:'user',content:prompt}]}),signal:AbortSignal.timeout(50000)})
 if(!r.ok)return fail(503,'Free model unavailable. Try again later or use On device.')
 const text=(await r.json()).choices?.[0]?.message?.content
 if(!text)return fail(502,'The model returned no design. Try again.')
 res.json({text})
 }catch{return fail(504,'Generation timed out. Try a shorter brief.')}
}
