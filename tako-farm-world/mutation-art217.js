/* FARMELUNE 2.17: independent transparent 48x48 PNG icons from the supplied 4x4 mutation sheet.
   Stable indices 0–15 follow mutNames10. No save state or game rules are modified. */
(function(art){
  if(!art)return;
  for(let i=0;i<16;i++){
    const id=String(i+1).padStart(2,'0'),dir='assets09/mutations217/';
    art['mutation'+i]=dir+'crop-'+id+'.png';
    art['mutationShadow'+i]=dir+'shadow-'+id+'.png';
    const preload=new Image();preload.src=art['mutation'+i];
  }
})(window.FARMELUNE_ART);
