/* Pure build state; stored inside existing game save, independent of old decoration data. */
(function(ns){
 const valid=i=>Number.isInteger(i)&&i>=0&&i<ns.SIZE*ns.SIZE;
 ns.valid=valid;
 ns.state=function(s){
  if(!s.homeBuild150||typeof s.homeBuild150!=='object'||Array.isArray(s.homeBuild150))s.homeBuild150={version:3,land:[ns.START],floor:{},stock:{},ground:{},materials:{}};
  let a=s.homeBuild150;
  a.land=Array.from(new Set((Array.isArray(a.land)?a.land:[]).filter(valid).concat(ns.START)));
  if(!a.floor||typeof a.floor!=='object'||Array.isArray(a.floor))a.floor={};
  if(!a.stock||typeof a.stock!=='object'||Array.isArray(a.stock))a.stock={};
  for(const k of Object.keys(a.floor))if(!a.land.includes(Number(k))||!ns.floors.some(f=>f.id===a.floor[k]))delete a.floor[k];
  for(const f of ns.floors)a.stock[f.id]=Math.max(0,Math.floor(Number(a.stock[f.id])||0));
  if(!a.ground||typeof a.ground!=='object'||Array.isArray(a.ground))a.ground={};
  if(!a.materials||typeof a.materials!=='object'||Array.isArray(a.materials))a.materials={};
  for(const k of Object.keys(ns.materialNames))a.materials[k]=Math.max(0,Math.floor(Number(a.materials[k])||0));
  for(const k of Object.keys(a.ground))if(!valid(Number(k))||!['wild','cleared','leveled'].includes(a.ground[k]))delete a.ground[k];
  for(const i of a.land){if(a.floor[i])a.ground[i]='leveled';else if(!a.ground[i])a.ground[i]='wild'}
  a.version=3;if(!valid(a.actor))a.actor=ns.START;return a
 };
 ns.neighbors=i=>valid(i)?[i%ns.SIZE?i-1:-1,i%ns.SIZE<ns.SIZE-1?i+1:-1,i-ns.SIZE,i+ns.SIZE].filter(valid):[];
 ns.canLand=(a,i)=>valid(i)&&!a.land.includes(i)&&ns.neighbors(i).some(n=>a.land.includes(n));
 ns.quote=function(s,mode,i,id){
  let a=ns.state(s),f=ns.floors.find(f=>f.id===id);
  if(!valid(i))return {ok:false,msg:'マスを選択してください'};
  let owned=a.land.includes(i),adj=ns.canLand(a,i),stage=a.ground[i]||'wild';
  if(mode==='land'){if(!adj)return {ok:false,msg:owned?'購入済みの土地':'隣接する土地を選択'};if(stage!=='leveled')return {ok:false,msg:'先に土地を整備しよう'};let price=ns.landPrice(a.land.length+1),cost=ns.TEST_FREE?0:price;return {ok:price!==null&&s.coins>=cost,cost,price,msg:'土地を購入'} }
  if(mode==='clear'||mode==='level'){if(!owned&&!adj)return {ok:false,msg:'隣接する土地を選択'};if(mode==='clear'){let ob=ns.obstacles[ns.obstacle(i)];return {ok:stage==='wild',cost:0,msg:stage==='wild'?ob.action:'片付け済みの土地'}}let price=i===ns.START?0:1000,cost=ns.TEST_FREE?0:price;return {ok:stage==='cleared'&&s.coins>=cost,cost,price,msg:stage==='wild'?'先に草や石を片付けよう':stage==='leveled'?'整地済み':'地面を整地する'}}
  if(!owned)return {ok:false,msg:'先に土地を購入してください'};
  if(mode==='remove')return {ok:!!a.floor[i],cost:0,msg:a.floor[i]?'床を保管する':'床はありません'};
  if(mode==='floor'&&f){if(a.ground[i]!=='leveled')return {ok:false,msg:'先に土地を整地しよう'};if(a.floor[i]===id)return {ok:false,msg:'同じ床を設置済み'};let stored=a.stock[id]>0,price=stored?0:f.price,cost=ns.TEST_FREE?0:price;return {ok:s.coins>=cost,cost,price,msg:stored?'保管中の床を設置':'床を購入・設置'}}
  return {ok:false,msg:'建材を選択してください'}
 };
 ns.apply=function(s,mode,i,id,rng=Math.random){let a=ns.state(s),q=ns.quote(s,mode,i,id);if(!q.ok)return false;
  if(mode==='land'){s.coins-=q.cost;a.land.push(i);a.ground[i]='leveled';return true}
  if(mode==='clear'){let ob=ns.obstacles[ns.obstacle(i)];a.ground[i]='cleared';a.materials[ob.reward]++;let rare=ns.obstacle(i)==='grass'&&rng()<.05;if(rare)a.materials.clover++;return {msg:ns.materialNames[ob.reward]+'を1個回収！'+(rare?' 四つ葉のクローバーも発見！':'')}}
  if(mode==='level'){s.coins-=q.cost;a.ground[i]='leveled';return {msg:'整地完了！'}}
  if(mode==='remove'){a.stock[a.floor[i]]++;delete a.floor[i];return true}
  if(mode==='floor'){if(a.floor[i])a.stock[a.floor[i]]++;if(a.stock[id]>0)a.stock[id]--;else s.coins-=q.cost;a.floor[i]=id;return true}
  return false
 };
})(window.FarmHome150);
