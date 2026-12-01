/* v0.97: market quotes, ranking and base-price catalog. */
const marketHour96=3600000;
let marketTab97='crop',marketCatalogTab97='crop',marketPaintedHour96=-1,marketStockHour96=-1;
const marketTabs97=[['crop','作物'],['animal','畜産'],['fruit','果実'],['fish','釣果']];
const marketRanges97={crop:[50,150,30,180],animal:[70,130,50,150],fruit:[60,140,40,160],fish:[80,120,60,140]};
function marketHash96(h,i,salt=0){let x=(Math.imul(h|0,0x9e3779b1)^Math.imul(i+1,0x85ebca6b)^Math.imul(salt+1,0xc2b2ae35))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296}
function marketHour97(){return Math.floor(now()/marketHour96)}
function marketRatio96(i,h){const extreme=marketHash96(h,i,1);if(extreme<.01)return 30;if(extreme>=.99)return 180;const u=marketHash96(h,i,2),trend=marketHash96(Math.floor(h/3),i,3),band=marketHash96(h,i,4)<.45?trend:u;const lo=band<19/98?50:band<79/98?80:121,hi=lo===50?79:lo===80?120:150;return lo+Math.floor((hi-lo+1)*(.55*trend+.45*marketHash96(h,i,5)))}
function marketRate97(cat,i,h=marketHour97()){if(!marketRanges97[cat])return 100;if(cat==='crop')return marketRatio96(i,h);let r=marketRanges97[cat],key=({animal:100,fruit:200,fish:400})[cat]+i,roll=marketHash96(h,key,1);if(roll<.01)return r[2];if(roll>=.99)return r[3];return r[0]+Math.floor(marketHash96(h,key,2)*(r[1]-r[0]+1))}
function marketApply97(base,cat,i,h=marketHour97()){return Math.max(0,Math.round(base*marketRate97(cat,i,h)/100))}
function marketPrice96(i,h=marketHour97()){return marketApply97(crops[i][2],'crop',i,h)}
function marketFishPlace97(i){return fishPlaces32.findIndex(p=>p.fish.includes(i))}
function marketFishPrice97(i,h=marketHour97()){let base=fishDefs12[i]?.[2]||0,place=marketFishPlace97(i);return place<0?base:marketApply97(base,'fish',place,h)}
function marketItemGroup97(id){let [type,key]=id.split('_'),i=Number(key);if(type==='crop')return ['crop',i];if(type==='fruit')return ['fruit',i];if(type==='fish'){let p=marketFishPlace97(i);return p<0?null:['fish',p]}if(['egg','milk','pork'].includes(type))return ['animal',['egg','milk','pork'].indexOf(type)];if(type==='rare')return ['animal',i];return null}
function marketItemPrice97(id,base,grade,h=marketHour97()){if(base===null)return null;let g=marketItemGroup97(id);if(!g)return base;if(g[0]==='crop')return marketPrice96(g[1],h)*mult[grade];return marketApply97(base,g[0],g[1],h)}
function marketClock96(){let n=Math.ceil((marketHour96-now()%marketHour96)/1000);return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function marketGroups97(h=marketHour97(),items=invItems27(h)){let groups=[];const add=(cat,i,name,art,locked=false)=>groups.push({cat,i,name,art,locked,rate:marketRate97(cat,i,h)});crops.forEach((a,i)=>add('crop',i,a[0],a[6],level()<a[4]));['卵','牛乳','豚肉'].forEach((n,i)=>{add('animal',i,n,['egg','milk','pork17'][i]);for(let a of items){let lc=marketLivestock168(a.id);if(!lc||lc.family!==i)continue;groups.push({cat:'animal',i:100+i*100+lc.breed,name:a.name,art:a.art,locked:false,rate:marketRate97('animal',i,h),productId:a.id,family:i,lc:true})}});fruit10.forEach((a,i)=>add('fruit',i,a[1],'fruit'+i,!a[7]&&level()<a[6]));fishPlaces32.forEach((p,i)=>add('fish',i,p.name,'fish12_'+p.fish[0],fishLevel32()<p.lv));return groups}
function marketRanking97(groups){return groups.filter(a=>a.rate>100).slice().sort((a,b)=>b.rate-a.rate||a.cat.localeCompare(b.cat)||a.i-b.i).slice(0,5)}
function marketRateText97(v){return (v>100?'+':'')+(v-100)+'%'}
function marketStatus97(a){let r=marketRanges97[a.cat];return a.rate===r[3]?'暴騰中！':a.rate===r[2]?'暴落中！':a.rate>100?'売り時':a.rate<100?'下落中':'通常'}
function marketRow97(a,rank=0){return '<div class="marketRow97">'+(rank?'<b class="marketPlace97">'+rank+'</b>':'')+icon(a.art)+'<div class="marketRowName97"><b>'+a.name+'</b><small>'+marketStatus97(a)+(a.locked?' ｜ Lv未達成':'')+(rank?' ｜ '+marketTabs97.find(t=>t[0]===a.cat)[1]:'')+'</small></div><div class="marketRate97 '+(a.rate>100?'marketUp96':a.rate<100?'marketDown96':'')+'"><strong>'+a.rate+'%</strong><small>'+marketRateText97(a.rate)+'</small></div></div>'}
function marketTabsHtml97(active,attr){return '<div class="marketTabs97">'+marketTabs97.map(([k,n])=>'<button type="button" '+attr+'="'+k+'" aria-pressed="'+(k===active)+'" class="'+(k===active?'chosen96':'')+'">'+n+'</button>').join('')+'</div>'}
function marketCatalog97(){let items=invItems27().filter(a=>a.cat===marketCatalogTab97&&(a.cat!=='animal'||a.sub!=='wool')&&(a.cat!=='fish'||a.sub==='fish'));return marketTabsHtml97(marketCatalogTab97,'data-market-catalog97')+'<p>相場変動前の1個あたりの価格です。</p>'+items.map(a=>'<div class="marketCatalogRow97">'+icon(a.art)+'<div><b>'+a.name+'</b><small>'+a.parts.map(p=>p.label+' '+fmt(p.basePrice)+' G').join('　')+'</small></div></div>').join('')}
function marketTick96(){let h=marketHour97();if(panel==='market'){if(h!==marketPaintedHour96)marketRender96();else{let c=document.getElementById('marketClock96');if(c)c.textContent=marketClock96()}}if(h!==marketStockHour96){marketStockHour96=h;if(['stock','inventory','fishShip35'].includes(panel))render()}}

/* 1.63: market and warehouse share the same inventory quote and transaction. */
let marketOwned163=true,marketFocus163='',marketQuoteHour163=-1,invQuoteHour163=-1,marketMessage163='';
function marketKey163(a){return a.cat+':'+a.i}
function marketEligible163(a){return !!marketItemGroup97(a.id)&&a.parts.some(p=>p.price!==null)}
function marketLivestock168(id){let m=/^(egg|milk|pork)_(\d+)$/.exec(id);if(!m||Number(m[2])<8)return null;return {family:['egg','milk','pork'].indexOf(m[1]),breed:Number(m[2])}}
function marketGroupItems163(a,items){return items.filter(item=>{if(a.productId)return item.id===a.productId;let g=marketItemGroup97(item.id);return g&&g[0]===a.cat&&g[1]===a.i&&!(a.cat==='animal'&&marketLivestock168(item.id))})}
// One ranking entry per animal price family, preferring a product actually in stock.
function marketRankGroups168(groups,items){let ordinary=groups.filter(a=>!a.lc);return ordinary.map(a=>{if(a.cat!=='animal'||marketStockSummary163(marketGroupItems163(a,items)).count>0)return a;let owned=groups.filter(g=>g.lc&&g.family===a.i).map(g=>({g,v:marketStockSummary163(marketGroupItems163(g,items))})).filter(o=>o.v.count>0).sort((x,y)=>y.v.total-x.v.total||x.g.i-y.g.i);return owned[0]?.g||a})}
function marketStockSummary163(items){return items.reduce((v,a)=>{for(const p of a.parts){if(p.price===null)continue;let n=p.count();v.count+=n;v.total+=Math.round(n*p.price)}return v},{count:0,total:0})}
function marketBaseUnit163(a,items,h){if(a.cat==='fish')return '魚種別の単価';let base=items.find(i=>i.id===(a.cat==='animal'?['egg','milk','pork'][a.i]+'_0':a.cat+'_'+a.i))?.parts[0]?.price;return Number.isFinite(base)?'通常品 '+fmt(Math.round(base))+' G / 個':''}
function marketButton163(t,attr,disabled=false){return '<button type="button" '+attr+(disabled?' disabled':'')+'>'+t+'</button>'}

/* 1.64: one compact sale form per market group. */
let marketChoices164=new Map(),marketSoldGroup164='';
function marketGroupRow163(a,items,rank=0,h=marketQuoteHour163){
 let key=marketKey163(a),v=marketStockSummary163(items),open=!rank&&marketFocus163===key;
 return '<button type="button" class="marketRow97 marketTradeRow163'+(open?' expanded163':'')+'" data-market-group163="'+key+'" '+(!rank?'aria-expanded="'+open+'"':'')+'>'+(rank?'<b class="marketPlace97">'+rank+'</b>':'')+icon(a.art)+'<div class="marketRowName97"><b>'+a.name+(a.lc?' <span class="marketLC168">LC家畜</span>':'')+'</b><small>'+marketStatus97(a)+(a.locked?' ｜ Lv未達成':'')+'</small><small class="marketOwnedText163">'+(v.count?'所持 '+fmt(v.count)+'個':'所持なし')+'</small></div><div class="marketRate97 marketRate164"><strong class="'+(a.rate>100?'marketUp96':a.rate<100?'marketDown96':'')+'">'+a.rate+'%</strong><span class="marketAction164'+(v.count?'':' noStock164')+'">'+(v.count?'売却する ›':rank?'相場へ ›':'在庫なし')+'</span></div></button>'
}
function marketParts164(items){return items.flatMap(a=>a.parts.map((p,i)=>({a,p,i,key:a.id+':'+i,n:p.count()}))).filter(d=>d.n>0&&Number.isFinite(d.p.price)&&d.p.price>=0)}

/* 1.65: functional bottom sale panel; no decorative bitmap UI. */
function marketMin165(n){return Math.min(1,n)}
function marketClamp165(q,n){return Math.min(n,Math.max(marketMin165(n),Math.floor(Number(q))||marketMin165(n)))}
function marketChoice165(group,parts){let old=marketChoices164.get(group)||{},part=parts.find(d=>d.key===old.part)||parts[0];if(!part)return null;return {part,qty:marketClamp165(old.part===part.key?(old.qty==='all'?part.n:old.qty):10,part.n)}}
function marketTotals165(part,q){return {base:Math.round(part.p.basePrice*q),sale:Math.round(part.p.price*q)}}
function marketDifference169(t){let d=t.sale-t.base;return {tone:d>0?'gain':d<0?'loss':'even',label:d>0?'＋'+fmt(d)+' G お得！':d<0?'−'+fmt(-d)+' G 安い':'定価と同額'}}
function marketRangeFill169(q,n){return n>1?Math.max(0,Math.min(100,(q-1)/(n-1)*100)):100}
function marketClose165(){marketFocus163='';document.getElementById('marketOverlay165')?.remove()}
function marketPanel165(el,group,items,h){
 document.getElementById('marketOverlay165')?.remove();
 if(panel!=='market'||!group)return;
 let parts=marketParts164(items),choice=marketChoice165(marketFocus163,parts),key=marketFocus163,rate=group.rate;
 let overlay=document.createElement('div');overlay.id='marketOverlay165';overlay.className='marketOverlay165';
 let msg=marketSoldGroup164===key&&marketMessage163?'<div class="marketInlineMessage164" role="status">'+marketMessage163+'</div>':'';
 let head='<header class="marketPanelHead165">'+icon(group.art)+'<div><b>'+group.name+'</b><small>'+marketStatus97(group)+'</small></div><strong class="'+(rate>100?'marketUp96':rate<100?'marketDown96':'')+'">'+rate+'%</strong><button type="button" data-market-close165 aria-label="売却画面を閉じる">×</button></header>';
 let multi=new Set(parts.map(d=>d.a.id)).size>1;
 let body=choice?'<div class="marketParts165'+(multi?' multiple165':'')+'">'+parts.map(d=>'<button type="button" data-market-part165="'+d.key+'" aria-pressed="false">'+(multi?'<span class="marketPartName165">'+d.a.name+'</span>':'')+'<span><b>'+d.p.label+'</b> <span>'+fmt(d.n)+'個</span></span></button>').join('')+'</div><div class="marketControls165"><div class="marketQuantity165"><div class="marketQtyTop166"><small>売却数</small><div class="marketStepper165"><button type="button" data-market-step165="-1" aria-label="1個減らす">−</button><input type="range" min="'+marketMin165(choice.part.n)+'" max="'+choice.part.n+'" step="1" value="'+choice.qty+'" data-market-range165 aria-label="売却数"><button type="button" data-market-step165="1" aria-label="1個増やす">＋</button><output data-market-count165></output></div></div><div class="marketPresets165">'+['10','50','100','all'].map(q=>'<button type="button" data-market-qty165="'+q+'">'+(q==='all'?'全部':q)+'</button>').join('')+'</div><div class="marketCompare165"><small class="marketBaseLabel169">定価</small><small class="marketActualLabel169">売却額（'+rate+'%）</small><b data-market-base165></b><span class="marketArrow169" aria-hidden="true">→</span><strong data-market-actual165></strong><small class="marketDifference169" data-market-difference169></small></div></div><button type="button" class="marketSell165" data-market-sell165><span class="marketSellMark169" aria-hidden="true"></span><span>売却する</span></button></div>':'<div class="marketTradeEmpty163">売却できる在庫がありません。</div>';
 overlay.innerHTML='<section class="marketPanel165" role="dialog" aria-modal="true" aria-label="市場で売却">'+head+msg+body+'</section>';
 el.parentElement.appendChild(overlay);
 const close=()=>{marketClose165();marketRender96()};
 overlay.querySelector('[data-market-close165]').onclick=close;overlay.onclick=e=>{if(e.target===overlay)close()};
 if(!choice)return;
 let part=choice.part,qty=choice.qty,range=overlay.querySelector('[data-market-range165]');
 function paint(){
  qty=marketClamp165(qty,part.n);marketChoices164.set(key,{part:part.key,qty});
  overlay.querySelectorAll('[data-market-part165]').forEach(b=>{let on=b.dataset.marketPart165===part.key;b.classList.toggle('chosen165',on);b.setAttribute('aria-pressed',String(on))});
  overlay.querySelectorAll('[data-market-qty165]').forEach(b=>{let q=b.dataset.marketQty165,n=q==='all'?part.n:Number(q),on=qty===n&&(q==='all'||n<part.n);b.disabled=q!=='all'&&n>=part.n;b.classList.toggle('chosen165',on);b.setAttribute('aria-pressed',String(on))});
  range.min=String(marketMin165(part.n));range.max=String(part.n);range.step='1';range.value=String(qty);range.disabled=part.n<=1;range.setAttribute('aria-valuetext',fmt(qty)+'個 / '+fmt(part.n)+'個');range.style.setProperty('--market-fill169',marketRangeFill169(qty,part.n)+'%');
  overlay.querySelectorAll('[data-market-step165]').forEach(b=>b.disabled=Number(b.dataset.marketStep165)<0?qty<=marketMin165(part.n):qty>=part.n);
  overlay.querySelector('[data-market-count165]').textContent=fmt(qty)+'個';
  let t=marketTotals165(part,qty);overlay.querySelector('[data-market-base165]').textContent=fmt(t.base)+' G';overlay.querySelector('[data-market-actual165]').textContent=fmt(t.sale)+' G';let diff=marketDifference169(t),delta=overlay.querySelector('[data-market-difference169]');delta.textContent=diff.label;delta.dataset.tone=diff.tone;overlay.querySelector('[data-market-sell165]').setAttribute('aria-label',fmt(qty)+'個を '+fmt(t.sale)+' G で売却する');
 }
 overlay.querySelectorAll('[data-market-part165]').forEach(b=>b.onclick=()=>{let d=parts.find(d=>d.key===b.dataset.marketPart165);if(d){part=d;paint()}});
 overlay.querySelectorAll('[data-market-qty165]').forEach(b=>b.onclick=()=>{qty=b.dataset.marketQty165==='all'?part.n:Number(b.dataset.marketQty165);paint()});
 overlay.querySelectorAll('[data-market-step165]').forEach(b=>b.onclick=()=>{qty+=Number(b.dataset.marketStep165);paint()});
 range.oninput=()=>{qty=Number(range.value);paint()};
 overlay.querySelector('[data-market-sell165]').onclick=()=>{marketSoldGroup164=key;let amount=qty===part.n?'all':String(qty);marketSellShared163(part.a.id,part.i,amount,h,'market')};
 paint();
}
function marketSellShared163(id,idx,amount,hour,source,ask=confirm){if(panel!==source||!['market','stock'].includes(source)||!Number.isInteger(idx)||!(source==='market'?(amount==='all'||/^[1-9]\d*$/.test(amount)&&Number.isSafeInteger(Number(amount))):['1','10','all'].includes(amount)))return false;let h=marketHour97();if(hour!==h){render();if(source==='market'){marketMessage163='相場が更新されました。新しい価格を確認してください。';marketRender96()}else note('相場が更新されました。新しい価格を確認してください');return false}let item=invItems27(h).find(a=>a.id===id&&(source==='market'?marketEligible163(a):invMatches27(a))),p=item?.parts[idx];if(!p||!Number.isFinite(p.price)||p.price<0)return false;let n=p.count(),q=amount==='all'?n:Number(amount);if(!Number.isInteger(q)||q<=0||q>n)return false;let g=Math.round(q*p.price);if(source==='market'&&amount==='all'&&(p.label==='LR'||item.special)&&!ask(item.name+' '+p.label+' を全部売却しますか？\n'+fmt(q)+'個 / '+fmt(g)+' G'))return false;if(p.count()<q)return false;if(marketHour97()!==h){marketMessage163='相場が更新されました。新しい価格を確認してください。';render();return false}p.take(q);s.coins+=g;extra10().earned+=g;let msg=item.name+' ×'+fmt(q)+' を出荷 '+fmt(g)+' G';if(source==='market')marketMessage163=msg;update(msg);return true}
function marketRender96(){
 let h=marketHour97(),items=invItems27(h).filter(marketEligible163),groups=marketGroups97(h,items),top=marketRanking97(marketRankGroups168(groups,items)),list=groups.filter(a=>a.cat===marketTab97),owned=list.filter(a=>marketStockSummary163(marketGroupItems163(a,items)).count>0),shown=marketOwned163?list.filter(a=>owned.includes(a)||marketKey163(a)===marketFocus163):list;
 let body='<div class="market96"><div class="marketHeader96" role="img" aria-label="FARM MARKET 農園市場"></div><div class="marketPaper96"><div class="marketNext96">次の相場更新まで <b id="marketClock96">'+marketClock96()+'</b><small>毎時00分・日本時間</small></div><div class="marketWallet163">'+icon('coin')+'<span>所持金</span><strong>'+fmt(s.coins)+' G</strong></div>'+(marketMessage163?'<div class="marketMessage163" role="status">'+marketMessage163+'</div>':'')+'<div class="marketIntro164"><b>相場を見ながら食材を売却</b><small>「売却する」から数量を選ぶだけ。倉庫への移動は不要です。</small></div><div class="marketRanking97"><h3>売り時ランキング TOP 5</h3><small>売り時の食材はここから直接売却できます</small>'+(top.length?top.map((a,i)=>marketGroupRow163(a,marketGroupItems163(a,items),i+1,h)).join(''):'<p>現在、上昇中の商品はありません。</p>')+'</div>'+marketTabsHtml97(marketTab97,'data-market-tab97')+'<div class="marketFilters163">'+marketButton163('所持品のみ','data-market-owned163="yes" aria-pressed="'+marketOwned163+'" class="'+(marketOwned163?'chosen96':'')+'"')+marketButton163('全種類','data-market-owned163="no" aria-pressed="'+!marketOwned163+'" class="'+(!marketOwned163?'chosen96':'')+'"')+'</div><div class="marketHint96"><b>食材の売却</b><span>相場は1時間ごとに更新</span></div><div class="marketList97">'+(shown.length?shown.map(a=>{let group=marketGroupItems163(a,items);return '<section class="marketTradeGroup163" id="market-group-'+a.cat+'-'+a.i+'">'+marketGroupRow163(a,group,0,h)+'</section>'}).join(''):'<div class="marketTradeEmpty163">所持品がありません。「全種類」で相場を確認できます。</div>')+'</div><p class="marketNote96">相場は倉庫・出荷と共通です。「売却する」を押して品質と数量を選べます。魚は釣り場ごと、畜産物は卵・牛乳・豚肉ごとの共通相場です。LC家畜の生産物は個別に表示され、売却するとGを獲得します。拾い物・羊毛・料理・種は相場対象外です。</p></div></div>';
 marketQuoteHour163=h;marketPaintedHour96=h;screen10('農園市場',body);
 let el=$('sheet');el.querySelectorAll('[data-market-tab97]').forEach(b=>b.onclick=()=>{marketTab97=b.dataset.marketTab97;marketFocus163='';marketMessage163='';marketSoldGroup164='';marketRender96()});
 el.querySelectorAll('[data-market-owned163]').forEach(b=>b.onclick=()=>{marketOwned163=b.dataset.marketOwned163==='yes';marketFocus163='';marketRender96()});
 el.querySelectorAll('[data-market-group163]').forEach(b=>b.onclick=()=>{let key=b.dataset.marketGroup163,rank=!!b.closest('.marketRanking97');if(rank){marketTab97=key.split(':')[0];if(!marketStockSummary163(marketGroupItems163(groups.find(a=>marketKey163(a)===key),items)).count)marketOwned163=false;marketFocus163=key}else marketFocus163=marketFocus163===key?'':key;marketRender96();if(rank){let target=$('market-group-'+key.replace(':','-'));if(target)target.scrollIntoView({block:'nearest'})}});
 let group=groups.find(a=>marketKey163(a)===marketFocus163);marketPanel165(el,group,group?marketGroupItems163(group,items):[],h);
}
