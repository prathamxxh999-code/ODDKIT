;(()=>{
 const x=by('ripple')
 x.variants=['Lagoon','Mercury','Amber']
 x.desc='Tap the water to move the source of the waves. Press Enter to ripple from the center.'
 x.fn=function water(root,v){
 const box=root.parentElement,calm=matchMedia('(prefers-reduced-motion: reduce)')
 const el=document.createElement('button')
 root.innerHTML=''
 box.style.cssText='padding:0;position:relative;isolation:isolate;background:#112729;'+(box.tagName==='MAIN'?'min-height:100dvh':'min-height:320px')
 root.style.cssText='position:absolute;inset:0;width:100%;max-width:none'
 el.style.cssText='width:100%;height:100%;padding:0;display:block;border:none;border-radius:0;cursor:crosshair;outline-offset:-6px;filter:none;overflow:hidden;background:#112729;position:relative'
 el.setAttribute('aria-label','Make a water ripple')
 el.innerHTML='<canvas style="display:block;width:100%;height:100%;position:absolute;inset:0"></canvas>'
 root.append(el)
 const c=el.firstChild,ctx=c.getContext('2d',{alpha:false})
 let w,h,frame,last=-100,t0=performance.now(),cx=.51,cy=.52,pixels,field
 function resize(){
 w=c.width=Math.min(480,Math.max(1,Math.round(el.clientWidth)))
 h=c.height=Math.min(420,Math.max(1,Math.round(w*el.clientHeight/Math.max(el.clientWidth,1))))
 pixels=ctx.createImageData(w,h);field=new Float32Array(w*h*4)
 shape();draw(performance.now())
 }
 function shape(){
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++){
 const a=(x-cx*w)/Math.min(w,h),b=(y-cy*h)/Math.min(w,h)*1.39
 const d=Math.hypot(a,b)+.001
 field[k++]=d;field[k++]=(a*.57-b*.82)/d
 field[k++]=Math.sin(6*a+4*b)*.1+Math.cos(4*a-3*b)*.13+Math.sin(a*13+b*9)*.032
 field[k++]=.045*Math.sin(x*13+y*51)*Math.cos(y*87+x*14)
 }}
 const [low,mid,high]=[[[2,18,27],[26,116,118],[209,255,231]],[[13,15,33],[96,121,169],[243,244,255]],[[37,11,20],[200,87,41],[255,246,200]]][v]
 const ramp=new Uint8ClampedArray(256*3)
 for(let i=0;i<256;i++)for(let j=0;j<3;j++)ramp[i*3+j]=i<130?low[j]+(mid[j]-low[j])*i/130:mid[j]+(high[j]-mid[j])*(i-130)/125
 function draw(t){
 const time=calm.matches?1.72:(t-t0)/1000
 const waves=new Float32Array(1800)
 for(let n=0;n<waves.length;n++){
 const d=n/1000,phase=(time%3.1)*.35-d
 for(let s=phase;s<1.5;s+=1.085){
 if(s<-.05||s>1)continue
 const amp=Math.exp(-s*4.9-d*1.1)*Math.min(1,(s+.05)*20)*Math.min(1,d*25)
 waves[n]+=amp*(Math.sin(s*65+.3)*.91+Math.cos(s*124)*.22)
 }}
 const data=pixels.data,fall=Math.sin(time*.85)*.044
 for(let i=0;i<data.length;i+=4){
 const d=field[i],m=field[i+1],a=waves[(d*1000)|0]||0
 const light=.29+field[i+2]+fall+field[i+3]+m*a+.15*m-.095*d
 const index=3*Math.max(0,Math.min(255,(light*214+Math.max(0,light-.53)*395+Math.abs(a)*24)|0))
 data[i]=ramp[index];data[i+1]=ramp[index+1];data[i+2]=ramp[index+2];data[i+3]=255
 }
 ctx.putImageData(pixels,0,0)
 }
 function run(t){if(!calm.matches&&t-last>=40&&pixels){last=t;draw(t)}frame=requestAnimationFrame(run)}
 el.onclick=e=>{const r=el.getBoundingClientRect();cx=e.detail?(e.clientX-r.left)/r.width:.5;cy=e.detail?(e.clientY-r.top)/r.height:.5;t0=performance.now();shape();draw(t0)}
 const observer=new ResizeObserver(resize);observer.observe(el);resize();frame=requestAnimationFrame(run)
 return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
 }
})()
