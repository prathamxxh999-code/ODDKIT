const galleryThumb=thumb
const baseSidebar=sidebar
sidebar=function(){
 baseSidebar()
 if(by(location.hash.slice(1))?.type==='Icons'){
 $('aside nav a.on')?.classList.remove('on')
 $('aside nav a[href="#icon-library"]')?.classList.add('on')
 }
}
