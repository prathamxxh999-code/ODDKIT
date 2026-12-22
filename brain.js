let engine
onmessage=async({data:{brief,seed}})=>{
 try{
 if(!engine){
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1')
 env.allowLocalModels=false
 env.backends.onnx.wasm.numThreads=1
 engine=await pipeline('text-generation','onnx-community/Qwen2.5-Coder-0.5B-Instruct',{device:'wasm',dtype:'q8',progress_callback:e=>{if(e.status==='progress'&&e.file.endsWith('.onnx'))postMessage({progress:Math.round(e.progress)})}})
 }
 postMessage({working:true})
 const messages=[{role:'system',content:'You design websites. Write ONLY a compact HTML body fragment for the given product. Use semantic nav, main, h1, section, article, button, p, input. No explanations, script, head, styles or html wrapper. Write real labels and believable sample content.'},{role:'user',content:brief+'\nUse '+seed+' layout. Write 3 short sections with useful controls in under 300 tokens.'}]
 const result=await engine(messages,{max_new_tokens:420,return_full_text:false,do_sample:true,temperature:.65,top_p:.91})
 let output=result[0].generated_text
 postMessage({text:typeof output==='string'?output:output.at(-1).content})
 }catch(e){postMessage({error:e.message.slice(0,160)})}
}
