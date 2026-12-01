/* FARMELUNE My Home – replaceable catalogue and tile rules. */
(function(ns){
 ns.SIZE=12;ns.START=65;ns.TEST_FREE=true;
 ns.floors=Object.freeze([
 {id:'wood',name:'木の床',price:5000,style:'wood'},
 {id:'stone',name:'石畳',price:20000,style:'stone'},
 {id:'marble',name:'大理石',price:100000,style:'marble'}
 ]);
 ns.obstacles={grass:{name:'雑草',action:'草をむしる',reward:'grass'},rock:{name:'小石',action:'石を取り除く',reward:'stone'},stump:{name:'切り株',action:'切り株を撤去',reward:'wood'},debris:{name:'古い板切れ',action:'廃材を片付ける',reward:'wood'}};
 ns.obstacle=i=>i===ns.START?'grass':['grass','grass','rock','stump','debris','grass','rock'][((i*37+17)^(i>>1))%7];
 ns.materialNames={grass:'雑草',stone:'小石',wood:'木材',clover:'四つ葉'};
 ns.landPrice=function(next){if(next<=1)return 0;if(next<=9)return 20000;if(next<=25)return 100000;if(next<=49)return 300000;if(next<=81)return 1000000;if(next<=121)return 2000000;if(next<=144)return 5000000;return null};
})(window.FarmHome150=window.FarmHome150||{});
