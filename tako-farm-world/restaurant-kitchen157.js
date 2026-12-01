/* FARMELUNE 1.58: restore the original preparation and memo screens; retain the fixed currency wallet. */
const restWalletNavPrior158=restNav117;
restNav117=function(r){return '<div id="restWallet157" class="restWallet157">'+fishWallet142()+'</div>'+restWalletNavPrior158(r)};
function restWalletRefresh157(){let el=$('restWallet157');if(!el)return;let vals=el.querySelectorAll('strong');if(vals[0])vals[0].textContent=fmt(s.coins)+' G';if(vals[1])vals[1].textContent=fmt(testLC49())+' LC'}
const restWalletRenderPrior158=restaurantRender52;
restaurantRender52=function(){restWalletRenderPrior158();let sheet=$('sheet'),wallet=$('restWallet157');if(wallet&&sheet){let title=sheet.querySelector(':scope > h2'),close=sheet.querySelector(':scope > .close');if(title&&close){let header=document.createElement('div');header.className='restStickyHead157';let row=document.createElement('div');row.className='restStickyTitle157';sheet.insertBefore(header,close);row.append(title,close);header.append(row,wallet)}}};
