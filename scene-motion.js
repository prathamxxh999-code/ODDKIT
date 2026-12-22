;(()=>{
const moves={
 up:[{translate:'0 13px',opacity:.45},{translate:'0 -2px'},{translate:'0 0',opacity:1}],
 rise:[{translate:'0 7px'},{translate:'0 -6px'},{translate:'0 0'}],
 left:[{translate:'62px 0'},{translate:'-3px 0'},{translate:'0 0'}],
 right:[{translate:'-14px 0',opacity:.55},{translate:'2px 0'},{translate:'0 0',opacity:1}],
 diagonal:[{translate:'0 0'},{translate:'5px -5px'},{translate:'0 0'}],
 fan:[{rotate:'0deg',translate:'0 10px'},{}],
 tilt:[{rotate:'-7deg'},{rotate:'6deg'},{}],
 grow:[{scale:'.12 1',opacity:.6},{scale:'1 1',opacity:1}],
 drop:[{translate:'0 -15px',opacity:.38},{translate:'0 3px'},{translate:'0 0',opacity:1}],
 press:[{translate:'0 0'},{translate:'0 4px',scale:'.95'},{translate:'0 0',scale:'1'}],
 cursor:[{translate:'32px 18px'},{translate:'-5px -5px',scale:'.86'},{translate:'0 0',scale:'1'}],
 switch:[{translate:'-62px 0'},{translate:'2px 0'},{translate:'0 0'}],
 scrub:[{translate:'-75px 0'},{translate:'5px 0'},{translate:'0 0'}],
 track:[{translate:'53px 0'},{translate:'-6px 0'},{translate:'0 0'}],
 pop:[{scale:'.5',opacity:.3},{scale:'1.14'},{scale:'1',opacity:1}],
 pixel:[{scale:'.18',opacity:.28},{scale:'1',opacity:1}],
 beat:[{scale:'1'},{scale:'1.25'},{scale:'.91'},{scale:'1.07'},{scale:'1'}],
 turn:[{rotate:'-180deg'},{rotate:'12deg'},{rotate:'0deg'}],
 dial:[{rotate:'-75deg',opacity:.5},{rotate:'0deg',opacity:1}],
 wipe:[{clipPath:'inset(0 98% 0 0)'},{clipPath:'inset(0 0 0 0)'}],
 type:[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],
 blink:[{opacity:0},{opacity:1},{opacity:0},{opacity:1}],
 float:[{translate:'0 0'},{translate:'0 -11px'},{translate:'0 0'}],
 corner:[{borderRadius:'0px'},{}],
 flip:[{rotate:'x 85deg'},{rotate:'x -14deg'},{rotate:'x 0deg'}],
 trace:[{strokeDasharray:'1',strokeDashoffset:'1'},{strokeDasharray:'1',strokeDashoffset:'0'}],
 shine:[{opacity:.35},{opacity:1},{opacity:.5},{opacity:1}],
 shake:[{translate:'0 0'},{translate:'-5px 0'},{translate:'5px 0'},{translate:'-3px 0'},{translate:'0 0'}]
}
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const resize=new ResizeObserver(entries=>{for(const e of entries){
 const s=e.target.firstElementChild
 if(s)s.style.scale=Math.min(e.contentRect.width/340,e.contentRect.height/200,1.36)
}})
const appear=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.play();appear.unobserve(e.target)}},{threshold:.4})
class Scene extends HTMLElement{
 connectedCallback(){
  resize.observe(this.parentElement)
  appear.observe(this)
  this.wrap=this.parentElement
  this.card=this.closest('article')
  this.card?.addEventListener('pointerenter',this.play)
  this.card?.addEventListener('focusin',this.play)
 }
 disconnectedCallback(){
  resize.unobserve(this.wrap);appear.unobserve(this)
  this.card?.removeEventListener('pointerenter',this.play)
  this.card?.removeEventListener('focusin',this.play)
 }
 play=()=>{
  if(reduce.matches||document.hidden||document.body.classList.contains('paused')||performance.now()-this.played<980)return
  this.played=performance.now()
  const parts=this.querySelectorAll('[data-fx]')
  if(!parts.length){this.firstElementChild?.animate(moves.up,460);return}
  parts.forEach((p,i)=>{
   const name=p.dataset.fx
   if(!moves[name])return
   p.animate(moves[name],{duration:name==='pixel'?320:name==='trace'?940:name==='cursor'?890:name==='shake'?425:660,delay:i*Math.min(60,390/parts.length),easing:name==='type'?'steps(12,end)':'cubic-bezier(.21,.77,.29,1)'})
  })
 }
}
customElements.define('odd-scene',Scene)
})()
