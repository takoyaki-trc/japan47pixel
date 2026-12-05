/* DEV 0.08 – standalone takoyaki restaurant, before material/economy linkage. */
(()=>{'use strict';
const defs=[
{id:'classic',name:'定番ソース焼き',body:1,topping:6,price:120,cost:65,lv:1},
{id:'cheese',name:'とろけるチーズ焼き',body:7,topping:8,price:160,cost:90,lv:2},
{id:'spicy',name:'激辛レッド焼き',body:8,topping:15,price:180,cost:100,lv:3},
{id:'squid',name:'イカスミブラック焼き',body:9,topping:17,price:220,cost:125,lv:4},
{id:'sakura',name:'桜あんこ焼き',body:31,topping:24,price:250,cost:145,lv:5},
{id:'gold',name:'黄金たこ焼き',body:13,topping:41,price:350,cost:220,lv:7},
{id:'galaxy',name:'銀河たこ焼き',body:35,topping:42,price:480,cost:300,lv:10}
],byId=Object.fromEntries(defs.map(x=>[x.id,x])),assets=window.ASSETS,asset=(kind,n)=>assets[kind].find(x=>x.id===kind+'-'+String(n).padStart(2,'0')),route='restaurant008';
const tiers=[{lv:1,cap:8,cost:0},{lv:3,cap:12,cost:3000},{lv:5,cap:18,cost:9000},{lv:8,cap:24,cost:20000},{lv:10,cap:32,cost:45000}];
function state(){if(!s.tkRestaurant008)s.tkRestaurant008={menu:'classic',tier:0,served:0,revenue:0,expenses:0,days:0,active:null,history:[]};return s.tkRestaurant008}
function lv(){return Math.min(30,1+Math.floor(Math.sqrt(state().served/8)))}
function persist(){localStorage.setItem(KEY,JSON.stringify(s))}
function transaction(fn){let old=JSON.stringify(state()),coins=s.coins,earned=extra10().earned;try{let result=fn(state());if(!result)return false;persist();return result}catch(e){s.tkRestaurant008=JSON.parse(old);s.coins=coins;extra10().earned=earned;return false}}
function choose(id){if(!byId[id]||byId[id].lv>lv()||state().active)return false;return transaction(r=>{r.menu=id;return true})}
function start(q,t=now()){let r=state(),d=byId[r.menu],cap=tiers[r.tier].cap;if(r.active||!d||d.lv>lv()||!Number.isInteger(q)||q<1||q>cap||s.coins<d.cost*q)return false;
return transaction(r=>{let cost=q*d.cost;s.coins-=cost;r.expenses+=cost;r.active={id:d.id,qty:q,price:d.price,cost,start:t,interval:18000,ready:t+q*18000};return true})}
function progress(t=now()){let a=state().active;if(!a)return null;let sold=Math.max(0,Math.min(a.qty,Math.floor((t-a.start)/a.interval)));return {sold,left:a.qty-sold,revenue:sold*a.price,remaining:Math.max(0,a.ready-t),complete:sold===a.qty}}
function claim(t=now()){let a=state().active,p=progress(t);if(!a||!p.complete)return false;return transaction(r=>{let income=a.qty*a.price;let rec={id:a.id,qty:a.qty,cost:a.cost,revenue:income,at:t};r.served+=a.qty;r.revenue+=income;r.days++;r.history.unshift(rec);r.history=r.history.slice(0,30);r.active=null;s.coins+=income;extra10().earned+=income;return rec})}
function expand(){let r=state(),next=tiers[r.tier+1];if(r.active||!next||lv()<next.lv||s.coins<next.cost)return false;return transaction(r=>{s.coins-=next.cost;r.expenses+=next.cost;r.tier++;return true})}
function time(ms){let n=Math.ceil(ms/1000);return Math.floor(n/60)+'分'+String(n%60).padStart(2,'0')+'秒'}
const button=(t,k,d=false)=>'<button type="button" data-tkr008="'+k+'" '+(d?'disabled':'')+'>'+t+'</button>';
function image(kind,n,cls){let a=asset(kind,n);return a?'<img class="'+cls+'" src="/takoyaki-farm-next/'+a.src+'" alt="">':''}
function dish(d){return '<div class="tkrDish008">'+image('plates',1,'plate')+[0,1,2,3].map(i=>'<div class="ball ball'+i+'">'+image('bodies',d.body,'body')+image('toppings',d.topping,'top')+'</div>').join('')+'</div>'}
let tab='service';
function paint(){let r=state(),d=byId[r.menu],p=progress(),cap=tiers[r.tier].cap,next=tiers[r.tier+1],l=lv(),q=cap;
let h='<div class="tkrStats008"><div><small>レストラン</small><b>Lv. '+l+'</b></div><div><small>累計販売</small><b>'+fmt(r.served)+'皿</b></div><div><small>所持金</small><b>'+fmt(s.coins)+' G</b></div></div><div class="tkrTabs008">'+[['service','営業'],['menu','メニュー'],['expand','設備'],['history','売上帳']].map(([k,n])=>button(n+(tab===k?' ✓':''),'tab:'+k)).join('')+'</div>';
if(tab==='service'){if(r.active){let a=r.active,ad=byId[a.id];h+='<div class="tkrHero008"><small id="tkrStatus008">'+(p.complete?'営業終了・売上回収待ち':'営業中')+'</small>'+dish(ad)+'<h3>'+ad.name+'</h3><div class="tkrSeats008" id="tkrSeats008">'+seats(p.sold,a.qty)+'</div><div class="tkrMeter008"><i id="tkrBar008" style="width:'+p.sold/a.qty*100+'%"></i></div><b id="tkrProgress008">'+p.sold+' / '+a.qty+' 皿販売</b><p id="tkrTime008">'+(p.complete?'売上金を回収できます':'残り '+time(p.remaining))+'</p><strong id="tkrRevenue008">'+fmt(p.revenue)+' G</strong>'+button('売上金を回収','claim',!p.complete)+'</div>'}
else h+='<div class="tkrHero008"><small>営業準備中</small>'+dish(d)+'<h3>'+d.name+'</h3><p>1皿 '+fmt(d.price)+' G / 仕入れ '+fmt(d.cost)+' G</p><label>仕込み数 <select id="tkrQty008">'+[Math.ceil(cap/2),cap].map(n=>'<option value="'+n+'" '+(n===cap?'selected':'')+'>'+n+'皿</option>').join('')+'</select></label><p id="tkrQuote008">仕入れ '+fmt(q*d.cost)+' G ｜ 完売 '+fmt(q*d.price)+' G ｜ 利益 '+fmt(q*(d.price-d.cost))+' G</p>'+button('仕入れて営業開始','start',s.coins<q*d.cost)+button('メニューを変更','tab:menu')+'</div><p>18秒ごとに1皿販売。閉じていても営業は進みます。</p>'}
else if(tab==='menu'){h+='<p>レストランLvでメニューを解放。営業中は変更できません。</p><div class="tkrMenu008">'+defs.map(a=>'<div class="tkrMenuRow008">'+dish(a)+'<div><b>'+a.name+'</b><small>販売 '+a.price+' G ／ 仕入れ '+a.cost+' G</small><small>Lv.'+a.lv+'</small>'+button(r.menu===a.id?'選択中':l<a.lv?'未解放':'登録する','choose:'+a.id,!!r.active||l<a.lv||r.menu===a.id)+'</div></div>').join('')+'</div>'}
else if(tab==='expand'){h+='<div class="tkrHero008"><h3>厨房・客席の拡張</h3><b>一度に '+cap+'皿まで仕込み可能</b><p>次のレストランLvまで：'+(l>=30?'最大Lv':Math.max(0,8*l*l-r.served)+'皿販売')+'</p>'+(next?'<p>次の設備：'+next.cap+'皿 ／ Lv.'+next.lv+' ／ '+fmt(next.cost)+' G</p>'+button('設備を拡張','expand',!!r.active||l<next.lv||s.coins<next.cost):'<p>最大設備に到達しました！</p>')+'</div>'}
else{h+='<div class="tkrStats008"><div><small>累計売上</small><b>'+fmt(r.revenue)+' G</b></div><div><small>累計支出</small><b>'+fmt(r.expenses)+' G</b></div><div><small>営業回数</small><b>'+fmt(r.days)+'</b></div></div><h3>営業記録</h3>'+(r.history.length?r.history.map(a=>'<div class="tkrLog008"><b>'+byId[a.id].name+'</b><small>'+a.qty+'皿 ／ 利益 '+fmt(a.revenue-a.cost)+' G</small><strong>'+fmt(a.revenue)+' G</strong></div>').join(''):'<p>まだ営業記録がありません。</p>')}
h+='<p class="tkrHelp008">試作版：今はメニュー・仕入れを単体でテストできます。素材帳・研究所の自作レシピとの連携は次工程。価格と時間は仮設定です。</p>';screen10('たこ焼きレストラン',h)}
function seats(sold,qty){return Array.from({length:Math.min(8,qty)},(_,i)=>'<span class="'+(i<Math.ceil(sold/qty*Math.min(8,qty))?'served':'')+'">'+(i<Math.ceil(sold/qty*Math.min(8,qty))?'✓':'席')+'</span>').join('')}
const beforeOpen=open;open=function(p){if(p==='restaurant52'){tab='service';return beforeOpen(route)}return beforeOpen(p)};
const beforeRender=render;render=function(){if(panel===route)return paint();return beforeRender()};
$('sheet').addEventListener('change',e=>{if(panel!==route||e.target.id!=='tkrQty008')return;let d=byId[state().menu],q=Number(e.target.value),el=$('tkrQuote008');if(el)el.textContent='仕入れ '+fmt(q*d.cost)+' G ｜ 完売 '+fmt(q*d.price)+' G ｜ 利益 '+fmt(q*(d.price-d.cost))+' G';let b=$('sheet').querySelector('[data-tkr008="start"]');if(b)b.disabled=s.coins<q*d.cost});
$('sheet').addEventListener('click',e=>{let b=e.target.closest('[data-tkr008]');if(!b||b.disabled||panel!==route)return;e.preventDefault();e.stopImmediatePropagation();let [cmd,arg]=b.dataset.tkr008.split(':');if(cmd==='tab'){tab=arg;paint();return}if(cmd==='choose'){if(choose(arg)){tab='service';paint()}return}if(cmd==='start'){let q=Number($('tkrQty008')?.value);if(start(q)){update('営業を開始しました！')}else note('仕入れできません');return}if(cmd==='claim'){let r=claim();if(r)update('売上 '+fmt(r.revenue)+' Gを回収！');else note('売上回収できません');return}if(cmd==='expand'){if(expand())update('設備を拡張しました！');else note('拡張できません')}},true);
setInterval(()=>{if(panel!==route||tab!=='service')return;let p=progress(),a=state().active;if(!a||!p)return;const text=(id,v)=>{let el=$(id);if(el)el.textContent=v};text('tkrStatus008',p.complete?'営業終了・売上回収待ち':'営業中');text('tkrProgress008',p.sold+' / '+a.qty+' 皿販売');text('tkrTime008',p.complete?'売上金を回収できます':'残り '+time(p.remaining));text('tkrRevenue008',fmt(p.revenue)+' G');let bar=$('tkrBar008');if(bar)bar.style.width=p.sold/a.qty*100+'%';let seat=$('tkrSeats008');if(seat){let h=seats(p.sold,a.qty);if(seat.innerHTML!==h)seat.innerHTML=h}let b=$('sheet').querySelector('[data-tkr008="claim"]');if(b)b.disabled=!p.complete},1000);
state();
})();