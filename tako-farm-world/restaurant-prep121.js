
/* FARMELUNE 1.07: inventory-aware batch prep and recipe browser */
let restScope116='all',restFilter107='possible',restCategory107='all',restSearch107='',restPage107=1,restDetail107='',restQty107=10,restQuality107='low',restTarget107=20,restExtras107=false,restBatchOpen112=false;
const restCats107={all:'すべて',meat:'肉料理',fish:'魚介',veg:'野菜',takoyaki:'たこ焼き',ramen:'ラーメン',curry:'カレー',sushi:'寿司',sweet:'スイーツ',drink:'ドリンク',fantasy:'幻想料理',bread:'パン',egg:'卵料理',fruit:'果実'};
const restBatchLimit107=50;
function restCategoryOf107(a){let c=creativeBy70.get(a[0]);if(c)return c.group;let n=a[1];if(/ジュース|フルーツ水|バナナミルク|いちごミルク/.test(n))return 'drink';if(/たこ焼き/.test(n))return 'takoyaki';if(/ラーメン/.test(n))return 'ramen';if(/カレー/.test(n))return 'curry';if(/寿司/.test(n))return 'sushi';return a[2]}
function restInventory107(items){return items.flatMap(item=>item.parts.map((p,i)=>({id:item.id,item,p,i,left:Math.floor(p.count()),quality:restQuality60(item,p,i),cost:Math.round(p.price||0)})))}
function restOptions107(a,id,inv,high){let exact=creativeBy70.has(a[0]);return inv.filter(v=>(exact?v.id===id:restBaseID60(v.id)===id)&&v.left>0).sort((x,y)=>high?y.quality-x.quality||y.cost-x.cost:x.quality-y.quality||x.cost-y.cost)}
function restPlanOne107(a,inv,high=false){
 let used=[],q=0,cost=0;
 for(let id of a[4]){let v=restOptions107(a,id,inv,high)[0];if(!v){for(let w of used)w.left++;return null}v.left--;used.push(v);q+=v.quality;cost+=v.cost}
 let quality=q/used.length;
 if(high&&quality<1){for(let w of used)w.left++;return null}
 return {id:a[0],material:{quality,cost},used}
}
function restCount107(a,inv,high=false,limit=restBatchLimit107){let copy=inv.map(v=>({...v})),n=0;while(n<limit&&restPlanOne107(a,copy,high))n++;return n}
function restMax107(a,inv){let exact=creativeBy70.has(a[0]),req=new Map();for(let id of a[4])req.set(id,(req.get(id)||0)+1);return Math.max(0,Math.min(...[...req].map(([id,n])=>Math.floor(inv.filter(v=>exact?v.id===id:restBaseID60(v.id)===id).reduce((sum,v)=>sum+v.left,0)/n))))}
function restBatchSeconds107(a,n,r){if(!n)return 0;let base=[3,5,7,10,15][a[5]-1]||7,stars=restStars60(a[0],r),scale=1-Math.max(0,stars-1)*.1;return Math.max(1,Math.ceil((base+Math.max(0,n-1)*Math.max(.5,base*.15))*scale))}
function restBusy107(r){return !!(r.open||r.closing67||r.prep61||r.guests.some(g=>g.state==='cook'))}
function restBatchPlan107(r,requests,items=restItems60()){
 let inv=restInventory107(items),jobs=[],seconds=0,totals=new Map();
 for(let req of requests){let a=restBy60(req.id);if(!a||!restKnown60(a,r))continue;let qty=Math.min(restBatchLimit107,Math.max(0,Math.floor(req.qty)||0)),rows=[];
 for(let i=0;i<qty;i++){let p=restPlanOne107(a,inv,req.high);if(!p)break;rows.push({id:p.id,material:p.material});for(let v of p.used)totals.set(v,(totals.get(v)||0)+1)}
 if(rows.length){let duration=restBatchSeconds107(a,rows.length,r);jobs.push({id:a[0],rows,seconds:duration});seconds+=duration}}
 return {jobs,seconds,count:jobs.reduce((n,j)=>n+j.rows.length,0),cost:jobs.reduce((n,j)=>n+j.rows.reduce((v,p)=>v+p.material.cost,0),0),totals}
}
function restStartBatch107(r,requests,exact=false){
 if(restBusy107(r))return false;
 let p=restBatchPlan107(r,requests);if(!p.count||exact&&p.count!==requests.reduce((n,q)=>n+q.qty,0))return false;
 if([...p.totals].some(([v,n])=>v.p.count()<n))return false;
 for(let [v,n] of p.totals)v.p.take(n);
 let t=now();r.cost+=p.cost;r.dayCost+=p.cost;r.prep61={id:p.jobs[0].id,batch107:true,jobs:p.jobs,start:t,end:t+p.seconds*1000,count:p.count,cost:p.cost};restDetail107='';update(p.count+'皿の仕込みを開始しました');return true
}
const restOldComplete107=restCompletePrep61;
restCompletePrep61=function(r,t=now()){
 let p=r.prep61;if(!p?.batch107)return restOldComplete107(r,t);if(t<p.end)return false;
 r.prep61=null;let count=0,results=[];
 for(let j of p.jobs){let a=restBy60(j.id);if(!a)continue;for(let row of j.rows){r.dishes.push(restFinishDish60(a,row.material,r));count++}results.push({id:j.id,count:j.rows.length})}
 r.lastBatch107={at:t,count,results};return true
};
const restOldPrep107=restPrepHtml61;
restPrepHtml61=function(r){
 let p=r.prep61;
 if(p?.batch107)return '<div class="restPrep61 restBatchProgress107"><b>まとめ調理中：'+p.count+'皿 / '+p.jobs.length+'種類</b><span id="restPrepTime61">あと '+Math.max(0,Math.ceil((p.end-now())/1000))+'秒</span><div class="restProgress61"><i id="restPrepBar61" style="width:'+restClamp60((now()-p.start)/(p.end-p.start)*100)+'%"></i></div><small>農園や釣りに移動しても調理は進みます。</small></div>';
 if(p)return restOldPrep107(r);
 return '<div class="restPrep61"><b>厨房：'+(r.guests.some(g=>g.state==='cook')?'注文調理中':'調理できます')+'</b><small>最大50皿ずつまとめ調理できます。</small>'+(r.lastBatch107?'<small class="restDone107">前回の仕込み：'+r.lastBatch107.count+'皿完成</small>':'')+'</div>'
};
const restOldMake107=restMake60;
restMake60=function(id,picks,method,research=false){return research?restOldMake107(id,picks,method,true):restStartBatch107(restState60(),[{id,qty:1,high:method==='high'}],true)};
function restEntries107(r){let arr=[...REST_RECIPES67],known=new Set(arr.map(a=>a[0]));for(let def of creativeBy70.values()){if(!known.has(def.id))arr.push(restBy60(def.id)||creativeTuple70(def))}return arr}
function restStatus107(a,r,inv){let def=creativeBy70.get(a[0]);if(def&&!restCreativeAllowed121(r))return 'level';if(!restKnown60(a,r)){if(def)return def.premium?'premium':'unknown';if(!restUnlocked67(a,r))return 'level';return 'unknown'}return restMax107(a,inv)>0?'possible':'missing'}
function restDisplayName107(a,r,status){let d=creativeBy70.get(a[0]);return status==='unknown'||status==='premium'||status==='level'&&(creativeBy70.has(a[0])||a[6]!=='public')?'未発見の'+(d?creativeGroups70[d.group]||'料理':'料理'):r.names67?.[a[0]]||a[1]}
function restRows107(r,items=restItems60(),filter=restFilter107){
 let inv=restInventory107(items),menu=new Set(restRegistered67(r).map(a=>a[0])),q=restSearch107.trim().toLowerCase();
 return restEntries107(r).map(a=>({a,status:restStatus107(a,r,inv)})).filter(({a,status})=>{
 if(restScope116==='menu'&&!menu.has(a[0]))return false;
 if(filter==='unknown'&&!['unknown','premium'].includes(status)||['possible','missing','level'].includes(filter)&&filter!==status)return false;
 if(restCategory107!=='all'&&restCategoryOf107(a)!==restCategory107)return false;
 if(!q)return true;let name=restDisplayName107(a,r,status),hidden=['unknown','premium'].includes(status)||status==='level'&&(creativeBy70.has(a[0])||a[6]!=='public');
 return name.toLowerCase().includes(q)||(!hidden&&a[4].some(id=>items.some(x=>x.id===id&&x.name.toLowerCase().includes(q))))
 }).sort((x,y)=>['possible','missing','unknown','premium','level'].indexOf(x.status)-['possible','missing','unknown','premium','level'].indexOf(y.status)||Number(menu.has(y.a[0]))-Number(menu.has(x.a[0]))||x.a[8]-y.a[8])
}
function restIngredientNeeds112(a,inv,items){
 let exact=creativeBy70.has(a[0]),req=new Map();for(let id of a[4])req.set(id,(req.get(id)||0)+1);
 return [...req].map(([id,need])=>{let parts=inv.filter(v=>exact?v.id===id:restBaseID60(v.id)===id),have=parts.reduce((n,v)=>n+v.left,0),high=parts.filter(v=>v.quality>=1).reduce((n,v)=>n+v.left,0);return {id,name:items.find(v=>v.id===id)?.name||id,need,have,high}})
}
function restMissingIngredients107(a,inv,items){return restIngredientNeeds112(a,inv,items).filter(v=>v.have<v.need).map(v=>v.name+' '+(v.need-v.have)+'個')}
function restRecipeList107(r){
 let items=restItems60(),inv=restInventory107(items),rows=restRows107(r,items),menu=new Set(restRegistered67(r).map(a=>a[0])),busy=restBusy107(r);
 let groups=[['possible','すぐ作れる料理','材料あり'],['missing','材料不足の料理','レシピ解放済み'],['unknown','未発見の料理','研究・報酬で発見'],['level','経営Lv.未達の料理','今後解放']];
 let h='',more=false;
 for(let [kind,title,sub] of groups){
 let list=rows.filter(x=>kind==='unknown'?['unknown','premium'].includes(x.status):x.status===kind);if(!list.length)continue;
 let visible=list.slice(0,24*restPage107);if(visible.length<list.length)more=true;
 h+='<section class="restGroup112 '+kind+'"><div class="restResults116"><b>'+title+'</b><small>'+visible.length+' / '+list.length+'種</small></div><div class="restList107">';
 for(let {a,status} of visible){let def=creativeBy70.get(a[0]),known=status==='possible'||status==='missing',hidden=['unknown','premium'].includes(status)||status==='level'&&(creativeBy70.has(a[0])||a[6]!=='public'),n=restDisplayName107(a,r,status),art=hidden?(def?creativeArt70(def,true):'<div class="restSilhouette107" aria-label="未発見料理">'+restDishArt68(a).replace(/aria-label="[^"]*"/g,'aria-label="未発見料理"').replace(/alt="[^"]*"/g,'alt="未発見料理"')+'<b>?</b></div>'):restDishArt68(a),stars=restStars60(a[0],r),desc=status==='possible'?'最大 '+fmt(restMax107(a,inv))+'皿':status==='missing'?'不足：'+restMissingIngredients107(a,inv,items).join('・'):status==='level'?'経営Lv.'+(def?15:a[8])+'で解放':def?(def.premium?'特別な食材が必要':'創作料理で研究')+' ｜ ヒント '+(creativeState70(r).hints[a[0]]||0)+'/3':a[6]==='secret'?'品評会の上位報酬（予定）':r.hints.includes(a[0])?'ヒント取得済み・メモを確認':'研究で発見・客からヒント';
 let label=status==='possible'?'✓ 調理可能':status==='missing'?'！材料不足':status==='level'?'🔒 Lv.未達':'？未発見';
 h+='<div class="restRow107 '+status+(menu.has(a[0])?' onMenu114':'')+'"><div class="restRowArt107">'+art+'</div>'+(menu.has(a[0])?'<span class="restMenuRibbon114" aria-label="提供メニュー登録済み">提供中</span>':'')+'<div class="restRowText107"><b>'+restEsc67(n)+'</b>'+(known?'<small class="restGold60">'+'★'.repeat(stars)+'☆'.repeat(5-stars)+'</small><small>在庫 '+restStock69(a,r)+'皿 ・ '+restBatchSeconds107(a,1,r)+'秒</small>':'')+'<small class="restStatus107">'+restEsc67(desc)+'</small></div>'+(status==='possible'?b10('作る','restDetail107:'+a[0],busy):known?b10('材料','restDetail107:'+a[0]):'')+'</div>'
 }h+='</div></section>'
 }return h+(!rows.length?'<p class="restEmpty116">該当する料理がありません。条件を変えてみましょう。</p>':'')+(more?b10('もっと表示','restMore107'):'')
}
function restDetailHtml107(r){
 let a=restBy60(restDetail107);if(!a||!restKnown60(a,r))return '';let items=restItems60(),inv=restInventory107(items),hi=restQuality107==='high',max=restCount107(a,inv,hi),qty=Math.max(1,Math.min(max||1,restQty107)),p=restBatchPlan107(r,[{id:a[0],qty,high:hi}],items),busy=restBusy107(r);
 let h='<div class="restDetailBox107"><div class="restDetailHead107">'+restDishArt68(a)+'<div><b>'+restName67(a,r)+'</b><small>作り置き '+restStock69(a,r)+'皿 ｜ 熟練度 ★'+restStars60(a[0],r)+'</small></div>'+b10('×','restDetailClose107')+'</div><small>食材の品質（高品質は平均R相当以上）</small><div class="restFilter107">'+[['low','通常素材'],['high','高品質素材']].map(([v,n])=>'<button class="'+(restQuality107===v?'on107':'')+'" data-a="v10restQuality107:'+v+'">'+n+'</button>').join('')+'</div><small>最大 '+max+'皿（1回50皿まで）</small><div class="restQty107">'+[1,5,10,30,50].map(n=>b10(n===50?'MAX':String(n),'restQty107:'+(n===50?max:n),!max||n!==50&&n>max)).join('')+'</div><div class="restQty107 adjust107">'+b10('−','restQty107:'+(qty-1),qty<=1)+'<b>'+qty+'皿</b>'+b10('＋','restQty107:'+(qty+1),qty>=max)+'</div><div class="restIngredients107">';
 let exact=creativeBy70.has(a[0]);for(let id of a[4]){let item=items.find(v=>v.id===id),available=inv.filter(v=>exact?v.id===id:restBaseID60(v.id)===id).reduce((n,v)=>n+v.left,0);h+='<small>'+restEsc67(item?.name||id)+'　必要 '+qty+' / 所持 '+fmt(available)+'</small>'}
 return h+'</div><p>調理時間 '+(max?p.seconds:0)+'秒'+(!max?' ｜ 食材または品質不足':'')+'</p>'+b10(qty+'皿まとめて調理','restStart107',busy||!max||p.count!==qty)+'</div>'
}
function restMenuPlan107(r){let requests=restRegistered67(r).map(a=>({id:a[0],qty:Math.max(0,restTarget107-restStock69(a,r)),high:false})).filter(q=>q.qty>0);return {requests,plan:restBatchPlan107(r,requests)}}
function restMenuPrepHtml107(r){let menu=restRegistered67(r);if(!menu.length)return '<div class="restMenuPrep107"><b>本日の仕込み</b><small>提供メニューを登録すると不足分を一括調理できます。</small></div>';let {requests,plan}=restMenuPlan107(r),n=requests.reduce((v,q)=>v+q.qty,0);return '<div class="restMenuPrep107"><b>本日の仕込み</b><small>各メニューの目標在庫</small><div class="restQty107">'+[5,10,20,30,50].map(q=>'<button class="'+(q===restTarget107?'on107':'')+'" data-a="v10restTarget107:'+q+'">'+q+'</button>').join('')+'</div><small>登録 '+menu.length+'種 ｜ 不足 '+n+'皿 ｜ 調理可能 '+plan.count+'皿</small><small>'+ (plan.count?'調理 '+plan.seconds+'秒・通常素材':n?'食材が不足しています':'目標在庫を達成しました')+'</small>'+b10('不足分を一括調理（'+plan.count+'皿）','restMenuBatch107',restBusy107(r)||!plan.count)+'</div>'}
function restExtrasHtml107(r){let items=restItems60(),busy=restBusy107(r),h=''; h+='<h3>自由調理・レシピ研究</h3><div class="restActions60">'+restMethods60.map(m=>b10((restMethod60===m?'✓ ':'')+m,'restMethod60:'+m)).join('')+'</div><p>食材 '+restPick60.length+'/5種類：'+restPick60.map(q=>items.find(x=>x.id===q.id)?.name||q.id).join('・')+'</p>';
 let ids=new Set(restRecipes60.filter(a=>restUnlocked67(a,r)&&(a[6]!=='secret'||restKnown60(a,r))).flatMap(a=>a[4]));for(let item of items.filter(x=>ids.has(restBaseID60(x.id))&&x.count)){let selected=restPick60.find(x=>x.id===item.id);h+='<div class="restIngredient60">'+icon(item.art)+'<b>'+item.name+'</b><div>'+item.parts.map((p,i)=>p.count()?b10((selected?.part===i?'✓ ':'')+p.label+' ×'+p.count(),'restPick60:'+item.id+':'+i):'').join('')+'</div></div>'}h+=b10('研究調理をする','restResearch60',busy||!restPick60.length)+b10('食材選択を解除','restReset60');
 h+=b10('レシピのヒントメモ（'+r.hints.length+'件）','restTab60:memo');
 h+='<h3>作った料理</h3>'+(r.dishes.slice(-30).reverse().map(d=>{let a=restBy60(d.id);return a?'<div class="restIngredient60">'+restDishArt68(a)+'<div><b>'+a[1]+'</b><small>★'+d.stars+' ｜ 品質 '+restQualityLabel61(d.quality)+' ｜ '+fmt(d.value)+' G</small></div>'+b10('品評会に出品','restContest60:'+d.uid,!restContestAllowed60(d,r))+'</div>':''}).join('')||'<p>まだ料理を作っていません。</p>')+(r.failed?b10('不思議な料理 '+r.failed+'個を出荷（'+r.failed*5+' G）','restFailed60'):'');return h}
function restPrepSummary112(r){
 let rows=restRows107(r,restItems60(),'all'),n=k=>rows.filter(v=>k==='unknown'?['unknown','premium'].includes(v.status):v.status===k).length;
 return [['possible','作れる'],['missing','材料不足'],['unknown','未発見'],['level','経営Lv.不足']].map(([v,label])=>'<button type="button" class="restStatusCard116 '+v+(restFilter107===v?' selected116':'')+'" aria-pressed="'+(restFilter107===v)+'" data-a="v10restFilter107:'+v+'"><span>'+label+'</span><b>'+fmt(n(v))+'</b></button>').join('')
}
function restPrepControls116(r){return '<div class="restScope116">'+[['all','全料理'],['menu','提供メニューのみ']].map(([v,n])=>'<button type="button" class="'+(restScope116===v?'on107':'')+'" aria-pressed="'+(restScope116===v)+'" data-a="v10restScope116:'+v+'">'+n+'</button>').join('')+'</div><div class="restSearchBox116"><input id="restSearch107" type="search" placeholder="料理名・食材から探す" aria-label="料理名・食材検索" value="'+restEsc67(restSearch107)+'"><select id="restCategory116" aria-label="料理のジャンル">'+Object.entries(restCats107).map(([v,n])=>'<option value="'+v+'"'+(restCategory107===v?' selected':'')+'>'+(v==='all'?'すべてのジャンル':n)+'</option>').join('')+'</select></div><div class="restStatusGrid116" id="restStatusGrid116">'+restPrepSummary112(r)+'</div><button type="button" class="restBatchToggle116" data-a="v10restBatchToggle112" aria-expanded="'+restBatchOpen112+'">'+(restBatchOpen112?'一括仕込みを閉じる ▲':'提供メニューを一括仕込み ▼')+'</button>'+(restBatchOpen112?restMenuPrepHtml107(r):'')
}
restRecipeHtml60=function(r){
 let items=restItems60(),arr=REST_RECIPES67,known=arr.filter(a=>restKnown60(a,r)).length,c=creativeState70(r),discovered=Object.keys(c.discovered).filter(id=>creativeBy70.has(id)).length;
 return restPrepHtml61(r)+'<section class="restCook107"><div class="restCookTitle107"><b>料理・仕込み</b><small>経営Lv.'+restLevel67(r)+' ｜ 通常 '+known+'/'+arr.length+' ｜ 創作 '+discovered+'/'+creativeBy70.size+'</small></div>'+restPrepControls116(r)+'<div id="restDetail107">'+restDetailHtml107(r)+'</div><div id="restRows107">'+restRecipeList107(r)+'</div><p>仕込みは閉店中に行います。未発見の創作料理は創作料理タブで研究できます。</p>'+b10(restExtras107?'自由調理・ヒント・作った料理を閉じる':'自由調理・ヒント・作った料理','restExtras107')+(restExtras107?restExtrasHtml107(r):'')+'</section>'
};
const restOldRender107=restaurantRender52;
restaurantRender52=function(){restOldRender107();let el=$('restSearch107'),cat=$('restCategory116');if(el)el.oninput=()=>{restSearch107=el.value;restPage107=1;let r=restState60(),list=$('restRows107'),counts=$('restStatusGrid116');if(list)list.innerHTML=restRecipeList107(r);if(counts)counts.innerHTML=restPrepSummary112(r)};if(cat)cat.onchange=()=>{if(Object.hasOwn(restCats107,cat.value)){restCategory107=cat.value;restPage107=1;restDetail107='';render()}}};
const restOldCmd107=restCommand60;
restCommand60=function(cmd,x,y){
 if(panel!=='restaurant52')return restOldCmd107(cmd,x,y);
 if(cmd==='v10restTab60'&&x==='recipe'&&restTab60!=='recipe'){restScope116='all';restFilter107='possible';restCategory107='all';restSearch107='';restDetail107='';restPage107=1;restBatchOpen112=false}
 if(!['v10restScope116','v10restFilter107','v10restCat107','v10restMore107','v10restDetail107','v10restDetailClose107','v10restQuality107','v10restQty107','v10restTarget107','v10restStart107','v10restMenuBatch107','v10restExtras107','v10restBatchToggle112'].includes(cmd))return restOldCmd107(cmd,x,y);
 if(restTab60!=='recipe')return true;
 let r=restState60(),a=restBy60(restDetail107);
 if(cmd==='v10restScope116'&&['all','menu'].includes(x)){restScope116=x;restFilter107='possible';restDetail107='';restPage107=1}
 if(cmd==='v10restFilter107'&&['possible','missing','unknown','level'].includes(x)){restFilter107=x;restDetail107='';restPage107=1}
 if(cmd==='v10restCat107'&&Object.hasOwn(restCats107,x)){restCategory107=x;restPage107=1;restDetail107=''}
 if(cmd==='v10restMore107')restPage107++;
 if(cmd==='v10restDetail107'&&restKnown60(restBy60(x),r)){restDetail107=x;restQty107=10;restQuality107='low'}
 if(cmd==='v10restDetailClose107')restDetail107='';
 if(cmd==='v10restQuality107'&&['low','high'].includes(x))restQuality107=x;
 if(cmd==='v10restQty107')restQty107=Math.max(1,Math.min(50,Math.floor(Number(x))||1));
 if(cmd==='v10restTarget107'&&[5,10,20,30,50].includes(Number(x)))restTarget107=Number(x);
 if(cmd==='v10restExtras107')restExtras107=!restExtras107;if(cmd==='v10restBatchToggle112')restBatchOpen112=!restBatchOpen112;
 if(cmd==='v10restStart107'&&a){let max=restCount107(a,restInventory107(restItems60()),restQuality107==='high'),qty=Math.min(max,restQty107);if(qty>0&&restStartBatch107(r,[{id:a[0],qty,high:restQuality107==='high'}],true))return true;note('食材または厨房の状態を確認してください')}
 if(cmd==='v10restMenuBatch107'){let {requests,plan}=restMenuPlan107(r);if(plan.count&&confirm(plan.count+'皿をまとめて仕込みますか？ 調理 '+plan.seconds+'秒')&&restStartBatch107(r,requests))return true}
 render();if(cmd==='v10restDetail107')$('restDetail107')?.scrollIntoView({block:'start',behavior:'auto'});return true
};
