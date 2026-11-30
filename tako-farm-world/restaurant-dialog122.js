
/* FARMELUNE 1.13: paused, persistent guest conversations. */
const restHintResponses113=[
 {label:'わあ、ぜひ作ってみます！ 教えてくれてありがとう！',delta:8,reply:'ふふ、喜んでもらえてうれしいな。今度食べに来るね！'},
 {label:'なるほど、参考にします。',delta:2,reply:'うん、気が向いたら試してみてね。'},
 {label:'そうですか。今はちょっと忙しいので…。',delta:-5,reply:'あっ、ごめんね。お仕事の邪魔をしちゃったかな…。'}
];
function restHintQueue113(r){if(!Array.isArray(r.hintQueue113))r.hintQueue113=[];return r.hintQueue113}
function restQueueHint113(r,g,rng=Math.random){
 if(!restVisible122())return false;
 let q=restHintQueue113(r);if(g.hintGiven113||q.some(v=>v.uid===g.uid))return false;
 let reserved=new Set(q.map(v=>v.id)),list=restRecipes60.filter(a=>a[6]==='hidden'&&restUnlocked67(a,r)&&!restKnown60(a,r)&&!r.hints.includes(a[0])&&!reserved.has(a[0]));
 if(!list.length)return false;
 let fav=list.filter(a=>a[2]===restGuestDef60(g.id).pref);if(fav.length)list=fav;
 let hint=list[Math.floor(rng()*list.length)];if(!hint)return false;
 let evt={uid:g.uid,guest:g.id,id:hint[0],stage:'talk',choice:null,delta:0,at:r.clock};
 q.push(evt);g.hintGiven113=true;g.hintPending113=true;return true
}
function restHintAnswer113(r,evt,index){
 if(restHintQueue113(r)[0]!==evt||evt.stage!=='talk'||!Number.isInteger(index)||!restHintResponses113[index])return false;
 let opt=restHintResponses113[index],before=Number(r.aff[evt.guest])||0;
 r.aff[evt.guest]=restClamp60(before+opt.delta);evt.delta=r.aff[evt.guest]-before;evt.aff=r.aff[evt.guest];evt.choice=index;evt.stage='reply';
 if(!r.hints.includes(evt.id)){r.hints.push(evt.id);r.dayHints++;r.lastHint=evt.id}
 return true
}
function restHintEnd113(r,evt){
 let q=restHintQueue113(r);if(q[0]!==evt||evt.stage!=='reply')return false;
 let g=r.guests.find(v=>v.uid===evt.uid);if(g){delete g.hintPending113;delete g.speech69;delete g.shareReply69}
 q.shift();return true
}
let restHintViewKey113='',restHintTimer113=null,restHintTyping113=null,restHintLead113='',restHintReady113=false,restHintSegments117=[];
function restHintTextPlain113(id){return restHintText60(id).replace(/<[^>]*>/g,'')}
function restHintSegmentsFor117(id){return [{text:'そうそう、ちょっと聞いてくれる？ ',important:false},...restHintText60(id).split(/(<em>[^<]*<\/em>)/g).filter(Boolean).map(v=>({text:v.replace(/<\/?em>/g,''),important:v.startsWith('<em>')}))]}
function restHintPaint117(box,count){let frag=document.createDocumentFragment();for(let seg of restHintSegments117){if(count<=0)break;let chars=Array.from(seg.text),part=chars.slice(0,count).join('');if(seg.important){let mark=document.createElement('span');mark.className='restHintImportant117';mark.textContent=part;frag.appendChild(mark)}else frag.appendChild(document.createTextNode(part));count-=chars.length}box.replaceChildren(frag)}
function restHintCloseUI113(){clearTimeout(restHintTimer113);clearInterval(restHintTyping113);restHintTimer113=null;restHintTyping113=null;restHintViewKey113='';restHintLead113='';restHintReady113=false;let el=$('restHintDialog113');if(el)el.hidden=true}
function restHintFinishTyping113(){
 clearInterval(restHintTyping113);restHintTyping113=null;let box=$('restHintLine113'),actions=$('restHintActions113');if(!box||!actions)return;
 restHintPaint117(box,Infinity);actions.hidden=false;restHintReady113=true;let tap=$('restHintSkip113');if(tap)tap.hidden=true
}
function restHintStartTyping113(line,segments=[{text:line,important:false}]){
 clearInterval(restHintTyping113);restHintLead113=line;restHintSegments117=segments;restHintReady113=false;let box=$('restHintLine113');if(!box)return;
 let chars=Array.from(line),i=0;box.textContent='';
 restHintTyping113=setInterval(()=>{let el=$('restHintDialog113');if(!el||el.hidden){clearInterval(restHintTyping113);restHintTyping113=null;return}i++;restHintPaint117(box,i);if(i>=chars.length)restHintFinishTyping113()},42);
 if(!chars.length)restHintFinishTyping113()
}
function restHintRender113(r,evt){
 if(!restVisible122())return;
 let el=$('restHintDialog113');if(!el){el=document.createElement('div');el.id='restHintDialog113';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','お客様との会話');el.addEventListener('click',ev=>{
  let btn=ev.target.closest('[data-hint113]');if(!btn)return;let r=restState60(),current=restHintQueue113(r)[0];if(!current)return;let act=btn.dataset.hint113;
  if(act==='skip'){restHintFinishTyping113();return}
  if(!restHintReady113)return;
  if(act==='end'){if(restHintEnd113(r,current)){save();stats();restHintCloseUI113();if(panel==='restaurant52')render();restHintRefresh113(r)}return}
  if(restHintAnswer113(r,current,Number(act))){save();stats();restHintRender113(r,current)}
 });$('app').appendChild(el)}
 let key=evt.uid+':'+evt.id+':'+evt.stage;if(restHintViewKey113===key&&!el.hidden)return;
 restHintViewKey113=key;let def=restGuestDef60(evt.guest),reply=evt.stage==='reply',opt=restHintResponses113[evt.choice],line=reply?opt?.reply||'また来るね！':'そうそう、ちょっと聞いてくれる？ '+restHintTextPlain113(evt.id);
 let actions=reply?'<div class="restHintResult113"><b>ヒント No.'+String(r.hints.indexOf(evt.id)+1).padStart(3,'0')+' をメモに追加</b><span class="'+(evt.delta<0?'down113':'up113')+'">'+restEsc67(def.name)+'の好感度 '+(evt.delta>=0?'+':'')+evt.delta+'　現在 '+evt.aff+'/100</span></div><button data-hint113="end">会話を終える</button>':restHintResponses113.map((v,i)=>'<button data-hint113="'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+restEsc67(v.label)+'</button>').join('');
 el.innerHTML='<section class="restHintScene113"><div class="restHintTop113"><span>💡 RECIPE TALK</span><small>Ⅱ 営業時間停止中</small></div><div class="restHintPortrait113">'+restSprite60(evt.guest)+'</div><div class="restHintName113">'+restEsc67(def.name)+'<small>好感度 '+(r.aff[evt.guest]||0)+'/100</small></div><div class="restHintDialogue113"><p id="restHintLine113" aria-live="off"></p><button id="restHintSkip113" data-hint113="skip">▼ 全文表示</button></div><div id="restHintActions113" hidden>'+(reply?'':'<small>なんて返事をしますか？</small>')+actions+'</div></section>';
 el.hidden=false;restHintStartTyping113(line,reply?[{text:line,important:false}]:restHintSegmentsFor117(evt.id))
}
function restHintRefresh113(r){
 if(!restVisible122()){restHintCloseUI113();restDiscardHints122(r);return false}
 let evt=restHintQueue113(r)[0];if(!evt){if(restHintViewKey113||restHintTimer113)restHintCloseUI113();return false}
 if(document.hidden)return true;
 let vip=$('restVip112');if(vip)vip.hidden=true;
 if(restHintViewKey113){restHintRender113(r,evt);return true}
 if(restHintTimer113)return true;
 if(panel==='restaurant52'&&restTab60==='service'&&$('restActors60'))restPaint60(r);
 // The bulb is visible before opening the full-screen dialogue; clock is already frozen.
 restHintTimer113=setTimeout(()=>{restHintTimer113=null;let r=restState60(),next=restHintQueue113(r)[0];if(next&&restVisible122())restHintRender113(r,next)},650);
 return true
}
const restTickBefore113=restTick60;
restTick60=function(){
 let r=restState60();if(restHintRefresh113(r))return;
 restTickBefore113();
 r=restState60();if(restHintQueue113(r).length){save();restHintRefresh113(r)}
};
