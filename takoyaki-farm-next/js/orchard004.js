/* New orchard: persistent seed trees, 12 types, same six 12-slot expansion groups. */
(()=>{'use strict';
const defs=[
{ id:0,name:'普通のたこや木',rank:'N',sec:300,n:9,price:180,lv:1,art:0},
{id:1,name:'乳白のたこや木',rank:'N',sec:300,n:9,price:320,lv:1,art:3},
{id:2,name:'灼熱のたこや木',rank:'N',sec:300,n:9,price:480,lv:1,art:1},
{id:4,name:'深緑のたこや木',rank:'R',sec:900,n:9,price:1500,lv:5,art:6},
{id:5,name:'桜のたこや木',rank:'R',sec:900,n:9,price:2000,lv:6,art:19},
{id:6,name:'柑橘のたこや木',rank:'R',sec:900,n:9,price:2500,lv:8,art:13},
{id:9,name:'氷結のたこや木',rank:'SR',sec:1800,n:6,price:8000,lv:13,art:21},
{id:3,name:'暗黒のたこや木',rank:'SR',sec:1800,n:6,price:6000,lv:10,art:5},
{id:7,name:'黄金のたこや木',rank:'UR',sec:3600,n:3,price:300,lc:true,lv:10,art:20},
{id:8,name:'虹色のたこや木',rank:'UR',sec:3600,n:3,price:450,lc:true,lv:12,art:22},
{id:10,name:'宇宙のたこや木',rank:'LR',sec:10800,n:1,price:600,lc:true,lv:18,art:2},
{id:11,name:'ふざけたこや木',rank:'LR',sec:10800,n:1,price:800,lc:true,lv:20,art:4}
],byId=Object.fromEntries(defs.map(d=>[d.id,d])),levels=[1,5,10,20,30,40],mode='takoyakiOrchard004';
let tab='field',selected=0,target=-1;
function state(){if(!s.takoyakiTrees004||!Array.isArray(s.takoyakiTrees004.trees)){s.takoyakiTrees004={trees:[{id:0,slot:0,end:now()}]};save()}return s.takoyakiTrees004}
function limit(){return levels.filter(n=>level()>=n).length*12}
function treeAt(slot){return state().trees.find(t=>t.slot===slot)}
function available(d){return level()>=d.lv&&(d.lc?testLC49():s.coins)>=d.price}
function readyTree(t){return t&&t.end<=now()}
function timeText(t){if(!t)return '';let n=Math.max(0,Math.ceil((t.end-now())/1000));if(!n)return '収穫可能';let h=Math.floor(n/3600),m=Math.floor(n%3600/60),sec=n%60;return h?h+'時間'+m+'分':m?m+'分'+sec+'秒':sec+'秒'}
function treePic(d){return '<span class="tkTree004"><img src="'+A['fruitTree'+d.art]+'" alt=""><img class="tkFruit004" src="/takoyaki-farm-next/'+bodyAssets003[d.id].src+'" alt=""></span>'}
function button(t,k,disabled=false){return '<button type="button" data-tk004="'+k+'" '+(disabled?'disabled':'')+'>'+t+'</button>'}
function harvest(t){if(!readyTree(t)||!byId[t.id])return 0;let d=byId[t.id];s.seeds[t.id]=(Number(s.seeds[t.id])||0)+d.n;t.end=now()+d.sec*1000;s.xp+=5;return d.n}
function paint(){let trees=state().trees,lv=level(),l=limit(),count=trees.filter(readyTree).length;
let h='<div class="orchHead54"><div><b>たこや木 '+trees.length+' / '+l+'本</b><small>永久にタネを採取できます</small></div><div><b id="tkReady004">収穫 '+count+'本</b><small>'+fmt(s.coins)+' G / '+fmt(testLC49())+' LC</small></div></div><div class="tkTabs004">'+button('果樹園','field')+button('苗木ショップ','shop')+button('タネ一覧','seeds')+'</div>';
if(tab==='shop'){h+='<p class="orchHint54">苗木を買い、空き区画に植樹します。価格・解放条件は試作値です。</p><div class="tkCatalog004">';for(const d of defs){h+='<div class="tkCard004">'+treePic(d)+'<div><b>'+d.name+' <em>'+d.rank+'</em></b><small>'+seedNames004[d.id]+' ×'+d.n+' / '+(d.sec/60)+'分</small><small>農園 Lv.'+d.lv+' · '+fmt(d.price)+(d.lc?' LC':' G')+'</small>'+button('植える木に選択','choose:'+d.id,level()<d.lv)+'</div></div>'}h+='</div>'}
else if(tab==='seeds'){h+='<div class="tkCatalog004">';for(const d of defs)h+='<div class="tkCard004">'+treePic(d)+'<div><b>'+seedNames004[d.id]+' ×'+fmt(s.seeds[d.id])+'</b><small>'+d.name+' / '+d.rank+'</small><small>通常焼成：'+crops[d.id][0]+(d.id===11?'（仮）':'')+'</small>'+button('このタネを選ぶ','seed:'+d.id,!s.seeds[d.id])+'</div></div>';h+='</div>'}
else{let d=byId[selected];h+='<div class="tkSelected004">'+treePic(d)+'<div><b>'+d.name+'</b><small>'+fmt(d.price)+(d.lc?' LC':' G')+' / 空きマスをタップで購入・植樹</small></div>'+button('変更','shop')+'</div>'+button('一括タネ採取 '+count+'本','all',!count)+'<p class="orchHint54">実った木をタップするとタネが増えます。採取後は自動で次の生産を開始します。</p>';
for(let g=0;g<6;g++){let locked=lv<levels[g];h+='<div class="orchGroup54 '+(locked?'lockedGroup54':'')+'"><div class="orchGroupTitle54"><b>果樹区画 '+(g+1)+'</b><small>'+(locked?'🔒 Lv.'+levels[g]:'解放済み')+'</small></div><div class="orchGrid54">';for(let j=0;j<12;j++){let slot=g*12+j,t=treeAt(slot);h+='<button type="button" class="orchTile54 tkPlot004 '+(t?(readyTree(t)?'ripe54':'growing54'):locked?'locked54':'empty54')+'" data-tk004="slot:'+slot+'" '+(locked&&!t?'disabled':'')+'>'+(t?treePic(byId[t.id])+'<small data-tk-time004="'+slot+'">'+timeText(t)+'</small>':locked?'🔒':'＋')+'</button>'}h+='</div></div>'}}
screen10('果樹園《たこや木》',h)}
function act(key){let [cmd,arg]=key.split(':'),i=Number(arg);
if(['field','shop','seeds'].includes(cmd)){tab=cmd;paint();return}
if(cmd==='choose'&&byId[i]&&level()>=byId[i].lv){selected=i;tab='field';paint();return}
if(cmd==='seed'&&byId[i]&&s.seeds[i]>0){s.seed=i;close();update(seedNames004[i]+'を選択しました');return}
if(cmd==='all'){let n=0;for(const t of state().trees)n+=harvest(t);if(n)update('タネを'+n+'個採取しました！');return}
if(cmd==='slot'&&Number.isInteger(i)&&i>=0&&i<limit()){let t=treeAt(i);if(t){if(readyTree(t)){let n=harvest(t);update(seedNames004[t.id]+' ×'+n+'個を採取！')}else note(timeText(t)+'で採取可能');return}
let d=byId[selected];if(!available(d)){note('購入に必要なコイン・農園レベルを確認してください');return}if(!confirm(d.name+'を '+fmt(d.price)+(d.lc?' LC':' G')+' で植えますか？'))return;if(d.lc)s.testLC49=testLC49()-d.price;else s.coins-=d.price;state().trees.push({id:d.id,slot:i,end:now()+d.sec*1000});update(d.name+'を植えました！')}}
const prevOpen=open;open=function(p){if(p==='orchard52'||p==='orchShop59'||p==='orchSeed55'){tab=p==='orchShop59'?'shop':p==='orchSeed55'?'seeds':'field';return prevOpen(mode)}return prevOpen(p)};
const prevRender=render;render=function(){if(panel===mode)return paint();if(panel==='trc004')return screen10('たこ焼きトレカショップ','<div class="tkTrc004"><b>農園で稼いだコインでカードを集めよう！</b><p>第1弾・第2弾のパック購入、開封演出、コレクション図鑑を準備中です。既存のタコ民育成ゲームの開封プログラムを移植する予定です。現段階では購入できません。</p></div>');return prevRender()};
orchardShop59=function(){return '<p>苗木は新しい果樹園で購入できます。</p>'+b10('たこや木果樹園へ','nav:orchard52')};
$('sheet').addEventListener('click',e=>{let b=e.target.closest('[data-tk004]');if(panel!==mode||!b||b.disabled)return;e.preventDefault();e.stopImmediatePropagation();act(b.dataset.tk004)},true);
setInterval(()=>{if(panel!==mode||tab!=='field')return;let count=state().trees.filter(readyTree).length;for(const el of $('sheet').querySelectorAll('[data-tk-time004]')){let t=treeAt(Number(el.dataset.tkTime004));if(t){el.textContent=timeText(t);el.parentElement.classList.toggle('ripe54',readyTree(t));el.parentElement.classList.toggle('growing54',!readyTree(t))}}let label=$('tkReady004'),all=$('sheet').querySelector('[data-tk004="all"]');if(label)label.textContent='収穫 '+count+'本';if(all){all.disabled=!count;all.textContent='一括タネ採取 '+count+'本'}},1000);
state();
})();