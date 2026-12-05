/* DEV 0.07 – TCG shop adapter. Original pack engine kept isolated in Shadow DOM. */
(()=>{'use strict';
const CARDS=window.TKCards007,byId=Object.fromEntries(CARDS.map(c=>[c.id,c])),PRICE=8000;
function drawTakoyakiPack(rng=Math.random){
 const rarities=['N','R','SR','UR','LR','SA'];
 const pools=Object.fromEntries(rarities.map(r=>[r,CARDS.filter(c=>c.rarity===r)]));
 if(Object.values(pools).some(pool=>!pool.length))return null;
 function pick(r){const pool=pools[r];return pool[Math.floor(rng()*pool.length)];}
 // Exactly N,N,R or N,(N/R),SR+; retain 5% hologram chance and the previous SR rate.
 const roll=rng();
 let third='R';
 if(roll<.05){const high=rng();third=high<.75?'UR':high<.925?'LR':'SA';}
 else if(roll<.05+.95*9/96)third='SR';
 const second=third==='R'?'N':rng()<.5?'N':'R';
 return [pick('N'),pick(second),pick(third)];
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let tab='shop',filter='all',rarity='all',detail=null;
function state(){if(!s.tkTrc007)s.tkTrc007={cards:{},packs:0,pending:null};return s.tkTrc007}
function pending(){let p=state().pending;return p&&Array.isArray(p.items)&&p.items.length===3&&p.items.every(x=>byId[x.id])?p:null}
function persist(){localStorage.setItem(KEY,JSON.stringify(s))}
function buy(rng=Math.random){let m=state();if(pending()||s.coins<PRICE)return false;const picks=drawTakoyakiPack(rng);if(!picks)return false;let old=m.cards,previous=s.coins,oldPacks=m.packs;let next={...old};const items=picks.map(c=>{let count=(Number(next[c.id])||0)+1;next[c.id]=count;return{id:c.id,count}});s.coins-=PRICE;m.cards=next;m.packs++;m.pending={items,opened:false,index:0,openingVersion:180,stackSeen:false};
try{persist()}catch(e){s.coins=previous;m.cards=old;m.packs=oldPacks;m.pending=null;return false}return true}
function finish(p){if(pending()!==p)return false;state().pending=null;try{persist()}catch(e){state().pending=p;return false}return true}
function total(){return Object.values(state().cards).reduce((a,n)=>a+Number(n||0),0)}
function button(t,k,d=false){return '<button type="button" data-trc007="'+k+'" '+(d?'disabled':'')+'>'+t+'</button>'}
function cardImg(c){return '<img loading="lazy" decoding="async" src="'+esc(c.img)+'" alt="'+esc(c.name)+'">'}
function mountPack(){let p=pending();if(!p)return paint();p.index=Math.min(2,Math.max(0,Math.floor(Number(p.index)||0)));
screen10('第2弾トレカ パック開封','<div id="tkPackHost007"></div><p class="tkTrcHelp007">途中で閉じても購入済みのカードと開封進行を保持します。</p>');let host=$('tkPackHost007');
let cards=p.items.map(x=>({...byId[x.id],count:x.count}));
const done=()=>{if(!finish(p)){note('保存できません。もう一度お試しください');return}tab='shop';update('3枚のカードを獲得しました！')};
try{window.TakoyakiPackOpening.mount(host,{receipt:p,cards,onSave:()=>{try{persist()}catch{note('開封進行を保存できませんでした')}},onDone:done,isValid:()=>pending()===p&&host.isConnected})}
catch(e){console.warn('Opening fallback',e);fallback(host,p,cards,done)}}
function fallback(host,p,cards,done){const draw=()=>{let i=Math.max(0,Math.min(2,p.index)),c=cards[i];host.innerHTML=p.done?'<h3>開封結果</h3><div class="tkTrcCards007">'+cards.map(c=>'<div>'+cardImg(c)+'<b>'+esc(c.name)+'</b></div>').join('')+'</div><button id="tkFallbackNext">ショップへ戻る</button>':p.stackSeen?'<div class="tkTrcReveal007">'+cardImg(c)+'<b>'+esc(c.name)+' / '+c.rarity+'</b></div><button id="tkFallbackNext">'+(i===2?'結果を見る':'次のカードへ')+'</button>':'<p>カード '+(i+1)+' / 3</p><button id="tkFallbackNext">カードをめくる</button>';host.querySelector('#tkFallbackNext').onclick=()=>{if(pending()!==p)return;if(p.done)return done();if(!p.stackSeen){p.opened=true;p.stackSeen=true}else if(i===2)p.done=true;else{p.index++;p.stackSeen=false}try{persist()}catch{}draw()}};draw()}
function paint(){if(pending())return mountPack();let m=state(),owned=CARDS.filter(c=>m.cards[c.id]>0).length;
let h='<div class="tkTrcWallet007"><div><small>ファームコイン</small><b>'+fmt(s.coins)+' G</b></div><div><small>コレクション</small><b>'+owned+' / '+CARDS.length+'</b></div></div><div class="tkTrcTabs007">'+button('ショップ'+(tab==='shop'?' ✓':''),'tab:shop')+button('カード図鑑'+(tab==='book'?' ✓':''),'tab:book')+'</div>';
if(tab==='shop'){let image=window.TakoyakiPackOpening?.image;h+='<div class="tkTrcPack007">'+(image?'<img src="'+image+'" alt="第2弾カードパック">':'')+'<div><small>TAKOYAKI TRADING CARD</small><h3>たこ焼きトレカ 第2弾</h3><p>3枚入り・全83種類</p><strong>'+fmt(PRICE)+' G</strong></div></div>'+button('1パック購入して開封','buy',s.coins<PRICE||!window.TakoyakiPackOpening)+(s.coins<PRICE?'<p>ファームコインが足りません。</p>':'')+'<details><summary>封入ルール・確率</summary><p>1枚目：N。3枚目がRの場合は2枚目N、SR以上なら2枚目NまたはR（各50%）。</p><p>3枚目：R 86.09375% / SR 8.90625% / UR 3.75% / LR 0.875% / SA 0.375%。UR・LR・SA合計5%。タコ民育成ゲームと同じ抽選です。</p></details><div class="tkTrcSoon007"><b>第1弾パック</b><small>準備中（第1弾用の開封仕様は次工程）</small></div><p class="tkTrcHelp007">ゲーム内通貨のみ。実物のカードや金銭への交換はできません。</p>'}
else{h+='<div class="tkTrcTotals007">開封 '+fmt(m.packs)+'パック ・ 所持 '+fmt(total())+'枚</div><div class="tkTrcMeter007"><i style="width:'+(owned/CARDS.length*100)+'%"></i></div><div class="tkTrcTabs007">'+button('全カード','filter:all',filter==='all')+button('所持のみ','filter:owned',filter==='owned')+button('未所持','filter:missing',filter==='missing')+'</div><label>レアリティ <select id="trcRank007">'+['all','N','R','SR','UR','LR','SA'].map(r=>'<option value="'+r+'" '+(rarity===r?'selected':'')+'>'+(r==='all'?'すべて':r)+'</option>').join('')+'</select></label>';
if(detail&&m.cards[detail]&&byId[detail]){let c=byId[detail];h+='<div class="tkTrcReveal007">'+cardImg(c)+'<b>'+esc(c.name)+'</b><small>'+c.id+' / '+c.rarity+' / 所持 '+m.cards[c.id]+'枚</small>'+button('詳細を閉じる','detail:none')+'</div>'}
let list=CARDS.filter(c=>(rarity==='all'||c.rarity===rarity)&&(filter==='all'||(filter==='owned'?m.cards[c.id]>0:!m.cards[c.id])));
h+='<div class="tkTrcCards007">'+list.map(c=>{let n=m.cards[c.id]||0;return '<button type="button" class="tkTrcCard007 rank'+c.rarity+(n?'':' unknown007')+'" data-trc007="detail:'+c.id+'" '+(!n?'disabled':'')+'>'+(n?cardImg(c):'<span class="tkTrcBack007">?</span>')+'<small>'+c.id+' ｜ '+c.rarity+'</small><b>'+(n?esc(c.name):'未入手')+'</b><small>'+(n?'×'+n:'—')+'</small></button>'}).join('')+'</div>'}
screen10('たこ焼きトレカショップ',h)}
const prior=render;render=function(){if(panel==='trc004')return paint();return prior()};
$('sheet').addEventListener('change',e=>{if(panel==='trc004'&&e.target.id==='trcRank007'){rarity=e.target.value;detail=null;paint()}});
$('sheet').addEventListener('click',e=>{let b=e.target.closest('[data-trc007]');if(!b||b.disabled||panel!=='trc004')return;e.preventDefault();e.stopImmediatePropagation();let [cmd,v]=b.dataset.trc007.split(':');if(cmd==='tab'){tab=v;detail=null;paint()}else if(cmd==='filter'){filter=v;detail=null;paint()}else if(cmd==='detail'){detail=v==='none'?null:v;paint()}else if(cmd==='buy'){b.disabled=true;if(!buy()){b.disabled=false;note('購入できません。残高または保存状態を確認してください。');return}stats();paint()}},true);
state();
})();