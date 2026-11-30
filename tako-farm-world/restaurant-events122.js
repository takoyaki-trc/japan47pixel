/* Restaurant UI scope: only foreground restaurant can display customer events. */
function restVisible122(){return panel==='restaurant52'&&!document.hidden&&$('sheet')?.hidden===false}
function restDiscardHints122(r){let q=restHintQueue113(r);if(!q.length)return false;for(let g of r.guests){if(q.some(v=>v.uid===g.uid)){delete g.hintPending113;delete g.shareReply69;delete g.speech69}}q.length=0;save();return true}
function restPendingReport122(r){if(!restVisible122()||!r.pendingReport110||r.lastSession67?.reportId110!==r.pendingReport110)return false;let el=$('restSceneOverlay67');if(!el||el.hidden||!el.classList.contains('closing67')){restHintCloseUI113();let vip=$('restVip112');if(vip)vip.hidden=true;restModalClose61();restShowScene67('close',r)}return true}
function restLeaveView122(){restHideScene67();restHintCloseUI113();restModalClose61();let vip=$('restVip112');if(vip)vip.hidden=true;restDiscardHints122(restState60());if(restBeamFrame120){cancelAnimationFrame(restBeamFrame120);restBeamFrame120=0}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&panel==='restaurant52')restLeaveView122();else if(restVisible122())restPendingReport122(restState60())});
