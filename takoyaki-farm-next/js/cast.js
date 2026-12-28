// Shared Farmelune cast. Use the source game's own images in place.
window.NanaCast=(()=>{
 const art=window.RESTAURANT_INDIV65||{},cache=new Map()
 const residents=[8,23,1,5,6,7,10,13,14,16,11,17,19,20,25,26,0,2,3,4,9,12,15,18,21,22,24,27,28,29]
 const guests=[['normal',24],['normal',26],['normal',13],['normal',17],['normal',7],['tako',5]]
 const crew=[0,1,3,2]
 function picture(key,src){
  if(!src)return null
  if(!cache.has(key)){
   const im=new Image();im.src=src;cache.set(key,im)
  }
  return cache.get(key)
 }
 function sprite(type,id=0){
  const data=art[type]?.[id]
  return data?picture(type+id,'data:image/png;base64,'+data):null
 }
 function villager(id){
  const v=id%55
  return v<30?sprite('normal',residents[v]):v<40?sprite('tako',v-30):sprite('vip',v-40)
 }
 function avatar(im,size){
  if(!im)return document.createElement('span')
  const img=document.createElement('img')
  img.src=im.src;img.alt='';img.style.cssText='height:'+size+'px;width:auto;object-fit:contain;image-rendering:auto;flex:none'
  return img
 }
 function paint(ctx,im,x,y,h,col=0,row=0,cols=1,rows=1){
  if(!im?.naturalWidth)return false
  const sw=im.naturalWidth/cols,sh=im.naturalHeight/rows,w=h*sw/sh
  const density=ctx.getTransform().a
  ctx.save()
  ctx.imageSmoothingEnabled=h*density<sh
  if(ctx.imageSmoothingEnabled)ctx.imageSmoothingQuality='high'
  ctx.drawImage(im,col*sw,row*sh,sw,sh,Math.round(x*density-w*density/2)/density,Math.round(y-h),w,h)
  ctx.restore()
  return true
 }
 const farmer=picture('farmer',window.FARMELUNE_ART?.farmer)
 const source=document.querySelector('#sheet .staffArt103')
 const sheet=source?picture('staffSheet',getComputedStyle(source).backgroundImage.match(/^url\(["']?([^"')]+)/)?.[1]):null
 function staff(ctx,id,frame,x,y,h){
  const row=crew[id]
  return paint(ctx,sheet,x,y,h,frame,row,4,20)||paint(ctx,sprite('staff',row*2+(frame?1:0)),x,y,h)
 }
 function badge(id){
  const cv=document.createElement('canvas');cv.width=120;cv.height=168
  cv.style.cssText='width:44px;height:auto;flex:none;image-rendering:auto'
  const draw=()=>staff(cv.getContext('2d'),id,0,60,168,168)
  if(!draw())(sheet||sprite('staff',crew[id]*2))?.addEventListener('load',draw,{once:true})
  return cv
 }
 for(let i=0;i<8;i++){villager(i);sprite('chef',i)}
 guests.forEach(pair=>sprite(...pair))
 return {paint,farmer,villager,avatar,staff,badge,chef:i=>sprite('chef',i),guest:i=>sprite(...guests[i%guests.length])}
})()
