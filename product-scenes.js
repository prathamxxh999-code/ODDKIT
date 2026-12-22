;(()=>{
const {draw,S,tag,T,tiny,row,col,apart,layer,paper,dark,glass,icon,many,box,chip,photo,bgPic,face,pointer,ink,milk,lime,orange,blue,lilac,pink,mint,dots,grid,line,hr,trace,check,stroke,list,section,key,progress,pad,big,mono,serif,on}=window.specKit

S('pricing-table','#e9ecd8',row(['Solo','Studio'].map((s,i)=>paper(col(tiny(s)+T(i?'$29':'$9',29)+chip('Choose '+icon('arrow-right',13),i?ink:'#eee',i?milk:ink,'font-size:11px;padding:7px'),12),111,i?'background:#d5f660;rotate:4deg':'rotate:-4deg','up')).join(''),4))
S('cart-line','#afc5ee',paper(row(photo(2,106,83,12)+col(T('Tempo 01',17)+T('$128',14,500)+row(icon('minus',13)+T('1',13)+icon('plus',13,'turn'),14,'width:89px;padding:5px 8px;background:#f1f2f6;border-radius:12px'),7),14),243,'padding:12px'))
S('checkout-steps',dots('#edddd0'),paper(col(row(icon('package')+T('Shipping')+check)+progress(.62,ink,187)+row(icon('credit-card',17,'flip')+T('Payment')+icon('chevron-right',16)),12),222))
S('rating','#2e2525',col(T('4.9',57,540,serif)+row(many(5,i=>T('★',30,400,i===4?'color:#a87837':'','pop')),5),2,'align-items:center;color:#ffd261'))
S('coupon','#fdb1c5',paper(row(T('25%',36,680)+tag(tiny('Use code')+T('FIRST25',18,600,mono),'border-left:1px dashed #333;padding-left:18px','wipe'),18),222,'rotate:-8deg;border-radius:5px;background:#fff3d8;outline:1px dashed #873842;outline-offset:-6px;padding:22px')+layer(245,112,icon('scissors',27,'tilt'),'color:#3d1631'))
S('login','#17233f',bgPic(0)+paper(col(T('Welcome back',19)+row(icon('lock',14)+T('••••••••',13,500,'letter-spacing:2px','type'),8,'padding:9px;border:1px solid #fff6;border-radius:10px')+chip('Sign in →',milk,ink,'border-radius:9px')),190,glass))
S('sign-up','#b4dfda',paper(col(apart(T('Join the team',19)+row(face(5,26)+face(1,26),3))+line(199,'#e6e7eb',2)+chip('Create account '+icon('arrow-right',16,'right'),on,milk)),234))
S('password-reset','#f0d098',col(icon('key-round',52,'turn')+T('Reset password',20)+T('Send a reset link ↗',13,500,'text-decoration:underline'),11,'align-items:center;color:#3f2e14'))
S('otp-verification',grid('#392c71'),paper(col(apart(row(icon('mail')+T('Verification code'))+tiny('Now'))+T('627 904',32,600,mono+'letter-spacing:2px','flip')+T('Expires in 60 seconds',12,440)),225))
S('profile-menu','#dbadc2',paper(col(row(face(1,41)+col(T('Nina Ruiz',16)+T('Personal account',12,440),2)+icon('chevron-down',17,'turn'),10)+hr+row(icon('settings',16)+'Settings')+row(icon('log-out',16)+'Sign out')),206,'font-size:13px','drop'))
S('permission-button','#bfd1dc',col(chip(icon('lock',20,'shake')+' Request access',ink,milk,pad)+T('View only',13,550),12,'color:#374354;align-items:center'))
S('hero','#92301b',bgPic(3)+layer(23,87,T('Form<br>& Field.',46,520,serif+'line-height:.86','wipe'),'color:white;text-shadow:0 2px 10px #4b100a55')+layer(251,130,chip(icon('arrow-up-right',24,'diagonal'),milk,ink,'padding:12px')))
S('features','#212327',row(paper(col(icon('zap',28,'pop')+T('Fast<br>by design.',19),23),118,'background:#dfff70')+col(paper(row(icon('shield')+'Secure'),123,'background:#cbc3ff;padding:16px','right')+paper(row(icon('cloud')+'Synced'),123,'padding:16px','right')),10))
S('testimonial','#f8ded0',row(face(5,83)+col(T('“Every little<br>detail clicks.”',23,550,serif,'wipe')+tiny('Kai · Designer')),16,'color:#351908'))
S('logos','#ececea',col(tiny('Built with','text-align:center')+row(list(['Orbit','Forma','North'],(n,i)=>row(icon(['aperture','triangle','asterisk'][i],22,'turn')+T(n,16,680),3)),15),19,'color:#16181d'))
S('cta','#e3fa76',col(T('Let’s build.',39,630)+chip('Start a project '+icon('arrow-up-right',17,'diagonal'),ink,milk,'align-self:center;'),14,'color:#111')+pointer(220,122,orange))
S('faq','#d6cbfa',col(tiny('FAQ')+apart(T('How does it work?',20,550,serif)+icon('plus',18,'turn'))+line(234,ink,1)+apart(T('Can I use it for free?',20,550,serif)+icon('plus',18,'turn')),12,'color:#23183c'))
S('site-footer','#151714',col(apart(T('soil®',49,600,serif)+icon('arrow-up-right',33,'diagonal'))+line(241,'#cbdfad66',1)+apart(tiny('Shop')+tiny('Journal')+tiny('Contact')),14,'color:#d7efa7'))
delete window.specKit

})()
