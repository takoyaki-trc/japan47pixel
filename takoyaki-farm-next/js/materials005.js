/* 0.05: new livestock rewards; no changes to existing animal timers, interaction or prices. */
(()=>{'use strict';
const assets=window.ASSETS, doughNames=['普通の生地','ふわとろ生地','カリカリ生地','熟成生地','黄金生地','虹色生地'], doughColors=['#e7cf98','#fff0bd','#cc8b48','#a98156','#e8bc3c','#bf8de0'];
const gradeNames=['N','R','LR','特別'];
const groups={toppings:[Array.from({length:19},(_,i)=>i),Array.from({length:19},(_,i)=>i+19),Array.from({length:11},(_,i)=>i+38)],plates:[Array.from({length:16},(_,i)=>i),Array.from({length:16},(_,i)=>i+16),Array.from({length:8},(_,i)=>i+32)]};
const init=()=>({eggs:[0,0,0,0],dough:Array(6).fill(0),toppings:{},plates:{'plates-01':1},doughChoice:-1,finds:0,cracked:0});
function state(){if(!s.tkMaterials005)s.tkMaterials005=init();return s.tkMaterials005}
const pick=(a,rng)=>a[Math.min(a.length-1,Math.floor(rng()*a.length))];
function rewardAsset(kind,grade,rng=Math.random){let pool=groups[kind],u=rng(),g=grade<0?2:grade===2?(u<.72?2:1):grade===1?(u<.1?2:u<.8?1:0):(u<.025?2:u<.23?1:0);return assets[kind][pick(pool[g],rng)]}
const last=[[],[],[]];
function add(obj,id,n=1){obj[id]=(obj[id]||0)+n}
function award(i,type,grade,rng=Math.random){let m=state();if(i===0){let g=grade<0?3:Math.max(0,Math.min(2,grade));m.eggs[g]++;last[i].push(gradeNames[g]+'の卵');return}
if(i===1){let d=grade<0?5:grade===2?4:grade===1?Math.max(2,Math.min(3,type%4)):type%4;m.dough[d]++;last[i].push(doughNames[d]);return}
if(i===2){let a=rewardAsset('plates',grade,rng),fresh=!m.plates[a.id];add(m.plates,a.id);m.finds++;last[i].push(a.name+(fresh?' NEW':'（重複）'));return a}}
function notice(i,n){let a=last[i].splice(0);if(a.length)note((i===2?'発掘！ ':i===1?'生地回収！ ':'卵回収！ ')+a.slice(0,4).join('、')+(a.length>4?' ほか'+(a.length-4)+'個':''))}
function crack(g,n,rng=Math.random){let m=state();if(!Number.isInteger(g)||g<0||g>3)return [];n=Math.min(m.eggs[g],Math.max(0,Math.floor(n)));let result=[];for(let j=0;j<n;j++){let a=rewardAsset('toppings',g===3?-1:g,rng);add(m.toppings,a.id);result.push(a)}m.eggs[g]-=n;m.cracked+=n;return result}
function applyDough(p,rng=Math.random){let m=state(),d=m.doughChoice;if(!Number.isInteger(d)||d<0||d>5||!m.dough[d])return false;m.dough[d]--;p.dough005=d;let odds=[.03,.08,.12,.18,.3,.48][d];if(rng()<odds)p.grade53=Math.min(2,p.grade53+1);return true}
window.TKMaterials005={award,notice,applyDough};
function svg(body){return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 40" shape-rendering="crispEdges">'+body+'</svg>')}
for(let d=0;d<6;d++)A['tkDough005_'+d]=svg('<path fill="#4d3930" d="M4 12H44V31H39V35H9V31H4Z"/><path fill="#92877d" d="M7 16H41V30H37V32H11V30H7Z"/><path fill="'+doughColors[d]+'" d="M4 11H44V20H39V24H9V20H4Z"/><path fill="#fff3cd" d="M11 13H32V16H11Z"/>');
A.tkMud005=svg('<path fill="#563721" d="M3 29H7V23H12V17H18V11H31V16H37V22H42V29H46V34H3Z"/><path fill="#9b6d42" d="M7 28H13V22H19V16H30V21H36V27H42V31H7Z"/><path fill="#d4ac78" d="M16 24H22V20H28V25H16Z"/><path fill="#f6d171" d="M26 5H29V9H33V12H29V16H26V12H22V9H26Z"/>');
for(let a of [...assets.plates,...assets.toppings])A['tk_'+a.id]='/takoyaki-farm-next/'+a.src;
fac[0][0]='卵・トッピング小屋';fac[1][0]='生地牧場';fac[4][0]='豚のお宝発掘場';
barnCfg16[0].product='卵';barnCfg16[1].product='生地';barnCfg16[2].product='発掘品';barnCfg16[1].rare='虹色生地';barnCfg16[2].rare='珍しい容器';
const oldArt=barnProductArt175;barnProductArt175=function(i,b){return i===1?'tkDough005_'+(b%4):i===2?'tkMud005':oldArt(i,b)};
const oldName=barnQualityName17;barnQualityName17=function(i,b){return i===1?'生地（品種ボーナス）':i===2?'容器の発掘':oldName(i,b)};
const button=(t,k,dis=false)=>'<button type="button" data-tkm005="'+k+'" '+(dis?'disabled':'')+'>'+t+'</button>';
let tab='eggs',back=-1;
function grid(kind){let m=state(),owned=m[kind],all=assets[kind];return '<div class="tkmGrid005">'+all.map(a=>'<div class="tkmAsset005 '+(!owned[a.id]?'tkmLocked005':'')+'">'+icon('tk_'+a.id)+'<b>'+a.name+'</b><small>'+(owned[a.id]?(kind==='plates'?'解放済み · 発見 '+owned[a.id]+'回':'×'+owned[a.id]):'未発見')+'</small></div>').join('')+'</div>'}
function content(kind){let m=state();if(kind==='eggs')return '<p>卵を割るとトッピング（ソース含む）が出ます。</p>'+m.eggs.map((n,g)=>'<div class="tkmRow005">'+icon(g===3?'barnRare16_0':eggArt24(0))+'<b>'+gradeNames[g]+'の卵 ×'+n+'</b>'+button('1個割る','crack:'+g+':1',!n)+button('全部割る','crack:'+g+':all',!n)+'</div>').join('')+'<small>累計開封 '+m.cracked+'個</small>';
if(kind==='dough')return '<p>タネだけでも焼成できます。生地を選ぶと1穴につき1個を使い、品質アップ抽選を行います。在庫切れの場合は通常焼成します。</p>'+button('生地なしで焼成'+(m.doughChoice===-1?' ✓':''),'dough:-1')+m.dough.map((n,i)=>'<div class="tkmRow005">'+icon('tkDough005_'+i)+'<b>'+doughNames[i]+' ×'+n+'</b>'+button(m.doughChoice===i?'選択中 ✓':'使う','dough:'+i,!n&&m.doughChoice!==i)+'</div>').join('');
if(kind==='plates')return '<p>泥から発掘した容器は永久解放。重複は発見回数に記録します。</p><b>'+Object.keys(m.plates).length+' / '+assets.plates.length+'種・発掘 '+m.finds+'回</b>'+grid('plates');
return '<p>卵を割って入手したトッピングです。</p><b>'+Object.keys(m.toppings).length+' / '+assets.toppings.length+'種</b>'+grid('toppings')}
function paint(){screen10('たこ焼き素材帳','<div class="tkmTabs005">'+[['eggs','卵'],['dough','生地'],['toppings','トッピング'],['plates','容器']].map(([k,n])=>button(n+(tab===k?' ✓':''),'tab:'+k)).join('')+'</div>'+content(tab)+(back>=0?button('飼育小屋に戻る','back'):'')+'<p class="barnHelp27">素材帳の収集データは保存されます。研究所の自由制作モードはまだ全素材開放中です。</p>')}
barnStockHtml27=function(i){let kind=['eggs','dough','plates'][i];return '<div class="barnStock27 barnStock183"><h3>'+['卵を割ってトッピングを入手','収穫した生地','発掘した容器'][i]+'</h3>'+content(kind)+button('素材帳を開く','open:'+kind)+'</div>'};
const renderBefore=render;render=function(){if(panel==='materials005')return paint();return renderBefore()};
const oldOpen=open;open=function(p){if(p==='materials005'){back=-1;tab='eggs'}return oldOpen(p)};
$('sheet').addEventListener('click',e=>{let b=e.target.closest('[data-tkm005]');if(!b||b.disabled)return;let inBarn=panel==='facility'&&barnIndex17(facility)>=0;if(panel!=='materials005'&&!inBarn)return;e.preventDefault();e.stopImmediatePropagation();let [cmd,arg,num]=b.dataset.tkm005.split(':');
if(cmd==='tab'){tab=arg;paint();return}
if(cmd==='open'){back=barnIndex17(facility);tab=arg;oldOpen('materials005');return}
if(cmd==='back'&&back>=0){facility=barnFac17[back];oldOpen('facility');return}
if(cmd==='dough'){let i=Number(arg),m=state();if(i===-1||(i>=0&&i<6&&m.dough[i]>0)){m.doughChoice=i;update(i<0?'通常焼成を選択':doughNames[i]+'を選択')}return}
if(cmd==='crack'){let g=Number(arg),m=state(),result=crack(g,num==='all'?m.eggs[g]:1);if(!result.length)return;update(result.length+'個のトッピングを入手！');let el=document.createElement('div');el.className='tkmReveal005';let items={};for(let a of result)items[a.id]=(items[a.id]||0)+1;el.innerHTML='<section><h3>卵の中から発見！</h3><div class="tkmGrid005">'+Object.entries(items).map(([id,n])=>{let a=assets.toppings.find(x=>x.id===id);return '<div class="tkmAsset005">'+icon('tk_'+id)+'<b>'+a.name+'</b><small>×'+n+'</small></div>'}).join('')+'</div><button type="button">閉じる</button></section>';el.querySelector('button').onclick=()=>el.remove();$('app').appendChild(el)}
},true);
state();save();updateMap();
})();