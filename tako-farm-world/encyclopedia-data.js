window.FarmBookData=(c)=>[
{key:'crop',name:'作物図鑑',desc:'畑で育てた作物の記録',items:c.crops.map((a,i)=>({name:a[0],art:a[6],count:c.sum(c.state.book[i]),fields:[['基本売却価格',a[2]+' G'],['解放レベル','Lv. '+a[4]],...c.ranks.map((r,j)=>[r+' 収穫数',c.state.book[i]?.[j]||0])]}))},
{key:'mut',name:'変異図鑑',desc:'相性のよい異なる作物を隣接させて育てよう。',items:c.mutations.map((name,i)=>({name,art:'mutation'+i,shadow:'mutationShadow'+i,count:c.legacy.mut[i]||0,fields:[['発見条件','異なる作物の隣接・収穫']]}))},
{key:'fish',name:'魚類・お宝図鑑',nav:'fishbook12'},
{key:'pet',name:'ペット図鑑',nav:'pets'},
{key:'price',name:'基本価格資料',legacy:true}
];