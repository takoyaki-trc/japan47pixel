/* DEV 0.06 – collection facilities and optional special baking. */
(()=>{'use strict';
const assets=window.ASSETS,bodies=Object.fromEntries(assets.bodies.map(a=>[a.id,a])),id=n=>'bodies-'+String(n).padStart(2,'0');
const ingredients=[
['octopus','タコ','N','🐙'],['squid','イカ','N','🦑'],['shrimp','エビ','N','🦐'],['seaweed','海藻','N','🌿'],['salt','岩塩','N','◇'],['butter','バター','N','▣'],['chili','唐辛子','N','🌶'],['corn','コーン','N','🌽'],['garlic','にんにく','N','🧄'],['ginger','紅しょうが','N','◆'],['lemon','レモン','R','🍋'],['herb','香草','R','🌱'],['bean','小豆','R','●'],['cacao','カカオ','R','◆'],['curry','香辛料','R','✦'],['truffle','黒トリュフ','SR','●'],['pearl','真珠','SR','○'],['crystal','水晶','SR','◇'],['gold','砂金','SR','✦'],['meteor','隕石','UR','☄'],['rainbow','虹のかけら','UR','🌈'],['ball','野球ボール','R','⚾'],['can','空き缶','N','▤'],['boot','長ぐつ','N','▧'],['mystery','謎の物体','LR','？'],['wasabi','わさび','R','🌿'],['pollock','明太子','R','◆'],['onion','ねぎ','N','🌱']];
const ing=Object.fromEntries(ingredients.map(a=>[a[0],a]));
// Seed slot IDs from DEV 0.04 are immutable; all results reference existing sprite IDs.
const recipes=[
[0,'octopus',29],[0,'squid',28],[0,'salt',2],[0,'shrimp',5],[0,'can',3],[0,'boot',4],[0,'ginger',20],[0,'onion',19],[0,'garlic',18],[0,'corn',21],
[1,'butter',34],[1,'cacao',32],[1,'corn',21],[1,'salt',5],
[2,'chili',8],[2,'curry',24],[2,'ginger',25],[2,'pollock',17],
[3,'squid',9],[3,'truffle',23],[3,'seaweed',30],
[4,'herb',26],[4,'wasabi',22],[4,'butter',33],[4,'seaweed',30],
[5,'bean',31],[5,'pearl',10],[5,'ginger',20],
[6,'lemon',27],[6,'herb',26],
[7,'gold',13],[7,'pearl',13],[8,'rainbow',14],[8,'crystal',36],
[9,'crystal',36],[9,'salt',12],[10,'meteor',35],[10,'rainbow',14],
[11,'can',6],[11,'boot',3],[11,'ball',4],[11,'mystery',35]
].map(([seed,ingredient,n])=>({seed,ingredient,body:id(n)}));
const rankWeight={N:58,R:26,SR:11,UR:4,LR:1};
function state(){if(!s.tkExtra006)s.tkExtra006={ingredients:{},ingredientBook:{},specialStock:{},specialBook:{},effects:{'effects-01':1},effectClaims:[],choice:null};return s.tkExtra006}
function add(o,k,n=1){o[k]=(Number(o[k])||0)+n}
function pick(a,rng){return a[Math.min(a.length-1,Math.floor(rng()*a.length))]}
function weighted(a,rng,weight){let total=a.reduce((n,x)=>n+weight(x),0),x=rng()*total;for(let item of a){x-=weight(item);if(x<0)return item}return a.at(-1)}
function fishBonus(name,rank,loot,perfect,rng=Math.random){let m=state(),specific=name.includes('隕石')?'meteor':name.includes('真珠')?'pearl':name.includes('虹のかけら')?'rainbow':name.includes('空き缶')?'can':name.includes('長ぐつ')?'boot':name.includes('水晶')||name.includes('氷晶')?'crystal':name.includes('砂金')?'gold':name.includes('唐辛子')?'chili':null;
let result=specific?ing[specific]:rng()<(loot?.8:perfect?.7:.48)?weighted(ingredients,rng,a=>rankWeight[a[2]]*(rank==='LR'&&['UR','LR'].includes(a[2])?4:1)):null;
if(!result)return null;add(m.ingredients,result[0]);add(m.ingredientBook,result[0]);return {id:result[0],name:result[1],rank:result[2]}}
function mutationChance011(d){return .35+([0,.05,.08,.12,.20,.30][d]||0)}
function applyIngredient(p,rng=Math.random){let m=state(),k=m.choice;if(!ing[k]||!(m.ingredients[k]>0))return false;m.ingredients[k]--;p.ingredient006=k;let r=recipes.find(a=>a.seed===p.id&&a.ingredient===k);if(r&&rng()<mutationChance011(p.dough005)){p.special006=r.body;return true}return false}
function body(p){return p?.special006?bodies[p.special006]:null}
function art(p){return body(p)?'tk006_'+p.special006:null}
function collect(p,n,grade){let a=body(p);if(!a)return null;let m=state();if(!Array.isArray(m.specialStock[a.id]))m.specialStock[a.id]=[0,0,0];m.specialStock[a.id][grade]+=n;add(m.specialBook,a.id,n);return a.name}
function chestEffect(rng=Math.random){if(rng()>=.24)return null;let m=state(),pool=assets.effects.filter(a=>!m.effects[a.id]);if(!pool.length)return null;let a=pick(pool,rng);m.effects[a.id]=1;return {name:a.name,src:'/takoyaki-farm-next/'+a.src,desc:'盛り付け演出を永久解放！'}}
window.TKExtra006={fishBonus,applyIngredient,body,art,collect,chestEffect,ingredients,recipes,mutationChance011};
for(let a of [...assets.bodies,...assets.effects])A['tk006_'+a.id]='/takoyaki-farm-next/'+a.src;
const oldCatch=catchResult19;catchResult19=function(last){let h=oldCatch(last),b=last?.tkBonus006;return h+(b?'<div class="tk6Bonus">＋ 特殊具材：'+b.name+'（'+b.rank+'）</div>':'')};
const oldSeedRender=seedSelectRender56;seedSelectRender56=function(){oldSeedRender();let m=state(),r=recipes.find(x=>x.seed===s.seed&&x.ingredient===m.choice);let el=document.createElement('div');el.className='tk6Notice';el.innerHTML='<b>特殊焼成：'+(r?bodies[r.body].name+'（'+ing[r.ingredient][1]+' ×'+(m.ingredients[r.ingredient]||0)+'）':'なし')+'</b><br><button data-a="v10nav:collection006">特殊レシピを選ぶ</button>';$('sheet').appendChild(el)};
let tab='recipes',seedFilter=-1;
const button=(t,k,d=false)=>'<button type="button" data-tk6="'+k+'" '+(d?'disabled':'')+'>'+t+'</button>';
function picture(a){return icon('tk006_'+a.id)}
function paint(){let m=state(),choice=recipes.find(x=>x.seed===s.seed&&x.ingredient===m.choice);
let h='<div class="tk6Tabs">'+[['recipes','特殊焼成'],['ingredients','具材図鑑'],['bodies','ボディ図鑑'],['effects','演出図鑑']].map(([k,t])=>button(t+(tab===k?' ✓':''),'tab:'+k)).join('')+'</div>';
if(tab==='recipes'){h+='<div class="tk6Notice"><b>現在の変異候補：'+(choice?bodies[choice.body].name:'通常焼成')+'</b><small>タネ・生地・具材を1穴につき各1個使って植えます。変異成功率は基本35％、生地で最大65％（仮）。変異しなければ通常ボディの木になります。</small>'+button('変異候補を解除','normal')+'</div><label>タネで絞り込み <select id="tk6Filter"><option value="-1">すべて</option>'+seedNames004.map((n,i)=>'<option value="'+i+'" '+(i===seedFilter?'selected':'')+'>'+n+'</option>').join('')+'</select></label><div class="tk6List">';
recipes.forEach((r,i)=>{if(seedFilter>=0&&seedFilter!==r.seed)return;let a=bodies[r.body],n=m.ingredients[r.ingredient]||0,available=s.seeds[r.seed]>0&&n>0;h+='<div class="tk6Row">'+picture(a)+'<div><b>'+a.name+'</b><small>'+seedNames004[r.seed]+' ×'+s.seeds[r.seed]+' ＋ '+ing[r.ingredient][1]+' ×'+n+'</small></div>'+button('選択','recipe:'+i,!available)+'</div>'});h+='</div><p>野球ボール等のギャグ専用画像は未作成のため、一部組み合わせは既存ボディの仮設定です。</p>'}
else if(tab==='ingredients'){h+='<p>釣りの成功時に追加で入手できます。釣果・拾い物の出荷には影響しません。</p><b>'+Object.keys(m.ingredientBook).length+' / '+ingredients.length+'種発見</b><div class="tk6Grid">'+ingredients.map(a=>'<div class="tk6Tile '+(!m.ingredientBook[a[0]]?'unseen':'')+'"><span class="tk6Symbol">'+a[3]+'</span><b>'+a[1]+'</b><small>'+a[2]+' / ×'+(m.ingredients[a[0]]||0)+'</small></div>').join('')+'</div>'+button('釣り場へ','fish')}
else if(tab==='bodies'){let count=0;h+='<div class="tk6Grid">';for(let a of assets.bodies){let ids=bodyAssets003.map((x,i)=>x.id===a.id?i:-1).filter(i=>i>=0),normal=ids.reduce((n,i)=>n+(s.stock[i]||[]).reduce((a,b)=>a+b,0),0),normalBook=ids.reduce((n,i)=>n+(s.book[i]||[]).reduce((a,b)=>a+b,0),0),special=(m.specialStock[a.id]||[]).reduce((n,v)=>n+v,0),seen=normalBook+(m.specialBook[a.id]||0);if(seen)count++;h+='<div class="tk6Tile '+(!seen?'unseen':'')+'">'+picture(a)+'<b>'+a.name+'</b><small>'+(seen?'所持 '+(normal+special):'未発見')+'</small></div>'}h=' <b>'+count+' / '+assets.bodies.length+'種発見</b>'+h+'</div><p>特殊焼成の在庫は別記録で保存します。出荷・研究所との連携は次の工程です。</p>'}
else{let milestones=[5,10,15,20,30,40,50,60],eligible=milestones.filter(x=>level()>=x&&!m.effectClaims.includes(x));h+='<p>宝箱または農園レベル達成で永久解放。重複なし。</p><b>'+Object.keys(m.effects).length+' / '+assets.effects.length+'種</b>'+button('Lv達成報酬を受け取る（'+eligible.length+'件）','claim',!eligible.length)+'<div class="tk6Grid">'+assets.effects.map(a=>'<div class="tk6Tile '+(!m.effects[a.id]?'unseen':'')+'">'+picture(a)+'<b>'+a.name+'</b><small>'+(m.effects[a.id]?'解放済み':'未発見')+'</small></div>').join('')+'</div>'}
screen10('特殊焼成・コレクション',h)}
const before=render;render=function(){if(panel==='collection006')return paint();return before()};
$('sheet').addEventListener('change',e=>{if(panel==='collection006'&&e.target.id==='tk6Filter'){seedFilter=Number(e.target.value);paint()}});
$('sheet').addEventListener('click',e=>{let b=e.target.closest('[data-tk6]');if(!b||b.disabled||panel!=='collection006')return;e.preventDefault();e.stopImmediatePropagation();let [k,v]=b.dataset.tk6.split(':'),m=state();if(k==='tab'){tab=v;paint();return}if(k==='fish'){open('fishing');return}if(k==='normal'){m.choice=null;update('通常焼成を選択');return}if(k==='recipe'){let r=recipes[Number(v)];if(!r||!s.seeds[r.seed]||!m.ingredients[r.ingredient])return;s.seed=r.seed;m.choice=r.ingredient;close();update(bodies[r.body].name+'の特殊焼成を選択');return}if(k==='claim'){let names=[];for(let lv of [5,10,15,20,30,40,50,60]){if(level()<lv||m.effectClaims.includes(lv))continue;let a=assets.effects.find(a=>!m.effects[a.id]);if(!a)break;m.effects[a.id]=1;m.effectClaims.push(lv);names.push(a.name)}if(names.length)update('演出解放：'+names.join('、'))}},true);
state();save();
})();