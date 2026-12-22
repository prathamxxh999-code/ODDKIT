// Map the photographed screen to unit texture coordinates using the inverse homography.
function printScreen(img,screen,id,art,fill){
 const corners={0:[529,82,880,31,880,976,529,953],2:[246,93,1197,93,1197,666,246,666],3:[247,229,1200,63,1211,634,232,715]}
 const canvas=document.createElement('canvas')
 const w=canvas.width=img.naturalWidth,h=canvas.height=img.naturalHeight
 const ctx=canvas.getContext('2d')
 ctx.drawImage(img,0,0)
 const raw=ctx.getImageData(0,0,w,h),out=raw.data
 const [x,y,x1,y1,x2,y2,x3,y3]=corners[id]
 const dx=x1-x2,dy=y1-y2,ex=x3-x2,ey=y3-y2,s=x-x1+x2-x3,t=y-y1+y2-y3
 const den=dx*ey-ex*dy,g=(s*ey-ex*t)/den,k=(dx*t-s*dy)/den
 const a=x1-x+g*x1,b=x3-x+k*x3,d=y1-y+g*y1,e=y3-y+k*y3
 const tw=screen.width,th=screen.height,pix=screen.getContext('2d').getImageData(0,0,tw,th).data
 const aspect=[.462,1,1.66,1.778][id],ratio=tw/th/aspect
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 const z=4*(j*w+i)
 if(out[z+1]-Math.max(out[z],out[z+2])<8)continue
 const A=a-i*g,B=b-i*k,D=d-j*g,E=e-j*k,det=A*E-B*D
 let u=((i-x)*E-(j-y)*B)/det,v=((j-y)*A-(i-x)*D)/det
 if(u<-.02||u>1.02||v<-.02||v>1.02)continue
 if(art&&!fill){
 if(ratio>1)v=(v-.5)*ratio+.5
 else u=(u-.5)/ratio+.5
 }
 const tx=Math.max(0,Math.min(tw-1,u*tw)),ty=Math.max(0,Math.min(th-1,v*th))
 const left=Math.floor(tx),top=Math.floor(ty),p=4*(top*tw+left),q=left===tw-1?0:4,r=top===th-1?0:4*tw
 for(let m=0;m<3;m++)out[z+m]=(pix[p+m]*(1-tx+left)+pix[p+q+m]*(tx-left))*(1-ty+top)+(pix[p+r+m]*(1-tx+left)+pix[p+q+r+m]*(tx-left))*(ty-top)
 }
 ctx.putImageData(raw,0,0)
 return canvas
}
