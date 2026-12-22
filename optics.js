function studioLight(T){
 const c=document.createElement('canvas');c.width=512;c.height=256
 const g=c.getContext('2d'),light=g.createLinearGradient(0,0,0,256)
 ;['#f2f5ff','#55565a','#141419','#b3a899','#2d2927'].forEach((v,i)=>light.addColorStop(i/4,v))
 g.fillStyle=light;g.fillRect(0,0,512,256)
 for(const [x,w,h] of [[25,32,130],[68,5,160],[224,74,104],[388,10,200],[463,36,78]]){g.fillStyle='#ffffff';g.fillRect(x,24,w,h)}
 const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;return t
}
function phoneParts(T,group,box,w,h,d,r,kind,tone){
 const android=kind===8,tablet=kind===1
 const metal=[0xa8a299,0x393b3d,0x8797ad,0xcab5a0][tone],glass=[0xada9a1,0x222327,0x53617a,0xd6bca6][tone]
 const z=-d/2
 const finish=(m,rough)=>{m.material.roughness=rough;return m}
 function dot(x,y,z,r,depth,color,shine=.45,rough=.2){
 const m=new T.Mesh(new T.CylinderGeometry(r,r,depth,64),new T.MeshStandardMaterial({color,metalness:shine,roughness:rough}));m.position.set(x,y,z);m.rotation.x=Math.PI/2;group.add(m);return m
 }
 finish(box(w,h,d,r,0,0,0,metal,.88),.24)
 box(w-.032,h-.032,.012,r-.016,0,0,z,0x242426,.58)
 finish(box(w-.047,h-.047,.017,r-.024,0,0,z-.004,glass,.29),.5)
 const rail=w/2
 for(const side of [-1,1]){
 for(const yy of [h/2-.44,-h/2+.44])box(.025,.018,d+.002,.002,side*(rail-.011),yy,0,0x414144,.3)
 for(const [yy,length] of (side===1?android?[[.36,.28],[.87,.5]]:[[.43,.39]]:android?[]:[[.43,.26],[.77,.26],[1.12,.15]])){
 box(.025,length+.02,.083,.01,rail*side,yy,0,0x16171a)
 box(.039,length,.068,.019,rail*side,yy,0,metal,.8)
 }}
 box(.32,.009,.075,.004,0,-h/2,0,0x08080a)
 for(let j=-5;j<6;j++)if(j)box(.033,.009,.033,.004,Math.sign(j)*.23+j*.06,-h/2,0,0x151515)
 box(.34,.015,.012,.007,0,h/2-.026,d/2+.014,0x212124)
 function lens(x,y,base,R){
 for(const [size,dist,dep,col,gloss,rough] of [[1.08,.005,.011,0x282729,.4,.38],[1.02,.022,.043,metal,.94,.16],[.97,.045,.005,0xdedad7,.88,.12],[.93,.049,.009,0x08090c,.12,.28],[.71,.054,.004,0x27272e,.64,.15],[.67,.057,.005,0x06070b,.14,.18],[.49,.061,.004,0x172438,.61,.16],[.37,.064,.005,0x050612,.22,.19],[.22,.068,.003,0x182336,.28,.16]])dot(x,y,base-dist,R*size,dep,col,gloss,rough)
 dot(x+R*.14,y+R*.18,base-.071,.09*R,.002,0x738ab4)
 dot(x-R*.23,y-R*.19,base-.071,.045*R,.002,0x97c7ff)
 }
 const x=rail-(tablet?.27:.34),y=h/2-.34
 if(android){
 for(let j=0;j<3;j++)lens(x,y-j*.416,z-.012,.175)
 lens(x-.36,y,z-.012,.103);lens(x-.36,y-.42,z-.012,.103)
 }else{
 let a=tablet?.44:.86,px=rail-a/2-.09,py=h/2-a/2-.09
 for(let k=0;k<6;k++)finish(box(a-k*.009,a-k*.009,.012,a*.255-k*.004,px,py,z-.017-k*.007,glass,.44),.36)
 lens(x,y,z-.06,tablet?.134:.185)
 if(!tablet){lens(x,y-.38,z-.06,.185);lens(x-.337,y-.19,z-.06,.185);dot(x-.341,y-.477,z-.063,.079,.01,0x161719);dot(x-.216,y-.488,z-.066,.018,.008,0x090909)}
 }
 const fx=x-(tablet?.105:.339),fy=y+(android?-.21:tablet?-.188:.09),fz=z-(android?.018:.066)
 dot(fx,fy,fz,.071,.008,0x5b5a56);dot(fx,fy,fz-.005,.061,.006,0xfff3db,0);dot(fx,fy,fz-.009,.035,.002,0xe7c790,0)
}
