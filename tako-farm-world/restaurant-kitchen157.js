/* FARMELUNE 1.59 — compact restaurant header and cash-based reports. */
const restWalletNavPrior158=restNav117;
restNav117=function(r){return '<div id="restWallet157" class="restWallet157">'+fishWallet142()+'</div>'+restWalletNavPrior158(r)};
function restWalletRefresh157(){let el=$('restWallet157');if(!el)return;let vals=el.querySelectorAll('strong');if(vals[0])vals[0].textContent=fmt(s.coins)+' G';if(vals[1])vals[1].textContent=fmt(testLC49())+' LC'}
/* Keep all actors and the room in the same aspect-ratio box. Never crop the entrance. */
let restFitObserver159=null;
function restFitWidth159(available,width){return Math.min(width,Math.max(140,Math.floor((available-3)*3/4)))}
function restFitRoom159(){let sheet=$('sheet');if(!sheet||sheet.dataset.panel!=='restaurant52'||!sheet.classList.contains('restServiceFit159'))return;let stage=sheet.querySelector('.restStage60');if(!stage)return;let cs=getComputedStyle(sheet),top=stage.getBoundingClientRect().top-sheet.getBoundingClientRect().top+sheet.scrollTop,available=sheet.clientHeight-top-parseFloat(cs.paddingBottom||0)-4,width=sheet.clientWidth-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0);if(width<=0||sheet.clientHeight<=0)return;let fit=restFitWidth159(available,width)+'px';if(stage.style.maxWidth!==fit)stage.style.maxWidth=fit}
const restWalletRenderPrior158=restaurantRender52;
restaurantRender52=function(){if(restFitObserver159)restFitObserver159.disconnect();restWalletRenderPrior158();let sheet=$('sheet'),wallet=$('restWallet157');if(!sheet)return;let stage=sheet.querySelector('.restStage60');sheet.classList.toggle('restServiceFit159',!!stage);if(wallet){let title=sheet.querySelector(':scope > h2'),close=sheet.querySelector(':scope > .close'),status=sheet.querySelector(':scope > .restTop60');if(title&&close){let header=document.createElement('div');header.className='restStickyHead157';let row=document.createElement('div');row.className='restStickyTitle157';sheet.insertBefore(header,close);row.append(title);if(status)row.append(status);row.append(close);header.append(row,wallet)}}if(stage){restFitRoom159();if(typeof ResizeObserver==='function'){restFitObserver159=new ResizeObserver(restFitRoom159);for(let e of [sheet,sheet.querySelector('.restStickyHead157'),sheet.querySelector('.restNav117'),$('restManagement67'),sheet.querySelector('.restServiceBar117'),$('restTutorial64')])if(e)restFitObserver159.observe(e)}}};
if(typeof window!=='undefined'){window.addEventListener('resize',restFitRoom159);window.visualViewport?.addEventListener('resize',restFitRoom159)}
/* Separate actual G receipts from the value of self-produced ingredients.
   Old reference-cost counters remain unchanged for price balancing and compatibility. */
function restNewFood159(complete=true){return {value:0,units:0,dishes:0,complete}}
const restStatePrior159=restState60;
restState60=function(){let r=restStatePrior159();if(!r.dayFood159||r.dayFood159.day!==r.day){r.dayFood159={...restNewFood159(!r.dayServed&&!r.daySales&&!(r.session67&&!r.session67.food159)),day:r.day}}return r};
const restSessionStartPrior159=restSessionStart67;
restSessionStart67=function(r){let t=restSessionStartPrior159(r);t.food159=restNewFood159();return t};
function restAddFood159(f,d){if(!f||!d)return;let a=restBy60(d.id);if(!a||!Array.isArray(a[4])||!Number.isFinite(d.cost)||d.cost<0){f.complete=false;return}f.value+=d.cost;f.units+=a[4].length;f.dishes++}
const restChargePrior159=restChargePrep69;
restChargePrep69=function(r,g){let d=g.prepared69||g.cookedDish69||g.readyDish61;if(d){restAddFood159(r.session67?.food159,d);restAddFood159(r.dayFood159,d)}return restChargePrior159(r,g)};
function restCashNet159(sales,tips,wages){return (Number(sales)||0)+(Number(tips)||0)-(Number(wages)||0)}
function restSigned159(n){return (n>=0?'+':'')+fmt(n)+' G'}
function restReportRow159(label,value){return '<div class="restReportRow60"><span>'+label+'</span><b>'+value+'</b></div>'}
function restFoodReport159(f,net){let h='<section class="restFoodReport159"><h4>食材利用レポート <small>参考情報</small></h4>';if(!f||!f.complete)return h+'<p>旧記録または集計途中のため、正確な食材換算額は未集計です。獲得金額には影響しません。</p></section>';let diff=net-f.value;return h+restReportRow159('提供した料理',fmt(f.dishes)+'皿')+restReportRow159('自家生産・調達食材',fmt(f.units)+'個')+restReportRow159('使用食材の出荷換算額',fmt(f.value)+' G')+restReportRow159('直接出荷との参考差額',restSigned159(diff))+'<p>出荷換算額は仕込み時の市場価格です。提供済みの料理だけを集計し、未販売の作り置きは含みません。実際の支出ではありません。</p></section>'}
const restSessionReportPrior159=restSessionReport67;
restSessionReport67=function(t){let h=restSessionReportPrior159(t);if(!t)return h;let net=restCashNet159(t.sales,t.tips,t.wages);h=h.replace(/<div class="restReportRow60"><span>食材参考原価<\/span><b>[^<]*<\/b><\/div>/,'');h=h.replace(/(<div class="restProfit67"><small>)利益（原価控除後）(<\/small><strong>)[^<]*(<\/strong>)/,(_,a,b,c)=>a+'今回の獲得金額'+b+restSigned159(net)+c);let end=h.indexOf('</div>',h.indexOf('<div class="restProfit67">'));if(end>=0)h=h.slice(0,end+6)+restFoodReport159(t.food159,net)+h.slice(end+6);return h};
const restReportPrior159=restReport60;
restReport60=function(r){let h=restReportPrior159(r),net=restCashNet159(r.daySales,r.dayTips,r.dayWages);h=h.replace(/<div class="restReportRow60"><span>食材の参考原価<\/span><b>[^<]*<\/b><\/div>/,'');h=h.replace(/<div class="restReportRow60"><span>営業利益（原価控除後）<\/span><b>[^<]*<\/b><\/div>/,'<div class="restProfit67"><small>本日の獲得金額</small><strong>'+restSigned159(net)+'</strong></div>');return h.replace('<p>食材原価は参考値で、所持Gから二重に引きません。</p>',restFoodReport159(r.dayFood159,net)+'<p>獲得金額＝料理売上＋チップ−スタッフ給与。種・家畜・釣り道具などの購入費は農園側の支出です。</p>')};
