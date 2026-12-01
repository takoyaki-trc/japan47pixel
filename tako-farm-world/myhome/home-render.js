/* Home building interface; no dependency on legacy home state. */
(function(ns){
 let mode='clear',selected=ns.START,floor='wood',zoom=1,legacy=false,ctx=null,view=null,feedback='';
 const fmt=n=>Number(n).toLocaleString('ja-JP'),bt=(label,cmd,cls='',disabled=false)=>'<button type="button" class="mhBtn150 '+cls+'" data-a="v10mh150:'+cmd+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
 ns.legacy=()=>legacy;
 ns.resetView=()=>{legacy=false;mode='clear';selected=ns.START;view=null;zoom=1;feedback=''};
 function capture(){let el=document.getElementById('mhViewport150');if(el)view={x:el.scrollLeft,y:el.scrollTop,w:el.scrollWidth,h:el.scrollHeight}}
 function restore(){let el=document.getElementById('mhViewport150');if(!el)return;if(view){el.scrollLeft=(view.x+el.clientWidth/2)*el.scrollWidth/Math.max(1,view.w)-el.clientWidth/2;el.scrollTop=(view.y+el.clientHeight/2)*el.scrollHeight/Math.max(1,view.h)-el.clientHeight/2}else{let t=el.querySelector('[data-tile150="'+selected+'"]');if(t){el.scrollLeft=t.offsetLeft-el.clientWidth/2+t.offsetWidth/2;el.scrollTop=t.offsetTop-el.clientHeight/2+t.offsetHeight/2}}}
 ns.render=function(c){ctx=c;let fresh=c.s.homeBuild150?.version!==2,a=ns.state(c.s);if(fresh)c.save();let q=ns.quote(c.s,mode,selected,floor),cost=ns.landPrice(a.land.length+1),counts=a.land.filter(i=>a.ground[i]==='leveled').length;
 let h='<div class="mhHead150"><div class="mhWallet150">'+c.icon('coin')+'<div><small>所持金</small><b>'+fmt(c.s.coins)+' G</b></div></div><div><small>所有土地</small><b>'+a.land.length+' / 144</b></div><div><small>整地済み</small><b>'+counts+' マス</b></div></div>';
 h+='<div class="mhTabs150">'+[['clear','片付け'],['level','整地'],['land','土地購入'],['floor','床を敷く'],['remove','床を保管']].map(([id,n])=>bt(n,'mode:'+id,mode===id?'on':'')).join('')+'</div>';
 h+='<div class="mhViewHead150"><span>建築エリア</span><div>'+bt('−','zoom:-1','mini',zoom<=.65)+'<b>'+Math.round(zoom*100)+'%</b>'+bt('＋','zoom:1','mini',zoom>=1.6)+'</div></div>';
 h+='<div class="mhViewport150" id="mhViewport150"><div class="mhGrid150" style="--tile150:'+Math.round(45*zoom)+'px">';
 for(let i=0;i<ns.SIZE*ns.SIZE;i++){let owned=a.land.includes(i),adj=ns.canLand(a,i),f=a.floor[i],stage=owned?a.ground[i]:'wild',cls=(owned?' owned':adj?' available':' locked')+(f?' floor-'+f:'')+(selected===i?' selected':'');let label=owned?(f?'床あり':stage==='wild'?ns.obstacles[ns.obstacle(i)].name:stage==='cleared'?'片付け済み':'整地済み'):adj?'購入可能':'未解放';h+='<button type="button" class="mhTile150'+cls+'" data-tile150="'+i+'" data-a="v10mh150:tile:'+i+'" aria-label="土地 '+(i+1)+' '+label+'" '+(!owned&&!adj?'disabled':'')+' style="--terrain151:url(&quot;'+ns.terrain(i,stage)+'&quot;)">'+(!owned&&adj&&mode==='land'?'<span class="mhPlus151">＋</span>':'')+'</button>'}
 h+='</div></div><div class="mhLegend150"><span>明るい土地＝所有地</span><span>黄色枠＝選択中</span></div>';
 if(mode==='floor')h+='<div class="mhCatalog150">'+ns.floors.map(f=>'<button type="button" class="mhMaterial150 '+(floor===f.id?'on':'')+'" data-a="v10mh150:material:'+f.id+'"><i class="floor-'+f.style+'"></i><b>'+f.name+'</b><small>'+fmt(f.price)+' G</small><small>保管 '+a.stock[f.id]+'枚</small></button>').join('')+'</div>';
 h+='<div class="mhAction150"><div><small>選択マス '+(selected+1)+'</small><b>'+q.msg+'</b></div>'+bt(q.cost>0?fmt(q.cost)+' G':q.ok?q.msg:'実行できません','apply','primary',!q.ok)+'</div>';
 if(feedback)h+='<div class="mhFeedback151" role="status">'+feedback+'</div>';
 h+='<p class="mhHint150">'+(mode==='clear'?'雑草や石のある所有地を選択して片付けよう。':mode==='level'?'片付けた土地を整地すると床を敷けます。最初の1マスは無料。':mode==='land'?(cost===null?'土地をすべて購入済み':'次の土地 '+fmt(cost)+' G。隣の＋を選んで購入。'):mode==='floor'?'建材を選んで所有地に設置。交換した床は保管庫へ。':'床を選んで保管。土地はそのまま残ります。')+'</p><div class="mhMaterials151"><b>開拓で集めた素材</b><div>'+Object.entries(ns.materialNames).map(([id,n])=>'<span>'+n+' <strong>'+fmt(a.materials[id])+'</strong></span>').join('')+'</div><small>今後の建材・家具制作に使用予定</small></div><details class="mhHelp150"><summary>建築ガイド</summary><p>ドラッグで移動、＋−またはピンチで拡大縮小。草や石を片付け、整地してから建築。土地は隣接するマスから購入。床は何度でも保管・再設置できます。壁・家具・ペットとの生活は次の段階で追加します。</p></details>'+bt('従来の装飾・ガーデン','legacy','sub');
 c.screen('マイホーム建築',h);restore();bindGesture()
 };
 function bindGesture(){let el=document.getElementById('mhViewport150');if(!el)return;let start=0,z=zoom,pinching=false;
  const dist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  el.addEventListener('touchstart',e=>{if(e.touches.length===2){pinching=true;start=dist(e);z=zoom}},{passive:true});
  el.addEventListener('touchmove',e=>{if(pinching&&e.touches.length===2&&start>0){e.preventDefault();let before=el.scrollWidth;zoom=Math.min(1.6,Math.max(.65,z*dist(e)/start));let grid=el.firstElementChild;grid.style.setProperty('--tile150',Math.round(45*zoom)+'px');let ratio=el.scrollWidth/Math.max(1,before);el.scrollLeft=(el.scrollLeft+el.clientWidth/2)*ratio-el.clientWidth/2;el.scrollTop=(el.scrollTop+el.clientHeight/2)*ratio-el.clientHeight/2}},{passive:false});
  el.addEventListener('touchend',e=>{if(pinching&&e.touches.length===0){pinching=false;capture();ctx.render()}});
  let drag=null;el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)drag={x:e.clientX,y:e.clientY,sx:el.scrollLeft,sy:el.scrollTop,moved:false}});
  el.addEventListener('pointermove',e=>{if(!drag||!(e.buttons&1))return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){drag.moved=true;el.scrollLeft=drag.sx-(e.clientX-drag.x);el.scrollTop=drag.sy-(e.clientY-drag.y)}});
  el.addEventListener('click',e=>{if(drag?.moved){e.stopImmediatePropagation();e.preventDefault()}drag=null},true)
 }
 ns.command=function(action,value,c){ctx=c;capture();feedback='';let a=ns.state(c.s);
  if(action==='legacy'){legacy=true;c.render();return}
  if(action==='new'){legacy=false;view=null;c.render();return}
  if(legacy)return;
  if(action==='mode'&&['clear','level','land','floor','remove'].includes(value))mode=value;
  else if(action==='tile'&&ns.valid(Number(value)))selected=Number(value);
  else if(action==='material'&&ns.floors.some(f=>f.id===value))floor=value;
  else if(action==='zoom')zoom=Math.min(1.6,Math.max(.65,Math.round((zoom+Number(value)*.15)*100)/100));
  else if(action==='apply'){let result=ns.apply(c.s,mode,selected,floor);if(result){feedback=result.msg||(mode==='land'?'土地を購入しました！':mode==='remove'?'床を保管しました':'床を設置しました！');c.update(feedback);return}}
  c.render()
 };
})(window.FarmHome150);
