/* FARM MARKET v0.96: deterministic hourly simulated market, no saved-state changes. */
const marketHour96=3600000;
let marketCrop96=0,marketPeriod96=24,marketSelected96=-1,marketPaintedHour96=-1,marketStockHour96=-1;
function marketHash96(h,i,salt=0){let x=(Math.imul(h|0,0x9e3779b1)^Math.imul(i+1,0x85ebca6b)^Math.imul(salt+1,0xc2b2ae35))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296}
function marketRatio96(i,h){const extreme=marketHash96(h,i,1);if(extreme<.01)return 30;if(extreme>=.99)return 180;
 // A three-hour trend blended with an hourly independent fluctuation. The percentile bands retain the 19/60/19 distribution target.
 const u=marketHash96(h,i,2),trend=marketHash96(Math.floor(h/3),i,3),band=marketHash96(h,i,4)<.45?trend:u;
 const lo=band<19/98?50:band<79/98?80:121,hi=lo===50?79:lo===80?120:150;
 return lo+Math.floor((hi-lo+1)*(.55*trend+.45*marketHash96(h,i,5)))
}
function marketPrice96(i,h=Math.floor(now()/marketHour96)){return Math.max(1,Math.round(crops[i][2]*marketRatio96(i,h)/100))}
function marketCandles96(i,period,h=Math.floor(now()/marketHour96)){
 let ranges=[];
 if(period===24){for(let k=h-23;k<=h;k++)ranges.push([k,k])}
 else{let today=Math.floor((h+9)/24)*24-9;for(let k=today-(period-1)*24;k<=today;k+=24)ranges.push([k,Math.min(k+23,h)])}
 return ranges.map(([a,b])=>{let open=marketPrice96(i,a-1),close=marketPrice96(i,b),high=open,low=open;for(let k=a;k<=b;k++){let p=marketPrice96(i,k);high=Math.max(high,p);low=Math.min(low,p)}return {a,b,open,high,low,close}})
}
function marketClock96(){let n=Math.max(0,Math.ceil((marketHour96-now()%marketHour96)/1000));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function marketDate96(h,full=false){let d=new Date(h*marketHour96+9*marketHour96),time=String(d.getUTCHours()).padStart(2,'0')+':00',day=(d.getUTCMonth()+1)+'/'+d.getUTCDate();return full?day+' '+time:marketPeriod96===24?time:day}
function marketSigned96(n){return (n>0?'+':'')+n+'%'}
function marketChart96(candles,i){
 let W=340,H=226,L=8,R=54,T=13,B=190,base=crops[i][2],min=Math.round(base*.3),max=Math.round(base*1.8),dy=Math.max(1,max-min),y=p=>B-(p-min)/dy*(B-T),step=(W-L-R)/candles.length,bw=Math.max(3,Math.min(15,step*.62)),out='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="作物の価格推移">';
 for(let v of [30,50,100,150,180]){let p=Math.max(1,Math.round(base*v/100)),yy=y(p);out+='<path d="M'+L+' '+yy+'H'+(W-R)+'" stroke="'+(v===100?'#b7b18a':'#527367')+'" stroke-dasharray="4 4" fill="none"/><text x="'+(W-R+5)+'" y="'+(yy+3)+'" fill="#e4e9cf" font-size="9">'+fmt(p)+' G</text>'}
 candles.forEach((c,j)=>{let x=L+step*(j+.5),color=c.close>=c.open?'#8ce5a0':'#ff8b80';if(j===marketSelected96)out+='<rect x="'+(L+j*step)+'" y="'+T+'" width="'+step+'" height="'+(B-T)+'" fill="#f7d991" opacity=".14"/>';out+='<g><line x1="'+x+'" x2="'+x+'" y1="'+y(c.high)+'" y2="'+y(c.low)+'" stroke="'+color+'" stroke-width="1.3"/><rect x="'+(x-bw/2)+'" y="'+y(Math.max(c.open,c.close))+'" width="'+bw+'" height="'+Math.max(2,Math.abs(y(c.open)-y(c.close)))+'" fill="'+color+'"/><rect class="marketHit96" data-candle96="'+j+'" x="'+(L+j*step)+'" y="'+T+'" width="'+step+'" height="'+(B-T)+'" fill="transparent" tabindex="0" role="button" aria-label="'+marketDate96(c.a,true)+' 始値 '+c.open+' 高値 '+c.high+' 安値 '+c.low+' 終値 '+c.close+'"/></g>'});
 for(let j of [0,Math.floor((candles.length-1)/2),candles.length-1]){let x=L+step*(j+.5);out+='<text x="'+x+'" y="208" text-anchor="'+(j===0?'start':j===candles.length-1?'end':'middle')+'" fill="#d4dfca" font-size="10">'+marketDate96(candles[j].a)+'</text>'}
 return out+'</svg>'
}
function marketRender96(){
 const old=document.querySelector('.marketStrip96'),left=old?.scrollLeft||0,i=marketCrop96,hour=Math.floor(now()/marketHour96),base=crops[i][2],ratio=marketRatio96(i,hour),p=marketPrice96(i,hour),prev=marketPrice96(i,hour-1),diff=p-prev,delta=Math.round(diff/prev*1000)/10,candles=marketCandles96(i,marketPeriod96,hour),chosen=candles[marketSelected96]||candles[candles.length-1];
 let html='<div class="market96"><div class="marketHeader96" role="img" aria-label="FARM MARKET 農園市場"></div><div class="marketPaper96"><div class="marketHint96"><b>作物を選択</b><span>横にスライド ››</span></div><div class="marketStrip96" aria-label="作物一覧">';
 for(let j=0;j<crops.length;j++){let v=marketRatio96(j,hour);html+='<button type="button" class="marketCrop96'+(j===i?' chosen96':'')+(v===180?' boom96':v===30?' crash96':'')+'" data-market-crop="'+j+'" aria-pressed="'+(j===i)+'">'+icon(crops[j][6])+'<span class="marketCropName96">'+crops[j][0]+'</span><strong class="'+(v>=100?'marketUp96':'marketDown96')+'">'+marketSigned96(v-100)+'</strong></button>'}
 html+='</div><div class="marketQuote96">'+icon(crops[i][6])+'<div><b>'+crops[i][0]+'の相場</b><strong>'+fmt(p)+' G</strong><small>前回比 <span class="'+(diff>=0?'marketUp96':'marketDown96')+'">'+marketSigned96(delta)+'</span></small></div><div class="marketBase96"><small>基本価格 '+fmt(base)+' G</small><b class="'+(ratio>=100?'marketUp96':'marketDown96')+'">'+marketSigned96(ratio-100)+'</b>'+(ratio===180?'<em class="marketUp96">暴騰中！</em>':ratio===30?'<em class="marketDown96">暴落中！</em>':'')+'</div></div>';
 html+='<div class="marketPeriods96">'+[24,7,30].map(n=>'<button type="button" data-market-period="'+n+'" class="'+(n===marketPeriod96?'chosen96':'')+'" aria-pressed="'+(n===marketPeriod96)+'">'+(n===24?'24時間':n+'日間')+'</button>').join('')+'</div><div class="marketBoard96">'+marketChart96(candles,i)+'<div class="marketOHLC96"><span>'+marketDate96(chosen.a,true)+'</span><span>始 '+fmt(chosen.open)+'</span><span>高 '+fmt(chosen.high)+'</span><span>安 '+fmt(chosen.low)+'</span><span>終 '+fmt(chosen.close)+'</span></div></div><div class="marketHint96"><b>現在の出荷価格</b><span>1個あたり</span></div><div class="marketRank96">'+ranks.map((rank,j)=>'<div class="marketRankItem96 rank'+j+'"><b>'+rank+' ×'+mult[j]+'</b><strong>'+fmt(p*mult[j])+' G</strong></div>').join('')+'</div><div class="marketNext96">次の更新まで <b id="marketClock96">'+marketClock96()+'</b><small>毎時00分・日本時間 ｜ 基本価格比はG単位丸め前</small></div><p class="marketNote96">ゲーム内の相場です。24時間は前回価格と各時の価格、7・30日間は日ごとの実際のゲーム内価格を集計します。</p></div></div>';
 screen10('農園市場',html);marketPaintedHour96=hour;
 const root=document.querySelector('.market96'),strip=root.querySelector('.marketStrip96');strip.scrollLeft=left;
 root.querySelectorAll('[data-market-crop]').forEach(b=>b.onclick=()=>{marketCrop96=Number(b.dataset.marketCrop);marketSelected96=-1;marketRender96()});
 root.querySelectorAll('[data-market-period]').forEach(b=>b.onclick=()=>{marketPeriod96=Number(b.dataset.marketPeriod);marketSelected96=-1;marketRender96()});
 root.querySelectorAll('[data-candle96]').forEach(b=>{let select=()=>{marketSelected96=Number(b.dataset.candle96);marketRender96()};b.onclick=select;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select()}}});
}
function marketTick96(){let h=Math.floor(now()/marketHour96);if(panel==='market'){if(h!==marketPaintedHour96){marketSelected96=-1;marketRender96()}else{let c=document.getElementById('marketClock96');if(c)c.textContent=marketClock96()}}if(h!==marketStockHour96){marketStockHour96=h;if(panel==='stock')render()}}
