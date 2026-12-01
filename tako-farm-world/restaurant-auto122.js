
/* FARMELUNE 1.09: five-minute service day and autonomous order taking */
const restBands109=[
 {key:'morning',from:10,to:11,name:'開店直後',icon:'☀',interval:7,guests:[2,3,15,20,21,24,26],food:['bread','fruit','egg','drink']},
 {key:'lunch',from:11,to:14,name:'ランチタイム',icon:'☀',interval:4,guests:[0,4,8,9,11,17,22,27,34],food:['meat','fish','curry','ramen','veg']},
 {key:'tea',from:14,to:17,name:'ティータイム',icon:'☀',interval:7,guests:[1,5,6,7,10,14,16,19,21,23,25,26],food:['sweet','fruit','drink','bread']},
 {key:'evening',from:17,to:18,name:'夕方',icon:'◒',interval:6,guests:[12,13,18,23,29,30,31,32,33,35,36,37,38,39],food:['takoyaki','bread','egg','ramen']},
 {key:'dinner',from:18,to:21,name:'ディナータイム',icon:'☾',interval:4,guests:[4,9,10,11,15,22,24,27,28,29,40,43,44,45,46,49],food:['meat','fish','sushi','curry','fantasy']},
 {key:'last',from:21,to:22,name:'ラストオーダー',icon:'☾',interval:8,guests:[13,16,20,22,28,40,41,42,43,47,48,50,51,52,53,54],food:['fantasy','meat','fish','sweet','sushi']}
];
function restElapsed109(r){return Math.max(0,Math.min(300,r.clock-(r.session67?.startClock109??r.clock)))}
function restTime109(r){return 10+restElapsed109(r)*12/300}
function restBand109(r){let h=restTime109(r);return restBands109.find(b=>h>=b.from&&h<b.to)||restBands109.at(-1)}
function restWeighted109(list,rng,weight){let weights=list.map(v=>Math.max(0,weight(v)||0)),total=weights.reduce((n,v)=>n+v,0),n=rng()*total;for(let i=0;i<list.length;i++){n-=weights[i];if(n<0)return list[i]}return list.at(-1)}
function restGuestWeight109(id,r){return restBand109(r).guests.includes(id)?5:1}
function restDishWeight109(a,def,r){return (restPrefMatch155(a,def)?4:1)*(restBand109(r).food.includes(restCategoryOf107(a))?3:1)}
function restVIPChance109(r){let band=restBand109(r).key,m=band==='last'?2.2:band==='dinner'?1.4:.65;return Math.min(.4,(.035+r.rep*.001+restLevel67(r)*.001)*m)}
const restStateBefore109=restState60;
restState60=function(){let r=restStateBefore109();if(r.session67){if(!Number.isFinite(r.session67.startClock109))r.session67.startClock109=r.clock;if(!Array.isArray(r.session67.staff109))r.session67.staff109=r.staff.map(a=>({id:a.id,xp:a.xp||0,lv:restStaffLevel104(a)}));r.session67.lost109??={sold:0,wait:0};r.session67.lostBy109??={};r.session67.periods109??={}}return r};
function restClockClose109(r){if(!r.open||r.closing67||restElapsed109(r)<300)return false;r.closeReason109='time';restStartClose67(r);return true}
function restLost109(r,g,reason,rng=Math.random){
 if(g.sadLine109)return false;
 let a=restBy60(g.order),name=a?(r.names67?.[a[0]]||a[1]):'あの料理';
 if(r.session67){let t=r.session67;t.lost109??={sold:0,wait:0};t.lost109[reason]=(t.lost109[reason]||0)+1;if(reason==='sold'){t.lostBy109??={};t.lostBy109[g.order]=(t.lostBy109[g.order]||0)+1}}
 g.sadReason109=reason;g.sadLine109=reason==='wait'?'注文を聞きに来てくれない…':name+'が食べたかった…';g.orderTask109=null;delete g.orderArt112;g.satisfaction=Math.min(g.satisfaction,40);
 r.upset++;r.dayUpset++;r.aff[g.id]=restClamp60((r.aff[g.id]||0)-3);r.rep=restClamp60(r.rep-1);restChange60(g,'sad109',r,4);restPriceSpeech84(g,r,g.sadLine109);return true
}
function restServerBusy109(r){return r.guests.filter(g=>g.state==='serving').length}
// 1.11 — digital order relay and continuous floor patrol.
const restOrderHome111=[50,62];
function restOrderTarget111(g){let seat=restSeat60(g.seat),n=g.seat%6;return [n<3?39:61,seat[1]+2]}
function restOrderRoute111(from,to){
 let route=[from.slice()],add=p=>{let q=route.at(-1);if(Math.hypot(q[0]-p[0],q[1]-p[1])>.05)route.push(p.slice())};
 let side=p=>p[0]<45?39:p[0]>55?61:50;
 let x=side(from),y=side(to);
 if(x!==y){add([x,from[1]]);add([x,62]);add([y,62]);add([y,to[1]])}
 else{add([x,from[1]]);add([x,to[1]])}
 add(to);return route
}
function restOrderDistance111(route){return route.slice(1).reduce((n,p,i)=>n+Math.hypot(p[0]-route[i][0],p[1]-route[i][1]),0)}
function restOrderRoutePos111(route,p){
 if(!route?.length)return restOrderHome111.slice();let left=restOrderDistance111(route)*Math.max(0,Math.min(1,p));
 for(let i=1;i<route.length;i++){let q=route[i-1],v=route[i],len=Math.hypot(v[0]-q[0],v[1]-q[1]);if(left<=len&&len>0)return [q[0]+(v[0]-q[0])*left/len,q[1]+(v[1]-q[1])*left/len];left-=len}return route.at(-1).slice()
}
function restOrderTravel109(a,r,route){return restPremiumDuration106(a,r,Math.max(1,Math.ceil(restOrderDistance111(route)/(5+restSkill60(a,'speed')*.07))))}
function restOrderWalk111(r,a){
 let w=r.orderWalk111;if(!w||w.staff!==a.id||!Array.isArray(w.lanes)){
  w=r.orderWalk111={staff:a.id,lanes:[]};for(let g of r.guests)if(g.orderTask109)g.orderTask109=null
 }
 let n=Math.max(1,restParallel106(a,r)); // preserve an in-flight secondary job when a timed ability ends
 for(let g of r.guests)if(g.state==='call'&&g.orderTask109?.staff===a.id)n=Math.max(n,(g.orderTask109.lane111||0)+1);
 while(w.lanes.length<n)w.lanes.push({pos:restOrderHome111.slice(),return111:null});
 return w
}
function restOrderMotion111(j,r){return restOrderRoutePos111(j.route111,(r.clock-j.start)/Math.max(1,j.until-j.start))}
function restOrderPos109(g,r){let j=g.orderTask109;if(!j)return restOrderHome111.slice();return j.phase==='ask'?restOrderTarget111(g):restOrderMotion111(j,r)}
function restAutoOrders109(r,rng=Math.random){
 let a=restEmployee60(r,'order');if(!a)return false;let changed=false,w=restOrderWalk111(r,a),cap=restParallel106(a,r);
 for(let lane of w.lanes){if(lane.return111){lane.pos=restOrderMotion111(lane.return111,r);if(r.clock>=lane.return111.until){lane.pos=restOrderHome111.slice();lane.return111=null}changed=true}}
 for(let g of r.guests.filter(g=>g.state==='call'&&g.orderTask109)){
  let job=g.orderTask109;if(job.staff!==a.id||!job.route111){g.orderTask109=null;changed=true;continue}
  let lane=w.lanes[job.lane111];if(!lane){g.orderTask109=null;changed=true;continue}
  lane.pos=restOrderPos109(g,r);if(r.clock<job.until){changed=true;continue}
  if(job.phase==='out'){job.phase='ask';job.start=r.clock;job.until=r.clock+2;lane.pos=restOrderTarget111(g);delete g.speech69;delete g.shareReply69;g.orderArt112={id:g.order,until:r.clock+7};changed=true;continue}
  // Send the order to the kitchen immediately at the table. No return trip.
  lane.pos=restOrderTarget111(g);g.orderTask109=null;changed=true;let dish=restBy60(g.order);
  if(restIsVIP153(g.id)&&g.special){g.vipStaff112=a.id;g.vipUntil112=r.clock+60;restChange60(g,'vipwait112',r,60);delete g.speech69;delete g.shareReply69;g.orderArt112={id:g.order,until:r.clock+7};continue}
  if(!dish||!restStock69(dish,r)){if(!g.alternative109&&rng()<Math.min(.55,.08+restSkill60(a,'service')*.004)){let alt=restMenu60(r).filter(q=>q[0]!==g.order);if(alt.length){g.order=restWeighted109(alt,rng,q=>restDishWeight109(q,restGuestDef60(g.id),r))[0];g.alternative109=true;g.special=false;delete g.priceRoll84;g.orderArt112={id:g.order,until:r.clock+6};delete g.speech69;delete g.shareReply69;dish=restBy60(g.order)}}if(!dish||!restStock69(dish,r)){restLost109(r,g,'sold',rng);continue}}
  if(g.special&&!restEstimateOrder69(dish,r,g,false)){g.special=false;delete g.priceRoll84}
  if(restOrder60(r,g)){g.orderArt112={id:g.order,until:r.clock+5};restGain104(r,a,2);g.satisfaction=restClamp60(g.satisfaction+Math.floor(restSkill60(a,'service')/20))}else if(!g.priceRejected84&&g.state==='call'){restLost109(r,g,'sold',rng)}
 }
 let occupied=new Set(r.guests.filter(g=>g.state==='call'&&g.orderTask109?.staff===a.id).map(g=>g.orderTask109.lane111));
 let waiting=r.guests.filter(g=>g.state==='call'&&!g.orderTask109).sort((x,y)=>x.at-y.at||x.uid-y.uid);
 for(let i=0;i<w.lanes.length;i++){
  if(occupied.has(i))continue;let lane=w.lanes[i],g=i<cap?waiting.shift():null;
  if(g){lane.return111=null;let route=restOrderRoute111(lane.pos,restOrderTarget111(g));g.orderTask109={staff:a.id,lane111:i,phase:'out',route111:route,start:r.clock,until:r.clock+restOrderTravel109(a,r,route)};changed=true}
  else if(!lane.return111&&Math.hypot(lane.pos[0]-restOrderHome111[0],lane.pos[1]-restOrderHome111[1])>.05){let route=restOrderRoute111(lane.pos,restOrderHome111);lane.return111={route111:route,start:r.clock,until:r.clock+restOrderTravel109(a,r,route)};changed=true}
 }
 return changed
}
function restServerActors109(r,a){
 let deliveries=r.guests.filter(g=>g.state==='serving'&&g.server62===a.id),h=restIsPremium106(a.id)?restPremiumActor106(a,r,deliveries):restServingHTML62(r,a,deliveries[0]);
 for(let g of deliveries){if([21,23,25].includes(a.id))continue;let pos=a.id===20?(g.at===r.clock?[50,28]:restSeat60(g.seat)):restServePosition62(g,r),dish=restBy60(g.order);if(dish)h+='<div class="restTableDish62 restCarry109" data-rest-key="carry'+g.uid+'" style="left:'+(pos[0]+2)+'%;top:'+(pos[1]-3)+'%">'+restDishArt68(dish)+'</div>'}return h
}
function restOrderActors110(r,a){
 let orders=r.guests.filter(g=>g.state==='call'&&g.orderTask109?.staff===a.id),w=r.orderWalk111,home=w?.staff===a.id?w.lanes[0]?.pos||restOrderHome111:restOrderHome111;
 if(restIsPremium106(a.id)){
  let work=orders.map(g=>({...g,at:g.orderTask109.start,until:g.orderTask109.until}));
  return restPremiumActor106(a,r,work).replace(/data-rest-key="timefield106"/g,'data-rest-key="timefieldOrder110"');
 }
 let g=orders[0],p=g?restOrderPos109(g,r):home;return '<div class="restActor60 restServer62 restOrderActor109" data-rest-key="order110" style="left:'+p[0]+'%;top:'+p[1]+'%">'+restSprite60(a.id,'staff','cash')+(g?.orderTask109?.phase==='ask'?'<span class="restOrderLabel109">注文受付</span>':'')+'</div>'
}
function restTablePosition110(seat){
 let n=((seat%6)+6)%6,second=seat>=6,table=[[26.4,37.1],[26.4,48.9],[26.4,60.7],[73.7,43.5],[73.7,54.8],[73.7,65.8]][n];
 return [table[0]+(n<3?(second?2:-2):(second?-2:2)),table[1]]
}
function restArrivalDelay110(r,rng=Math.random,cheap=false){
 let rep=Math.max(0,Math.min(100,Number(r.rep)||0)),factor=2.65-2.1*rep/100,base=restBand109(r).interval*(cheap?.82:1),rush=r.event67?.rushUntil>r.clock?.65:1;
 return Math.max(2,Math.round((base+Math.floor(rng()*3))*factor*rush))
}
function restHintCard110(id,no,r){let known=r?restKnown60(restBy60(id),r):false;return '<div class="restHintCard110"><b>ヒント No.'+String(no).padStart(3,'0')+'</b>'+(known?'<small>発見済み</small>':'')+'<p>'+restHintText60(id)+'</p></div>'}
function restMemo110(r){return '<section class="restMemo110"><header><small>RECIPE NOTEBOOK</small><h2>レシピのヒントメモ</h2><p>集めたヒント '+r.hints.length+'件</p></header>'+(r.hints.length?r.hints.map((id,i)=>restHintCard110(id,i+1,r)).join(''):'<p>まだヒントはありません。お客様との交流で新しいヒントが見つかります。</p>')+'</section>'+b10('料理・研究へ','restTab60:recipe')}

function restClockHtml109(r){let elapsed=restElapsed109(r),m=r.open||r.session67?Math.floor(elapsed*720/300):0,hr=10+Math.floor(m/60),min=m%60,label=r.closing67?'閉店準備':r.open?restBand109(r).name:'営業時間 10〜22時',hour=hr+min/60;
 return '<div class="restClockFace109"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#f9e7b8" stroke="#bd9652" stroke-width="3"/><path d="M20 5V9M35 20H31M20 35V31M5 20H9" stroke="#78522d" stroke-width="2"/><path d="M20 20V11" stroke="#563823" stroke-width="3" stroke-linecap="round" transform="rotate('+(hour*30)+' 20 20)"/><path d="M20 20V7" stroke="#563823" stroke-width="1.5" stroke-linecap="round" transform="rotate('+(min*6)+' 20 20)"/><circle cx="20" cy="20" r="2" fill="#563823"/></svg><div><b>'+String(hr).padStart(2,'0')+':'+String(min).padStart(2,'0')+'</b><small>'+restBand109(r).icon+' '+label+'</small></div></div><div class="restDayBar109"><i style="width:'+(elapsed/3)+'%"></i></div>'
}
function restDayClass109(r){return r.open?(restTime109(r)>=18?'night109':restTime109(r)>=17?'dusk109':'day109'):'day109'}
const stageBefore109=restStage60;
restStage60=function(r){let h=stageBefore109(r).replace('class="restStage60 ','class="restStage60 '+restDayClass109(r)+' ');return h.slice(0,-6)+'<div id="restClock109" class="restClock109">'+restClockHtml109(r)+'</div></div>'};
function restRefresh109(r){let el=$('restClock109');if(el){let h=restClockHtml109(r);if(el.innerHTML!==h)el.innerHTML=h}let stage=$('sheet')?.querySelector('.restStage60');if(stage){stage.classList.remove('day109','dusk109','night109');stage.classList.add(restDayClass109(r))}}
const reportBefore109=restSessionReport67;
restSessionReport67=function(t){if(!t)return reportBefore109(t);let h=reportBefore109(t),cards=t.hintCards110||[];if(cards.length)h+='<section class="restMemo110 restReportHints110"><h3>本日獲得したレシピのヒント</h3>'+cards.map(v=>restHintCard110(v.id,v.no,null)).join('')+'</section>';let lost=t.lost109||{},rows=Object.entries(t.lostBy109||{}).sort((a,b)=>b[1]-a[1]).slice(0,5),staff=t.staffGain109||[];return h+'<div class="restReportExtra109"><h3>営業分析</h3><div class="restReportRow60"><span>売り切れで失注</span><b>'+(lost.sold||0)+'件</b></div><div class="restReportRow60"><span>注文待ちで失注</span><b>'+(lost.wait||0)+'件</b></div>'+rows.map(([id,n])=>'<small>'+restEsc67(restBy60(id)?.[1]||id)+'　'+n+'件</small>').join('')+'<h3>時間帯別 来店客</h3>'+restBands109.map(b=>'<div class="restReportRow60"><span>'+b.name+'</span><b>'+(t.periods109?.[b.key]||0)+'人</b></div>').join('')+'<h3>スタッフの成長</h3>'+staff.map(a=>'<div class="restReportRow60"><span>'+restEsc67(restStaffNames60[a.id])+' Lv.'+a.from+' → '+a.to+'</span><b>+'+a.xp+' XP</b></div>').join('')+'</div>'};
const cmdBefore109=restCommand60;
restCommand60=function(cmd,x,y){if(panel==='restaurant52'){let r=restState60();if(r.open&&['v10restAccept60','v10restNormal60','v10restDecline60'].includes(cmd))return true;if(cmd==='v10restVIP60'&&r.closing67)return true;if(r.open&&['v10restFire60','v10restStaffToggle60','v10restHire60'].includes(cmd)){note('スタッフの変更は閉店後にできます');return true}}return cmdBefore109(cmd,x,y)};

/* VIP decision dialog: runs independently of the current game panel. */
function restVipInfo112(r,g,items=restItems60()){
 let recipe=restBy60(g.order),inv=restInventory107(items),needs=recipe?restIngredientNeeds112(recipe,inv,items):[],estimate=recipe?restEstimateOrder69(recipe,r,g,false,items):null;
 return {recipe,needs,estimate,ok:!!estimate&&!r.prep61&&restKnown60(recipe,r),qualityShort:!estimate&&needs.length>0&&needs.every(v=>v.have>=v.need)}
}
function restVipDecline112(r,g,timeout=false){
 if(!g||g.state!=='vipwait112')return false;
 if(r.session67)r.session67.vipDeclined112=(r.session67.vipDeclined112||0)+1;
 g.sadReason109=timeout?'wait':'special';g.sadLine109=timeout?'返事がなかったので帰ります…':'残念… また今度お願いします。';delete g.orderArt112;
 if(timeout){r.rep=restClamp60(r.rep-1);r.upset++;r.dayUpset++;if(r.session67){r.session67.lost109??={sold:0,wait:0};r.session67.lost109.wait++}}
 restChange60(g,'sad109',r,4);restPriceSpeech84(g,r,g.sadLine109);return true
}
function restVipAccept112(r,g){
 if(!r.open||!g||g.state!=='vipwait112'||!restVipInfo112(r,g).ok)return false;
 let until=g.vipUntil112;restChange60(g,'call',r);
 if(!restOrder60(r,g)){if(g.state==='call'){restChange60(g,'vipwait112',r,Math.max(1,until-r.clock));return false}return true}
 let staff=r.staff.find(v=>v.id===g.vipStaff112&&v.role==='order');if(staff)restGain104(r,staff,2);
 if(r.session67)r.session67.vipAccepted112=(r.session67.vipAccepted112||0)+1;
 g.orderArt112={id:g.order,until:r.clock+5};delete g.speech69;delete g.shareReply69;return true
}
function restVipHtml112(r,g){
 let v=restVipInfo112(r,g),a=v.recipe,def=restGuestDef60(g.id),n=r.guests.filter(q=>q.state==='vipwait112').length;
 if(!a)return '<p>料理データがありません。</p>';
 let rows=v.needs.map(x=>'<div class="vipNeed112 '+(x.have<x.need?'short112':'')+'"><b>'+restEsc67(x.name)+'</b><span>必要 '+x.need+' / 所持 '+fmt(x.have)+'</span><small>R・LR素材 '+fmt(x.high)+'個'+(x.have<x.need?' ｜ 不足 '+(x.need-x.have)+'個':'')+'</small></div>').join('');
 let price=v.estimate?fmt(restQuote61(a,g,false,r,v.estimate.quality,v.estimate.cost))+' G':'—';
 return '<div class="vipCard112"><small>✦ VIP SPECIAL ORDER ✦</small><h2>特別注文</h2><div class="vipGuest112">'+restSprite60(g.id)+'<b>'+restEsc67(def.name)+'</b></div><div class="vipDish112">'+restDishArt68(a)+'<div><b>'+restName67(a,r)+'</b><strong>'+price+'</strong><small>調理時間 '+restDuration61(a)+'秒（厨房の順番待ち別）</small></div></div><p>上質な食材で、この料理を作っていただけますか？</p><div class="vipIngredients112">'+rows+'</div><p class="'+(v.ok?'vipOK112':'vipNG112')+'">'+(v.ok?'✓ 材料がそろっています':r.prep61?'厨房が仕込み中です。':v.qualityShort?'品質不足：平均R相当以上の食材が必要です。':'必要な食材が不足しています。')+'</p><div class="vipButtons112">'+(v.ok?'<button data-vip112="accept">お作りします</button>':'')+'<button data-vip112="decline">お断りする</button></div><small>確認待ち '+n+'件 ｜ 返答まで '+Math.max(0,g.vipUntil112-r.clock)+'秒</small></div>'
}
function restVipRefresh112(r){
 let g=r.open&&r.guests.find(q=>q.state==='vipwait112'),el=$('restVip112');if(!g||!restVisible122()||r.pendingReport110){if(el)el.hidden=true;return}
 if(!el){el=document.createElement('div');el.id='restVip112';el.addEventListener('click',ev=>{let btn=ev.target.closest('[data-vip112]');if(!btn)return;let r=restState60(),g=r.guests.find(q=>q.uid===Number(el.dataset.uid112)&&q.state==='vipwait112');if(!g)return;let ok=btn.dataset.vip112==='accept'?restVipAccept112(r,g):restVipDecline112(r,g);if(ok){save();stats();if(panel==='restaurant52')render()}restVipRefresh112(r)});$('app').appendChild(el)}
 let h=restVipHtml112(r,g);el.dataset.uid112=g.uid;el.hidden=false;if(el.innerHTML!==h)el.innerHTML=h
}
const restTickBefore112=restTick60;restTick60=function(){restTickBefore112();restVipRefresh112(restState60())};
const restReportBefore112=restSessionReport67;restSessionReport67=function(t){return restReportBefore112(t)+(t?'<div class="restReportRow60"><span>VIP特別注文 受付</span><b>'+(t.vipAccepted112||0)+'件</b></div><div class="restReportRow60"><span>VIP特別注文 お断り</span><b>'+(t.vipDeclined112||0)+'件</b></div>':'')};
