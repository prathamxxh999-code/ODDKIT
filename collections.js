;(function(){
const sets=[
['travel','Travel',48,'#c3e6ee','hero-travel date-range combobox carousel rating card checkout-steps'],
['finance','Banking',9,'#c3e7d0','hero-finance stat table line otp-verification date-range toast'],
['audio','Audio',53,'#f7b08b','hero-sound slider icon-button carousel search tabs reel-sonic'],
['projects','Workspace',3,'#c7baff','hero-saas sidebar tree command-palette table dialog file-upload'],
['culture','Events',54,'#ffcbce','hero-event date-picker timeline cart-line coupon checkout-steps reel-ticket'],
['studio','Portfolio',49,'#e4ed9f','hero-agency navbar image testimonial accordion cta site-footer'],
['learning','Learning',56,'#ffe2b8','video progress-bar accordion list breadcrumb tabs editor'],
['social','Community',20,'#bfcfff','sign-up avatar profile-menu toast textarea badge tag'],
['realty','Property',52,'#e2cfb3','carousel filter-bar card price slider date-picker form-validation map'],
['wellness','Wellness',50,'#abdcd4','stepper radio date-picker phone-input toggle alert timeline']
]
for(const [id,name,kitArt,bg,refs] of sets){
 const variants=refs.replace(' search ',' text-input ').replace(' breadcrumb ',' breadcrumbs ').replace(' price ',' pricing-table ').replace(' map',' details').split(' ').filter(id=>by(id)?.fn)
 items.push({id:'collection-'+id,name:name+' UI kit',type:'UI kits',kitArt,bg,author:'Oddkit',license:'MIT',variants,info:variants.length+' components',key:'React design system template '+id,desc:'A coordinated selection of React examples for '+name.toLowerCase()+' products.'})
}
})()
function kitThumb(x){return `<div class="thumb kitDisplay" style="--kitBg:${x.bg};--kitInk:#1a1c23"><div><small>UI KIT   /   0${x.variants.length}</small><strong>${x.name.replace(' UI kit','')}</strong></div><img alt="" src="still-${x.kitArt}.png" loading="lazy"></div>`}
