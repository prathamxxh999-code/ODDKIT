// Local multinomial classifier. Training documents are product briefs and labeled design examples.
const ideaExamples=[
 ['shopping shop ecommerce marketplace products cart order clothes fashion groceries checkout retail sneakers','bank banking payments money accounts stock investment budget trading wallet dashboard finance','fitness doctor clinic patient medical meditation workout gym hospital health','team cloud workflow saas software management analytics productivity crm subscription','hotel tour trip flights vacation booking travel mountains tourism itinerary destination','study students university school courses tutor learning classes','designer creator artist creative design video editing maker','studio agency design portfolio work case studies architecture photographer','kanban notes planner tasks todo calendar productivity reminders project management','music audio streaming movie records podcast song vinyl player radio entertainment','friends chat feed social network forum group messaging event festival conference concert','apartment homes property housing listing estate rent house rentals'],
 ['landing hero intro onboarding signup welcome first','search discover browse find filters explore catalog','select choose compare plans product pricing cart checkout','complete confirm success payment receipt transaction verify confirmation','activity history returning recent resume continue dashboard'],
 ['bright neon bold colorful lime pop playful funky genz','magazine serif clean elegant editorial luxury fashion premium warm','glass dark navy blue futuristic glowing translucent gradient tech','light mint calm green gentle soft organic nature wellness','minimal monochrome white black professional simple grayscale','retro vintage poster pink nostalgic orange print tape'],
 ['orbit rotate circle spin','reveal fade slide entrance','celebrate confetti burst completion','ripple tap wave','flip card turn','animated text type typography','bounce spring','aurora background ambient glow']
]
const words=s=>s.toLowerCase().normalize('NFKC').match(/[\p{L}\p{N}]+/gu)||[]
const ideaModels=ideaExamples.map((docs,k)=>{
 const counts=docs.map((doc,i)=>{const label=[domains,tasks,moods,beats.map(b=>[b])][k][i];let tokens=words(doc+' '+label[0]+' '+(k<2?label[1]:'')),n=new Map()
 tokens.forEach(t=>n.set(t,(n.get(t)||0)+1));return {n,size:tokens.length}})
 const vocab=new Set(counts.flatMap(c=>[...c.n.keys()]))
 return (s,fallback)=>{let ts=words(s).filter(t=>vocab.has(t)&&t.length>2&&!['and','the','with','for','their','from','your','design','make','use','that','help','app'].includes(t))
 if(!ts.length)return fallback
 let score=counts.map(c=>ts.reduce((sum,t)=>sum+Math.log(((c.n.get(t)||0)+.15)/(c.size+.15*vocab.size)),0))
 return score.indexOf(Math.max(...score))}
})
function classifyIdea(s){return ideaModels.map((predict,i)=>predict(s,setup[i]))}
function ideaHero(d){return by('hero-'+['agency','finance','travel','saas','travel','saas','agency','agency','saas','sound','event','travel'][d])}
function ideaBox(){
 const form=document.createElement('form');form.className='ideaForm'
 form.innerHTML='<label>Describe the experience<textarea required maxlength="800" placeholder="A minimal banking dashboard to compare savings plans" id="ideaQuery"></textarea></label><div class="line"><button type="submit" class="solid">Design from brief</button><button type="button" class="outline" id="nativeAI" hidden>Use device AI</button><small id="modelState" role="status">Local design matching · No API key</small></div>'
 $('.ideacontrol').before(form)
 const input=form.querySelector('textarea'),note=$('#modelState'),native=$('#nativeAI')
 input.value=setup[4]||''
 function apply(values,reason){
 if(!form.isConnected)return
 setup=[...values,input.value.trim()];document.querySelectorAll('.ideacontrol select').forEach((s,i)=>s.value=setup[i]);compose();note.textContent=reason+' · '+domains[setup[0]][0]+' / '+moods[setup[2]][0]
 }
 form.onsubmit=e=>{e.preventDefault();if(input.value.trim())apply(classifyIdea(input.value),'Local match');else input.focus()}
 if(window.LanguageModel?.availability)LanguageModel.availability().then(status=>{if(status!=='available')return
 native.hidden=false
 native.onclick=async()=>{
 if(!input.value.trim())return input.focus()
 native.disabled=true;note.textContent='Reading brief on device…';let session
 const timeout=AbortSignal.timeout(25000)
 try{session=await LanguageModel.create({signal:timeout});let result=await session.prompt('Classify a UI design request. Return only a JSON array of four zero-based integer indices for industry, task, visual mood and motion in order. Options '+JSON.stringify([domains.map(x=>x[0]),tasks.map(x=>x[0]),moods.map(x=>x[0]),beats])+' Request '+JSON.stringify(input.value),{signal:timeout})
 let values=JSON.parse(result.match(/\[[\d,\s]+\]/)?.[0]||'null')
 if(!Array.isArray(values)||values.length!==4||!values.every((x,i)=>Number.isInteger(x)&&ideaExamples[i][x]))throw Error()
 apply(values,'On-device AI')
 }catch{apply(classifyIdea(input.value),'Device model unavailable. Local match')}finally{session?.destroy();native.disabled=false}}
 }).catch(()=>{})
}
