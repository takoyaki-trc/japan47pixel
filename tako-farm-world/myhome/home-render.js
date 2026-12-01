/* 1.52 – free construction test, walk-to-tile development. */
(function(ns){
 let mode='develop',selected=ns.START,floor='wood',zoom=1,legacy=false,ctx=null,view=null,feedback='',busy=false,serial=0,timer=null,face=1;
 const fmt=n=>Number(n).toLocaleString('ja-JP'),bt=(label,cmd,cls='',disabled=false)=>'<button type="button" class="mhBtn150 '+cls+'" data-a="v10mh150:'+cmd+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
 const coord=i=>({x:(i%ns.SIZE+.5)*100/ns.SIZE,y:(Math.floor(i/ns.SIZE)+.78)*100/ns.SIZE});
 ns.legacy=()=>legacy;
 ns.cancelWork=()=>{serial++;clearTimeout(timer);timer=null;busy=false};
 ns.resetView=()=>{ns.cancelWork();legacy=false;mode='develop';selected=ns.START;view=null;zoom=1;feedback=''};
 function capture(){let el=document.getElementById('mhViewport150');if(el)view={x:el.scrollLeft,y:el.scrollTop,w:el.scrollWidth,h:el.scrollHeight}}
 function restore(){let el=document.getElementById('mhViewport150');if(!el)return;if(view){el.scrollLeft=(view.x+el.clientWidth/2)*el.scrollWidth/Math.max(1,view.w)-el.clientWidth/2;el.scrollTop=(view.y+el.clientHeight/2)*el.scrollHeight/Math.max(1,view.h)-el.clientHeight/2}else{let t=el.querySelector('[data-tile150="'+selected+'"]');if(t){el.scrollLeft=t.offsetLeft-el.clientWidth/2+t.offsetWidth/2;el.scrollTop=t.offsetTop-el.clientHeight/2+t.offsetHeight/2}}}
 function task(a,i){let own=a.land.includes(i),adj=ns.canLand(a,i),stage=a.ground[i]||'wild';if(!own&&!adj)return 'none';if(mode==='develop')return stage!=='leveled'?'prepare':own?'walk':'land';return own?(mode==='floor'?'floor':'remove'):'none'}
 function status(c,a,i){let act=task(a,i),stage=a.ground[i]||'wild';if(act==='prepare')return {ok:true,msg:stage==='wild'?ns.obstacles[ns.obstacle(i)].action+'・整地':'地面を整地する'};if(act==='walk')return {ok:false,msg:'整地済み・所有地'};if(act==='none')return {ok:false,msg:'隣接する土地を選んでください'};return ns.quote(c.s,act,i,floor)}
 ns.render=function(c){ctx=c;if(busy&&document.getElementById('mhActor152'))return;let fresh=c.s.homeBuild150?.version!==3,a=ns.state(c.s);if(fresh)c.save();let q=status(c,a,selected),counts=Object.values(a.ground).filter(x=>x==='leveled').length,price=ns.landPrice(a.land.length+1),pos=coord(a.actor);
 let h='<div class="mhTest152">建築テスト中・所持金は減りません</div><div class="mhHead150"><div class="mhWallet150">'+c.icon('coin')+'<div><small>所持金</small><b>'+fmt(c.s.coins)+' G</b></div></div><div><small>所有土地</small><b>'+a.land.length+' / 144</b></div><div><small>整地済み</small><b>'+counts+' マス</b></div></div>';
 h+='<div class="mhTabs150">'+[['develop','開拓・土地購入'],['floor','床を敷く'],['remove','床を保管']].map(([id,n])=>bt(n,'mode:'+id,mode===id?'on':'')).join('')+'</div>';
 h+='<div class="mhViewHead150"><span>建築エリア</span><div>'+bt('−','zoom:-1','mini',zoom<=.65)+'<b>'+Math.round(zoom*100)+'%</b>'+bt('＋','zoom:1','mini',zoom>=1.6)+'</div></div>';
 h+='<div class="mhViewport150" id="mhViewport150"><div class="mhGrid150" id="mhGrid152" style="--tile150:'+Math.round(52*zoom)+'px">';
 for(let i=0;i<ns.SIZE*ns.SIZE;i++){let owned=a.land.includes(i),adj=ns.canLand(a,i),f=a.floor[i],stage=a.ground[i]||'wild',ready=!owned&&adj&&stage==='leveled',cls=(owned?' owned':adj?' available':' locked')+(f?' floor-'+f:'')+(ready?' ready152':'')+(selected===i?' selected':'');let label=owned?(f?'床あり':stage==='wild'?ns.obstacles[ns.obstacle(i)].name:stage==='cleared'?'片付け済み':'整地済み'):ready?'購入可能 '+fmt(price)+' G':adj?'整備可能':'未解放';h+='<button type="button" class="mhTile150'+cls+'" data-tile150="'+i+'" data-a="v10mh150:tile:'+i+'" aria-label="土地 '+(i+1)+' '+label+'" '+(!owned&&!adj?'disabled':'')+' style="--terrain151:url(&quot;'+ns.terrain(i,stage)+'&quot;)">'+(ready?'<span class="mhPrice152">'+fmt(price)+'<small> G</small></span>':'')+'</button>'}
 h+='<div id="mhActor152" class="mhActor152" style="left:'+pos.x+'%;top:'+pos.y+'%;--face152:'+face+'"><span class="mhShadow152"></span><img src="'+c.playerSrc()+'" alt="プレイヤー"><span class="mhDust152"></span></div></div></div><div class="mhLegend150"><span>明るい土地＝所有地</span><span>価格表示＝購入可能</span></div>';
 if(mode==='floor')h+='<div class="mhCatalog150">'+ns.floors.map(f=>'<button type="button" class="mhMaterial150 '+(floor===f.id?'on':'')+'" data-a="v10mh150:material:'+f.id+'"><i class="floor-'+f.style+'"></i><b>'+f.name+'</b><small>'+fmt(f.price)+' G</small><small>保管 '+a.stock[f.id]+'枚</small></button>').join('')+'</div>';
 h+='<div class="mhAction150"><div><small>選択マス '+(selected+1)+'</small><b>'+q.msg+'</b></div>'+bt(task(a,selected)==='land'&&q.ok?'無料で購入':q.ok?task(a,selected)==='prepare'?'整備する':q.msg:'選択済み','apply','primary',!q.ok)+'</div>';
 h+='<div class="mhFeedback151" id="mhStatus152" role="status">'+(feedback||'マスをタップするとキャラクターが移動します。')+'</div>';
 h+='<p class="mhHint150">'+(mode==='develop'?'荒地をタップして整備。価格が出た土地をもう一度タップすると購入できます（テスト中は無料）。':mode==='floor'?'床材を選び、整地済みの所有地をタップして設置。':'床のある土地をタップして保管。')+'</p><div class="mhMaterials151"><b>開拓で集めた素材</b><div>'+Object.entries(ns.materialNames).map(([id,n])=>'<span>'+n+' <strong>'+fmt(a.materials[id])+'</strong></span>').join('')+'</div><small>今後の建材・家具制作に使用予定</small></div><details class="mhHelp150"><summary>建築ガイド</summary><p>ドラッグで移動、＋−またはピンチで拡大縮小。隣接する荒地を整備して購入します。建築テスト中はすべて無料です。</p></details>'+bt('従来の装飾・ガーデン','legacy','sub');
 c.screen('マイホーム建築',h);restore();bindGesture()
 };
 function say(t){let el=document.getElementById('mhStatus152');if(el)el.textContent=t}
 function travel(c,i){
  if(busy||!c.active()||!ns.valid(i))return;let a=ns.state(c.s),act=task(a,i);if(act==='none'){feedback='隣接する土地を選んでください';c.render();return}
  let actor=document.getElementById('mhActor152');if(!actor)return;let tile=document.querySelector('[data-tile150="'+i+'"]');if(!tile)return;
  let from=coord(a.actor),to=coord(i),dx=i%ns.SIZE-a.actor%ns.SIZE,dy=Math.floor(i/ns.SIZE)-Math.floor(a.actor/ns.SIZE),ms=Math.min(1400,180+Math.hypot(dx,dy)*170),token=++serial;
  if(dx)face=dx<0?-1:1;selected=i;busy=true;
  document.querySelectorAll('.mhTile150.selected').forEach(el=>el.classList.remove('selected'));tile.classList.add('selected');
  const alive=()=>token===serial&&c.active()&&document.getElementById('mhActor152')===actor;
  const later=(fn,delay)=>{timer=setTimeout(()=>{if(!alive()){if(token===serial)ns.cancelWork();return}fn()},delay)};
  const finish=msg=>{if(!alive())return;busy=false;timer=null;actor.classList.remove('walking152','working152');feedback=msg;capture();c.update(msg)};
  const work=(action,done)=>{actor.classList.add('working152');let q=ns.quote(c.s,action,i,floor);if(!q.ok){finish(q.msg);return}say(q.msg+'…');later(()=>{let result=ns.apply(c.s,action,i,floor);if(!result){finish('作業できませんでした');return}c.save();done(result)},action==='clear'?650:600)};
  say('移動中…');actor.style.setProperty('--face152',face);actor.style.transitionDuration=ms+'ms';actor.classList.add('walking152');actor.style.left=to.x+'%';actor.style.top=to.y+'%';
  later(()=>{actor.classList.remove('walking152');a.actor=i;
    if(act==='prepare'){
      if((a.ground[i]||'wild')==='wild')work('clear',r=>{tile.style.setProperty('--terrain151','url("'+ns.terrain(i,'cleared')+'")');work('level',()=>finish(a.land.includes(i)?'整地完了！ 床を敷けます。':'整備完了！ 土地価格が表示されました。'))});
      else work('level',()=>finish(a.land.includes(i)?'整地完了！ 床を敷けます。':'整備完了！ 土地価格が表示されました。'));
    }else if(act==='walk')finish('整地済みの所有地です。');
    else if(act==='land'){let r=ns.apply(c.s,'land',i,floor);finish(r?'土地を無料で購入しました！':'土地を購入できませんでした')}
    else work(act,()=>finish(act==='floor'?'床を設置しました！':'床を保管しました。'))
  },ms)
 }
 function bindGesture(){let el=document.getElementById('mhViewport150');if(!el)return;let start=0,z=zoom,pinching=false;
  const dist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  el.addEventListener('touchstart',e=>{if(e.touches.length===2){pinching=true;start=dist(e);z=zoom}},{passive:true});
  el.addEventListener('touchmove',e=>{if(pinching&&e.touches.length===2&&start>0){e.preventDefault();let before=el.scrollWidth;zoom=Math.min(1.6,Math.max(.65,z*dist(e)/start));let grid=el.firstElementChild;grid.style.setProperty('--tile150',Math.round(52*zoom)+'px');let ratio=el.scrollWidth/Math.max(1,before);el.scrollLeft=(el.scrollLeft+el.clientWidth/2)*ratio-el.clientWidth/2;el.scrollTop=(el.scrollTop+el.clientHeight/2)*ratio-el.clientHeight/2}},{passive:false});
  el.addEventListener('touchend',e=>{if(pinching&&e.touches.length===0){pinching=false;capture();if(!busy)ctx.render()}});
  let drag=null;el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)drag={x:e.clientX,y:e.clientY,sx:el.scrollLeft,sy:el.scrollTop,moved:false}});
  el.addEventListener('pointermove',e=>{if(!drag||!(e.buttons&1))return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){drag.moved=true;el.scrollLeft=drag.sx-(e.clientX-drag.x);el.scrollTop=drag.sy-(e.clientY-drag.y)}});
  el.addEventListener('click',e=>{if(drag?.moved){e.stopImmediatePropagation();e.preventDefault()}drag=null},true)
 }

 ns.command=function(action,value,c){ctx=c;if(busy)return;capture();feedback='';
  if(action==='legacy'){legacy=true;c.render();return}
  if(action==='new'){legacy=false;view=null;c.render();return}
  if(legacy)return;
  if(action==='mode'&&['develop','floor','remove'].includes(value))mode=value;
  else if(action==='tile'&&ns.valid(Number(value))){travel(c,Number(value));return}
  else if(action==='material'&&ns.floors.some(f=>f.id===value))floor=value;
  else if(action==='zoom')zoom=Math.min(1.6,Math.max(.65,Math.round((zoom+Number(value)*.15)*100)/100));
  else if(action==='apply'){travel(c,selected);return}
  c.render()
 };
})(window.FarmHome150);
