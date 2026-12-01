/* 1.51: provisional crisp 32px terrain, stable across reloads. */
(function(ns){
 const cache=new Map();
 ns.terrain=function(i,stage){
 let key=i+':'+stage;if(cache.has(key))return cache.get(key);
 let seed=(i+1)*92317;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
 let s='',r=(x,y,w,h,c)=>{s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'};
 r(0,0,32,32,stage==='leveled'?'#b4a27c':stage==='cleared'?'#aa9269':['#8e9e66','#9ba574','#a3a17a','#92996b'][rand(4)]);
 for(let k=0;k<58;k++){let x=rand(32),y=rand(32),colors=stage==='leveled'?['#a59570','#c1af86','#afa07a']:stage==='cleared'?['#917b55','#bca37a','#c0aa83']:['#798b57','#b4b18a','#9d936e','#b4a782','#788c61'];r(x,y,1+rand(3),1+rand(2),colors[rand(colors.length)])}
 function grass(x,y){let c='#50673c',l='#81974d';r(x,y+5,8,2,c);r(x+1,y+1,2,5,c);r(x+3,y-2,2,8,c);r(x+5,y,2,6,c);r(x+6,y+2,2,3,c);r(x+3,y-2,1,5,l);r(x+1,y+1,1,3,l)}
 if(stage==='wild'){for(let k=0;k<5;k++)grass(2+rand(23),5+rand(21));let ob=ns.obstacle(i);
 if(ob==='grass'){grass(10,14);grass(17,18);grass(8,21)}
 if(ob==='rock'){r(8,21,17,3,'#706c51');r(9,15,15,7,'#6f7369');r(12,11,9,5,'#838a80');r(12,14,9,4,'#a8ad99');r(9,18,4,3,'#8d9386');r(21,19,3,3,'#555e59')}
 if(ob==='stump'){r(8,21,16,3,'#726347');r(11,10,11,13,'#6f4f35');r(13,12,7,10,'#9a7046');r(10,9,13,7,'#795a3d');r(12,8,9,6,'#c1a06b');r(14,9,5,3,'#9a784a');r(8,21,5,3,'#755235');r(20,21,4,3,'#755235')}
 if(ob==='debris'){r(5,15,20,4,'#765b40');r(6,14,19,3,'#b0956d');r(10,20,17,4,'#70523b');r(11,19,16,3,'#a48559');r(9,15,1,1,'#635e56');r(22,20,1,1,'#635e56')}}
 let url='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">'+s+'</svg>');cache.set(key,url);return url
 };
})(window.FarmHome150);
