
/* FARMELUNE 1.08 menu book, separate normal/creative slots */
let bookEdit108=false,bookPicker108=null,bookSearch108='',bookCat108='all',bookPage108=1,bookDecor108=false,bookHold108=0,bookSuppress108=0;
const bookClosed108=r=>!r.open&&!r.closing67;
const bookList108=(r,k)=>k==='creative'?creativeState70(r).menu.slice():r.menu67.slice();
const bookCap108=(r,k)=>k==='creative'?5:restMenuCap67(r);
function bookSet108(r,k,list){if(k==='creative')creativeState70(r).menu=list;else r.menu67=list}
function bookKnown108(id,r){let a=restBy60(id);return !!a&&restKnown60(a,r)}
function bookAll108(r){return [...new Set([...r.menu67,...creativeState70(r).menu])].filter(id=>bookKnown108(id,r))}
function bookFeature108(r){let all=bookAll108(r);return all.includes(r.feature67)?r.feature67:''}
function bookInit108(r){if(r.bookInit108)return;r.bookInit108=true;if(!r.feature67){let all=bookAll108(r);r.feature67=all.find(id=>restStock69(restBy60(id),r)>0)||all[0]||''}}
function bookChange108(r,k,old,id){
 if(!bookClosed108(r)||!['normal','creative'].includes(k))return false;
 let a=restBy60(id);if(!a||!restKnown60(a,r)||creativeBy70.has(id)!==(k==='creative'))return false;
 let list=bookList108(r,k),i=list.indexOf(old);
 if(list.includes(id)||old&&i<0||!old&&list.length>=bookCap108(r,k))return false;
 if(old){list[i]=id;if(r.feature67===old)r.feature67=''}else list.push(id);
 bookSet108(r,k,list);return true
}
function bookRemove108(r,k,id){if(!bookClosed108(r)||!['normal','creative'].includes(k))return false;let list=bookList108(r,k);if(!list.includes(id))return false;bookSet108(r,k,list.filter(v=>v!==id));if(r.feature67===id)r.feature67='';return true}
function bookMove108(r,k,id,delta){if(!bookClosed108(r)||!['normal','creative'].includes(k)||![-1,1].includes(delta))return false;let list=bookList108(r,k),i=list.indexOf(id),j=i+delta;if(i<0||j<0||j>=list.length)return false;[list[i],list[j]]=[list[j],list[i]];bookSet108(r,k,list);return true}
function bookChooseFeature108(r,id){if(!bookClosed108(r)||id&&!bookAll108(r).includes(id))return false;r.feature67=id;return true}
function bookBtn108(label,action,cls='',disabled=false){return '<button type="button" class="bookBtn108 '+cls+'" data-a="v10'+action+'"'+(disabled?' disabled':'')+'>'+label+'</button>'}
function bookItem108(a,r,k,hero=false){
 let id=a[0],known=bookKnown108(id,r),n=known?restStock69(a,r):0,stars=known?Math.max(0,Math.min(5,restStars60(id,r))):0,rank=creativeBy70.get(id)?.rank,active=bookEdit108&&bookClosed108(r),label=known?restName67(a,r):'未解放の料理';
 let h='<div class="bookDish108 '+(hero?'heroDish108':'')+(n?'':' sold108')+'"><div class="bookArt108">'+(known?restDishArt68(a):'<span class="bookLock108">?</span>')+'</div><div class="bookText108"><b>'+label+'</b>'+(known?'<small class="bookStars108">'+(rank?rank+'　':'')+'★'.repeat(stars)+'☆'.repeat(5-stars)+'</small><strong>'+fmt(restMenuPrice61(a,r))+' <small>G〜</small></strong><small class="bookStock108">'+(n?'在庫 '+fmt(n)+'皿':'売り切れ')+'</small>':'<small>経営Lv.'+a[8]+'で解放</small>')+'</div></div>';
 if(!active)return h;
 return '<div class="bookEditable108" data-book-id108="'+id+'" data-book-kind108="'+k+'"><button type="button" class="bookHit108" data-a="v10bookSlot108:'+k+':'+id+'">'+h+'</button><small class="bookSwap108">タップして編集・入れ替え</small></div>'
}
function bookHero108(r){
 let id=bookFeature108(r),a=id&&restBy60(id),active=bookEdit108&&bookClosed108(r);
 return '<section class="bookHero108"><div class="bookRibbon108">✦　本日のおすすめ　✦</div><small class="bookHeroSub108">TODAY’S SPECIAL</small>'+(a?bookItem108(a,r,creativeBy70.has(id)?'creative':'normal',true).replace(/data-book-id108="[^"]*" data-book-kind108="[^"]*"/,'').replace(/data-a="v10bookSlot108:[^"]+"/,'data-a="v10bookFeature108"').replace('タップして編集・入れ替え','タップしておすすめを変更'):'<div class="bookEmptyHero108">シェフのおすすめを選びましょう</div>')+(active?bookBtn108(a?'おすすめを変更':'おすすめを選ぶ','bookFeature108','gold108'):!a?'<small>閉店中にメニュー編集から設定できます</small>':'<small class="bookHeroNote108">おすすめの一皿</small>')+'</section>'
}
function bookSection108(r,k){if(k==='creative'&&!restCreativeAllowed121(r))return '<section class="bookSection108 bookCreative108 restBookLock121"><div class="bookSectionTitle108"><small>CHEF’S SPECIAL</small><b>🔒 創作料理</b><small>経営Lv.15で解放</small></div></section>';let list=bookList108(r,k),cap=bookCap108(r,k),active=bookEdit108&&bookClosed108(r),creative=k==='creative';return '<section class="bookSection108 '+(creative?'bookCreative108':'')+'"><div class="bookSectionTitle108"><small>'+ (creative?'CHEF’S SPECIAL':'GRAND MENU')+'</small><b>'+(creative?'創作料理':'お品書き')+'</b><small>'+list.length+' / '+cap+' 品'+(creative?' ・ 専用枠':'')+'</small></div><div class="bookGrid108">'+list.map(id=>{let a=restBy60(id);return a?bookItem108(a,r,k):''}).join('')+(!list.length?'<p class="bookEmpty108">まだ料理が登録されていません</p>':'')+'</div>'+(active&&list.length<cap?bookBtn108('＋ 料理を追加','bookAdd108:'+k,'add108'):'')+'</section>'}
function bookOptions108(r,p){
 let list=p.kind==='feature'?bookAll108(r).map(restBy60):restEntries107(r).filter(a=>creativeBy70.has(a[0])===(p.kind==='creative')&&bookKnown108(a[0],r)&&!bookList108(r,p.kind).includes(a[0]));
 let q=bookSearch108.trim().toLowerCase();return list.filter(a=>a&&(bookCat108==='all'||restCategoryOf107(a)===bookCat108)&&(!q||[a[1],r.names67?.[a[0]]||''].some(n=>n.toLowerCase().includes(q)))).sort((a,b)=>Number(restStock69(b,r)>0)-Number(restStock69(a,r)>0)||restStock69(b,r)-restStock69(a,r)||a[1].localeCompare(b[1],'ja'))
}
function bookRows108(r){let p=bookPicker108;if(!p)return '';let all=bookOptions108(r,p),rows=all.slice(0,bookPage108*24);return '<small class="bookCount108">'+all.length+'件 ・ 在庫のある料理を優先</small><div class="bookChoices108">'+rows.map(a=>{let n=restStock69(a,r);return '<button class="bookChoice108" data-a="v10bookSelect108:'+a[0]+'"><span class="bookChoiceArt108">'+restDishArt68(a)+'</span><span><b>'+restName67(a,r)+'</b><small class="'+(n?'in108':'out108')+'">'+(n?'在庫 '+fmt(n)+'皿':'作り置きなし')+'</small></span><strong>'+fmt(restMenuPrice61(a,r))+' G〜</strong></button>'}).join('')+'</div>'+(!rows.length?'<p>選択できる料理がありません。</p>':'')+(rows.length<all.length?bookBtn108('もっと見る','bookMore108'):'')}
function bookPickerHtml108(r){let p=bookPicker108;if(!p||!bookEdit108||!bookClosed108(r))return '';let old=p.old&&restBy60(p.old),list=p.kind==='feature'?[]:bookList108(r,p.kind),i=list.indexOf(p.old),title=p.kind==='feature'?'本日のおすすめを選ぶ':old?'料理を入れ替える':'料理を追加する';
 return '<section class="bookPicker108" id="bookPicker108"><div class="bookPickerHead108"><b>'+title+'</b>'+bookBtn108('×','bookCancel108')+'</div>'+(!restTut64(r).done&&p.kind==='normal'?'<p class="bookGuide123">たこぴ：在庫がある料理を選んで登録するたこ！</p>':'')+(old?'<div class="bookCurrent108">'+restDishArt68(old)+'<div><b>'+restName67(old,r)+'</b><small>現在の掲載料理</small></div></div><div class="bookTools108">'+bookBtn108('価格・料理名','restPrice61:'+p.old)+bookBtn108('外す','bookRemove108','remove108')+bookBtn108('↑ 前へ','bookMove108:-1','',i<=0)+bookBtn108('↓ 後へ','bookMove108:1','',i>=list.length-1)+'</div>':'')+(p.kind==='feature'&&bookFeature108(r)?bookBtn108('おすすめを解除','bookClearFeature108'):'')+'<input type="search" id="bookSearch108" placeholder="料理名から探す" aria-label="料理名検索" value="'+restEsc67(bookSearch108)+'"><div class="bookCats108">'+Object.entries(restCats107).map(([v,n])=>bookBtn108(n,'bookCat108:'+v,bookCat108===v?'selected108':'')).join('')+'</div><div id="bookRows108">'+bookRows108(r)+'</div></section>'
}
function bookResetPicker108(){bookPicker108=null;bookSearch108='';bookCat108='all';bookPage108=1}
function bookOpenPicker108(k,old=''){bookResetPicker108();bookPicker108={kind:k,old}}
restBook67=function(r){
 bookInit108(r);if(!bookClosed108(r)){bookEdit108=false;bookResetPicker108()}
 let active=bookEdit108&&bookClosed108(r),h='<div class="bookCover108"><div class="bookPaper108"><div class="bookTop108">'+(bookClosed108(r)?bookBtn108(active?'✓ 完了':'✎ メニュー編集','bookEdit108','edit108'):'<small>営業中 ・ 閲覧のみ</small>')+'</div><div class="bookBrand108">✦ FARMELUNE RESTAURANT ✦</div><h2>MENU</h2><div class="bookMotto108">農園から食卓へ</div>'+bookHero108(r)+bookSection108(r,'normal')+bookSection108(r,'creative')+'<div class="bookFoot108">✦　FARM TO TABLE　✦</div></div></div>';
 if(active)h='<p class="bookHint108">編集モード：料理をタップして価格変更・入れ替え。長押しで掲載順の操作を表示。</p>'+h;
 h+=bookPickerHtml108(r)+'<div class="bookOutside108">'+bookBtn108('作り置きへ','restTab60:recipe')+bookBtn108(bookDecor108?'店内装飾を閉じる':'店内装飾','bookDecor108')+'</div><p class="bookHint108">通常客・VIPとも登録メニューから注文を希望します。在庫がなければ別の料理を選ぶか、残念がって退店します。表示価格は基本価格（N×1、R×1.6、LR×5）。特別注文・VIP等は別途加算。</p>';
 if(bookDecor108){h+='<h3>店内装飾</h3>';for(let [lv,name,key] of restDecor67)h+='<div class="restDecorRow67">'+(key?icon(key):'')+'<b>'+name+'</b>'+b10(r.decor67===lv?'使用中':restLevel67(r)>=lv?'飾る':'経営Lv.'+lv,'restDecor67:'+lv,!bookClosed108(r)||restLevel67(r)<lv||r.decor67===lv)+'</div>'}
 return h
};
const bookRenderBefore108=restaurantRender52;
restaurantRender52=function(){bookRenderBefore108();if(restTab60!=='book')return;let input=$('bookSearch108');if(input)input.oninput=()=>{bookSearch108=input.value;bookPage108=1;let rows=$('bookRows108');if(rows)rows.innerHTML=bookRows108(restState60())};
 for(let el of $('sheet').querySelectorAll('[data-book-id108]')){let sx=0,sy=0;const cancel=()=>{clearTimeout(bookHold108);bookHold108=0};el.onpointerdown=ev=>{if(ev.button!==0)return;cancel();sx=ev.clientX;sy=ev.clientY;bookHold108=setTimeout(()=>{bookHold108=0;let r=restState60();if(!bookEdit108||!bookClosed108(r))return;bookSuppress108=now()+700;bookOpenPicker108(el.dataset.bookKind108,el.dataset.bookId108);render();$('bookPicker108')?.scrollIntoView({block:'start'})},550)};el.onpointermove=ev=>{if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>10)cancel()};el.onpointerup=cancel;el.onpointercancel=cancel;el.onpointerleave=cancel;el.oncontextmenu=ev=>ev.preventDefault()}
};
const bookCmdBefore108=restCommand60;
restCommand60=function(cmd,x,y){
 if(!['restaurant52','creative71'].includes(panel))return bookCmdBefore108(cmd,x,y);
 let r=restState60();
 if(!bookClosed108(r)&&['v10restMenuAdd67','v10restMenuRemove67','v10restFeature67','v10restCreativeMenu70','v10restPrice61','v10restPriceSave61','v10restDecor67'].includes(cmd)){note('メニュー編集は閉店中に行えます');return true}
 if(cmd==='v10restTab60'){if(x!==restTab60){bookEdit108=false;bookResetPicker108()}if(x==='book')bookInit108(r)}
 if(!cmd.startsWith('v10book'))return bookCmdBefore108(cmd,x,y);
 if(panel!=='restaurant52'||restTab60!=='book')return true;
 if(cmd==='v10bookDecor108'){bookDecor108=!bookDecor108;render();return true}
 if(!bookClosed108(r)){bookEdit108=false;bookResetPicker108();note('閉店中に編集できます');return true}
 if(cmd==='v10bookEdit108'){let finishing=bookEdit108;bookEdit108=!bookEdit108;bookResetPicker108();if(finishing&&!restTut64(r).done&&restGuideMenuReady123(r)){restTut64(r).menuConfirmed123=true;r.pause64='';save()}render();return true}
 if(!bookEdit108)return true;
 let p=bookPicker108,scroll=false,changed=false;
 if(cmd==='v10bookSlot108'){if(now()<bookSuppress108)return true;if(['normal','creative'].includes(x)&&bookList108(r,x).includes(y)){bookOpenPicker108(x,y);scroll=true}}
 if(cmd==='v10bookAdd108'&&['normal','creative'].includes(x)&&bookList108(r,x).length<bookCap108(r,x)){bookOpenPicker108(x);scroll=true}
 if(cmd==='v10bookFeature108'){bookOpenPicker108('feature');scroll=true}
 if(cmd==='v10bookCancel108')bookResetPicker108();
 if(cmd==='v10bookCat108'&&p&&Object.hasOwn(restCats107,x)){bookCat108=x;bookPage108=1;scroll=true}
 if(cmd==='v10bookMore108'&&p)bookPage108++;
 if(cmd==='v10bookSelect108'&&p){changed=p.kind==='feature'?bookChooseFeature108(r,x):bookChange108(r,p.kind,p.old,x);if(changed)bookResetPicker108();else note('登録枠や解放条件を確認してください')}
 if(cmd==='v10bookRemove108'&&p?.old&&confirm('メニューから外しますか？ 作り置き・熟練度は残ります。')){changed=bookRemove108(r,p.kind,p.old);if(changed)bookResetPicker108()}
 if(cmd==='v10bookMove108'&&p?.old){changed=bookMove108(r,p.kind,p.old,Number(x));scroll=true}
 if(cmd==='v10bookClearFeature108'){changed=bookChooseFeature108(r,'');bookResetPicker108()}
 if(changed){update('メニューを更新しました');if(!scroll){let el=$('sheet');if(el)el.scrollTop=0}}else render();
 if(scroll)$('bookPicker108')?.scrollIntoView({block:'start',behavior:'auto'});return true
};
