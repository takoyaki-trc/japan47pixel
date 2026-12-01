/* FARMELUNE restaurant v0.60 — independent, save-compatible restaurant simulation */
const restNames60=['旅の青年','麦わらの少女','紳士のおじいさん','料理好きのおばあさん','会社員','森の少女','音楽好きの少年','お菓子好きの少女','探検家','若い料理人','着物の女性','武道家','学生','音楽青年','おしゃれな女性','和食好きの老人','ゴシック少女','山歩きの旅人','スポーツ少年','冬服の女性','読書家','パン屋の女性','支配人','元気な少年','農夫','絵描き','花好きの女性','漁師','研究者','祭り好きの青年','法廷タコ民','３カウントタコ民','ドリフトタコ民','８番の客','職人タコ民','踏破タコ民','頭巾のタコ民','ニット帽のタコ民','判定タコ民','長髪のタコ民','国王','王女','大富豪','グルメ評論家','伝説の料理人','伝説の釣り師','大農園のオーナー','世界的な歌姫','大魔法使い','騎士団長','冒険家','天才科学者','仮面紳士','大海賊の船長','伝説の農園オーナー','みこぴ','かすみぴ','たこぴ'];
const restPrefs60=['bread','fruit','fish','egg','meat','veg','sweet','sweet','fish','egg','veg','meat','bread','fruit','sweet','fish','sweet','meat','meat','fruit','bread','bread','egg','sweet','veg','fruit','fruit','fish','veg','fish','egg','meat','fish','meat','egg','fruit','veg','meat','sweet','veg','meat','sweet','fruit','egg','egg','fish','veg','sweet','fruit','meat','fish','veg','sweet','fish','fruit','takoyaki','takoyaki','takoyaki'];
const restPersonal60=['気長','せっかち','食通','気さく','きれい好き','食いしん坊'];
// IDs 0–54 are permanent; the two new ordinary guests are appended.
function restIsVIP153(id){return Number.isInteger(id)&&id>=40&&id<55}
function restGuestLevel153(id){if(id===55)return 10;if(id===56)return 15;if(id===57)return 20;if(id<10)return 1;if(id<20)return 3;if(id<30)return 5;if(id<40)return 8;if(id===43)return 10;return [5,10,15,20,25][Math.min(4,Math.floor((id-40)/3))]}
function restGuestEligible153(id,r){return (Number(r.visits?.[id])||0)>0||restLevel67(r)>=restGuestLevel153(id)}
function restGuestPool153(r,used,vip,mode=''){return restNames60.map((_,id)=>id).filter(id=>!used.has(id)&&restGuestEligible153(id,r)&&(mode==='critic'?id===43:restIsVIP153(id)===vip))}
function restGuestDef60(i){return {name:restNames60[i],vip:restIsVIP153(i),kind:restPersonal60[(i*7+2)%6],pref:restPrefs60[i],patience:([95,48,68,85,60,80][(i*7+2)%6])+(restIsVIP153(i)?8:0),special:restIsVIP153(i)?.55:.15+(i%4)*.03}}
function restPrefMatch155(a,d){if(!a||!d)return false;return d.pref==='takoyaki'?(typeof restCategoryOf107==='function'&&restCategoryOf107(a)==='takoyaki'||/たこ焼き|タコ焼き|蛸焼き/.test(String(a[1]))):a[2]===d.pref}
const restCat60={takoyaki:'たこ焼き',bread:'パン',veg:'野菜',egg:'卵',fruit:'果実',sweet:'スイーツ',fish:'魚',meat:'肉'};
const restRecipes60=[
 ['wheatToast','小麦のトースト','bread','焼く',['crop_0'],1,'public','dish25_5'],
 ['carrotSalad','にんじんサラダ','veg','混ぜる',['crop_1'],1,'public','dish25_2'],
 ['potatoSoup','ポテトスープ','veg','煮る',['crop_2','milk_0'],2,'public','dish25_3'],
 ['friedEgg','目玉焼き','egg','焼く',['egg_0'],1,'public','dish25_0'],
 ['tomatoOmelet','トマトオムレツ','egg','炒める',['egg_0','crop_3'],2,'public','dish25_1'],
 ['appleJuice','リンゴジュース','fruit','混ぜる',['fruit_0'],1,'public','dish25_10'],
 ['fruitPlate','フルーツ盛り合わせ','fruit','混ぜる',['fruit_0','fruit_1','fruit_3'],2,'public','dish25_2'],
 ['porkRoast','ポークソテー','meat','焼く',['pork_0','crop_1'],2,'public','dish25_1'],
 ['fishGrill','三日月魚の塩焼き','fish','焼く',['fish_20'],2,'public','dish25_0'],
 ['pancake','ふわふわパンケーキ','sweet','焼く',['crop_0','egg_0','milk_0'],3,'hidden','dish25_9'],
 ['applePie','森のアップルパイ','sweet','焼く',['fruit_0','crop_0','egg_0'],3,'hidden','dish25_19'],
 ['moonPudding','月実のプリン','sweet','煮る',['fruit_2','egg_0','milk_0'],4,'hidden','dish25_7'],
 ['lemonFish','星降りベタのレモン焼き','fish','焼く',['fish_24','fruit_7'],3,'hidden','dish25_0'],
 ['fruitSaute','果実と豚肉のソテー','meat','炒める',['pork_0','fruit_0','fruit_3'],4,'hidden','dish25_1'],
 ['rainbowTart','七色のフルーツタルト','sweet','焼く',['fruit_22','fruit_32','fruit_40','crop_0'],5,'hidden','dish25_15'],
 ['harvestStew','農園のごちそうシチュー','veg','煮る',['crop_1','crop_2','crop_6','milk_0'],4,'hidden','dish25_3'],
 ['goldCake','黄金王宮のケーキ','sweet','焼く',['fruit_20','crop_0','egg_0','milk_0','fruit_32'],5,'secret','dish25_12'],
 ['moonParfait','銀河のルナパフェ','sweet','混ぜる',['fruit_2','fruit_22','fruit_32','milk_0','fruit_23'],5,'secret','dish25_23'],
 ['royalFeast','王国の幻の晩餐','meat','炒める',['pork_0','fruit_20','crop_8','fruit_7','fruit_32'],5,'secret','dish25_21']
];
const restBy60=id=>restRecipes60.find(a=>a[0]===id);
const restMethods60=['焼く','煮る','炒める','混ぜる'];
const restStaffNames60=['ミナ','ハルト','レイ','ソウ','ナナ','レオン','マリ','リリ','カイト','タクミ','エマ','ルカ','もつこ','モモ','ゲン','セリア','リン','ユウ','アキ','バルト',...["おばけ","うちゅう人","分身スライム","大魔法使い","伝説のタコ","時の番人"]];
const restPremium106=[["おばけ","瞬間移動するおばけ",66,55,53,49,57,"ゴーストワープ","warp106","serve",120,"定位置から消え、作業場所に突然出現。"],["うちゅう人","UFOのビーム職人",53,42,68,62,49,"ギャラクシービーム","beam106","clean",150,"店内中央からビームで配膳・会計・清掃。"],["分身スライム","分裂するスライム",56,48,49,61,63,"スライムパレード","split106","serve",110,"小さな分身が仕事を手伝う。配膳を最大2件並行。"],["大魔法使い","魔法を操る料理運び",48,66,64,43,58,"アーケイン・ストーム","magic106","serve",145,"魔法陣で料理を浮かせ、汚れを消す。"],["伝説のタコ","八本足の仕事人",61,59,55,65,43,"オクトパスフィーバー","octo106","clean",130,"八本の足で作業。配膳を最大2件並行。"],["時の番人","時を操る時計の番人",46,52,70,48,64,"タイムストップ","time106","cash",150,"時計の魔法で作業。必殺技中は客の待ち時間・疲労増加を停止。"]];
const restPremiumArt106=["<path fill=\"#302940\" d=\"M10 5H22V7H26V10H28V30H25V35H20V32H16V35H11V32H7V34H4V13H6V9H10Z\"/><path fill=\"#faf4f9\" d=\"M11 7H21V9H25V12H26V30H23V32H21V29H15V32H12V29H7V14H9V10H11Z\"/><path fill=\"#c5b9e0\" d=\"M23 13H26V30H23V32H21V29H15V32H12V29H7V25H10V28H21V25H23Z\"/><path fill=\"#352e44\" d=\"M10 15H13V20H10ZM19 15H22V20H19ZM14 23H18V25H14Z\"/><path fill=\"#efa6bd\" d=\"M8 21H11V23H8ZM22 21H25V23H22Z\"/>","<path fill=\"#202e44\" d=\"M9 3H23V5H27V10H29V19H31V24H32V29H29V32H24V35H8V32H3V29H0V24H3V19H4V10H7V5H9Z\"/><path fill=\"#8ed6e1\" d=\"M10 5H22V7H25V11H27V20H5V11H8V7H10Z\"/><path fill=\"#347b65\" d=\"M12 8H20V10H23V15H20V19H12V15H9V10H12Z\"/><path fill=\"#8edb74\" d=\"M12 9H20V11H22V15H19V18H13V15H10V11H12Z\"/><path fill=\"#172536\" d=\"M11 11H15V14H11ZM17 11H21V14H17ZM15 16H17V17H15Z\"/><path fill=\"#bec9d4\" d=\"M4 20H28V23H31V28H27V31H5V28H1V23H4Z\"/><path fill=\"#586d91\" d=\"M1 27H31V29H27V32H24V34H8V32H5V29H1Z\"/><path fill=\"#ffdc75\" d=\"M5 24H9V27H5ZM14 24H18V27H14ZM23 24H27V27H23Z\"/><path fill=\"#e9fbff\" d=\"M7 8H10V10H7ZM4 21H17V23H4Z\"/>","<path fill=\"#203a34\" d=\"M12 7H20V9H24V12H27V17H29V24H31V32H28V35H4V33H1V26H3V19H6V14H9V10H12Z\"/><path fill=\"#65bd78\" d=\"M12 9H20V11H23V14H25V19H27V25H29V31H26V33H5V31H3V27H5V20H8V15H10V12H12Z\"/><path fill=\"#9fe7a0\" d=\"M12 11H19V14H23V20H19V22H8V18H10V14H12Z\"/><path fill=\"#3c9360\" d=\"M3 28H8V30H24V27H28V31H26V33H5V31H3Z\"/><path fill=\"#233a3b\" d=\"M9 22H12V26H9ZM20 22H23V26H20ZM14 28H18V29H14Z\"/><path fill=\"#e5ffe0\" d=\"M12 12H16V15H12Z\"/>","<path fill=\"#241d37\" d=\"M15 1H20V5H22V9H25V13H28V17H31V20H26V24H24V29H27V35H24V39H7V36H4V30H8V24H5V20H1V17H5V14H8V10H11V6H13Z\"/><path fill=\"#66529a\" d=\"M15 3H19V7H21V11H24V15H27V18H4V17H8V14H11V10H13V6H15Z\"/><path fill=\"#c2a5e2\" d=\"M11 13H25V16H9Z\"/><path fill=\"#f9d675\" d=\"M17 10H20V13H17Z\"/><path fill=\"#f5cfaf\" d=\"M8 20H24V25H22V28H10V25H8Z\"/><path fill=\"#392b49\" d=\"M11 21H14V24H11ZM18 21H21V24H18Z\"/><path fill=\"#795cb1\" d=\"M9 28H23V31H25V35H22V37H9V35H6V31H9Z\"/><path fill=\"#e7ba61\" d=\"M9 33H22V35H9Z\"/><path fill=\"#302744\" d=\"M10 36H14V39H8V37ZM19 36H23V39H18V37Z\"/>","<path fill=\"#592c38\" d=\"M11 3H21V5H25V8H28V13H29V22H27V25H30V28H32V34H28V31H25V36H21V32H19V37H14V33H12V36H8V31H5V34H1V28H4V25H2V13H4V8H8V5H11Z\"/><path fill=\"#f18e75\" d=\"M11 5H21V7H24V10H26V14H27V22H24V26H28V30H30V32H28V29H23V34H22V30H17V35H15V31H10V34H9V29H4V32H3V28H6V25H5V14H7V10H9V7H11Z\"/><path fill=\"#ffc0a0\" d=\"M10 8H19V10H23V14H24V20H21V23H10V20H7V14H8V10H10Z\"/><path fill=\"#512b3b\" d=\"M10 15H13V19H10ZM20 15H23V19H20ZM15 21H18V24H15Z\"/><path fill=\"#f6c55b\" d=\"M9 4H23V2H21V0H18V2H14V0H11V2H9Z\"/><path fill=\"#b85d61\" d=\"M6 26H8V28H6ZM12 28H14V30H12ZM19 27H21V29H19ZM25 26H27V28H25Z\"/>","<path fill=\"#253044\" d=\"M11 1H21V3H26V6H29V11H31V24H28V28H25V31H27V37H23V39H9V37H5V31H8V28H4V24H1V11H3V6H6V3H11Z\"/><path fill=\"#b08b51\" d=\"M11 3H21V5H25V8H27V12H29V23H26V26H23V29H9V26H6V23H3V12H5V8H7V5H11Z\"/><path fill=\"#f9db88\" d=\"M10 6H22V8H25V12H27V22H24V25H21V27H11V25H8V22H5V12H7V8H10Z\"/><path fill=\"#f3ecce\" d=\"M11 9H21V11H24V14H25V21H22V24H10V21H7V14H8V11H11Z\"/><path fill=\"#5c4b47\" d=\"M15 10H17V13H15ZM15 21H17V24H15ZM8 16H11V18H8ZM21 16H24V18H21ZM15 13H17V17H21V19H15Z\"/><path fill=\"#6d8191\" d=\"M10 29H22V31H25V35H22V37H10V35H7V31H10Z\"/><path fill=\"#d4ae68\" d=\"M12 30H20V32H12ZM10 35H14V38H9V36ZM19 35H23V38H18V36Z\"/>"];
const restIsPremium106=id=>Number.isInteger(id)&&id>=20&&id<26;
const restPremiumPrice106=300;
function restOwned106(r){if(!Array.isArray(r.premiumOwned106))r.premiumOwned106=[];return r.premiumOwned106}
function restPremiumAvailable106(r,id){return restIsPremium106(id)&&restOwned106(r).includes(id)}
function restPremiumSprite106(id,work=false){let hd=window.FARMELUNE_STAFF_ART156?.[id],art=hd||window.FARMELUNE_STAFF_ART155?.[id],frame=({cash:1,order:1,serve:2,clean:3})[work]??(work===true?1:0);if(art)return '<span class="restSprite60 staff60 restPremiumSprite106 restPremiumArt155" role="img" aria-label="'+restStaffNames60[id]+'" style="background-image:url(data:image/'+(hd?'webp':'png')+';base64,'+art+');background-position:'+(frame*100/3)+'% 50%">'+(id===21?'<span class="restBeamEmitter122" aria-hidden="true"></span>':'')+'</span>';return '<span class="restSprite60 staff60 restPremiumSprite106" role="img" aria-label="'+restStaffNames60[id]+'"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 40" shape-rendering="crispEdges">'+restPremiumArt106[id-20]+(id===21?'<rect class="restBeamEmitter122" x="15.5" y="31.5" width="1" height="1" fill="transparent" pointer-events="none"/>':'')+'</svg></span>'}

/* 1.35: individually written recruitment lines; stable through each hiring refresh. */
const restHireQuotes135=[["ごきげんよう。床のシミだけは許しませんわ。","お皿は銀製でなくても、我慢いたしますわ。","笑顔は少々お待ちを。今、召喚しますわ。","わたくしの黒い服に、小麦粉は禁物ですわ。"],["……採用。……希望。以上。","レジは任せろ。会話はレジに頼め。","無口なんじゃない。省エネだ。","……休憩？ もう心の中で済ませた。"],["誤差ゼロ。笑顔は現在、調整中です。","お釣りは正確です。愛想には誤差があります。","お皿は水平に。感情も水平に。","メイドです。メニューの誤字も掃除します。"],["波がないなら、皿に乗るぜ！","いい波だ！ ……あ、床が濡れてるだけか。","オレの接客、満潮だぜ！","皿はサーフボードじゃない。今日学んだ！"],["え、時給出るの？ もう親友じゃん！","マジ盛れる照明じゃん。ここで働く！","注文ミスっても、盛り付けは盛るし！","接客は任せて！ 陰キャの皿も陽キャにする！"],["お冷や３つですね。まだ注文前？ 失礼、勘で動きました。","優雅に配膳し、静かに焦ります。","紳士ですので、転ぶ際も一礼します。","品格には自信が。体力には事情が。"],["無駄な動きは嫌い。無駄な会議はもっと嫌い。","接客はできます。愛想の追加注文は別です。","仕事は早いわ。帰る準備もね。","冷静に対応します。冷めた料理には別対応で。"],["履歴書の脚注まで読んでください。","注文票は短編小説として読む派です。","誤字を見つけると、手が勝手に動きます。","接客マニュアル、もう三周目です。"],["任せて！ 何を任されたかは今から聞く！","元気です！ 体力の残量は見てません！","返事だけなら本日も最速です！","走ってきました！ 家からではなく隣の席から！"],["漏電は直せます。店長の機嫌は専門外です。","床の汚れ？ まずブレーカーを確認します。","電球が切れたら呼んでくれ。腹が減ってもな。","配線と行列、どっちも整理できます。"],["お菓子は甘く、勤務態度は辛口です。","味見の回数は企業秘密です。","砂糖と塩は別の容器にしてください。切実です。","まかないにデザートがあると成長します。気分が。"],["あなたの店にバラを。経費で。","笑顔を届けます。配送料は時給に込みです。","美しい皿を見ると、ついポーズを取ります。","愛と料理を運びます。重い方は台車で。"],["もふ。面接はこのままでよろしいでしょうか。","中の人？ 今日は不在という設定です。","床掃除、腹ばいなら得意です。","魚のまかないには、無言で反応します。"],["にゃ。履歴書は肉球で押印したにゃ。","高い棚なら任せるにゃ。降り方は未定にゃ。","掃除するにゃ。毛を落とすにゃ。永久機関にゃ。","時給はカリカリ換算でお願いにゃ。"],["かしこまりました。まだ何も仰っていませんが。","お屋敷より皿が多い。実に喜ばしい。","わたくし、上品に残業をお断りします。","お帰りの際は、わたくしも帰ります。"],["ぴょん！ 配膳は飛ばずに頑張ります！","耳で注文を聞きます。両耳なので２件まで！","跳ねたい気持ちを、床で抑えています。","ニンジンのまかない、別腹です！"],["反骨精神で床の汚れに立ち向かう！","ルールは守るよ。髪型以外は。","モップがギターに見えてきた。","ロックな接客？ 音量は控えめにするぜ。"],["道に迷ってここへ。ついでに雇ってくれ。","旅の荷物より皿のほうが軽い。たぶん。","世界一周の前に、店内を一周します。","方角は苦手だが、まかないの匂いには強い。"],["任せろ！ モップ一本で天下取る！","走るなって？ じゃあ高速歩行だ！","体力には自信ある！ 面接は座っていい？","汚れ発見！ 本日のライバル決定！"],["ピピッ。面接モード起動。愛想パッチ未適用。","給与データ受信。労働意欲が100％になりました。","エラー：まかないが燃料規格に適合しません。","清掃完了。自分の指紋は存在しません。"],["ヒュ〜……履歴書、透けて読めない？","うらめしや〜。まかないや〜。","スゥ……壁は通れますが、面接は通れますか？","ヒュルル……勤務表に名前を書くと成仏します。","……背後におります。配膳完了です。"],["ピポ……地球ノ皿、回収シテモヨイカ？","ワレワレハ、時給ニヨッテ動ク生命体ダ。","ピーッ。客ヲ吸引……訂正、汚レヲ吸引。","地球語『イラッシャイマセ』解析率８％。","母船ヨリ通信。マカナイノ成分ヲ送信セヨ。"],["ぷる。ぼく採用？ ぼくら採用？","ぷるぷる。履歴書が２枚になった。","ぷよっ。床と一体化した。清掃完了？","ぽよ。分身のぼくが、ぼくを面接してる。","ぷるる。時給も分裂してほしい。"],["汝、皿よ浮け！ ……椅子は浮くな。","古の呪文を唱えよ。イラッシャイマセ！","メラ……いや、厨房では火気厳禁じゃった。","我が魔力を捧げよ。まかない付きでな。","禁術・閉店後即帰宅。まだ習得しておらぬ。"],["ヌルッ。面接中に足が８回うなずいたたこ。","たこたこ……料理のタコだけは見逃してほしいたこ。","８本あるたこ。履歴書の署名欄が足りないたこ。","スミません。これは謝罪であって墨ではないたこ。","吸盤で皿を運ぶたこ。取れない皿は仕様たこ。"],["チク……タク……面接は昨日、合格したはずだ。","時を止めよう。休憩時間だけは進めよう。","カチッ。給料日を未来から持ってきた。","我は時の番人。遅刻という概念は封印した。","チクタク。今のセリフ、三秒後にも言う。"]];
function restHireQuote135(id,slot=restHiringSlot117()){let pool=restHireQuotes135[id];if(!pool)return '';let n=((slot+id*3)%pool.length+pool.length)%pool.length;return pool[n]}
function restHireSpeech135(id){return '<div class="restHireSpeech135'+(restIsPremium106(id)?' premium135':'')+'">'+restEsc67(restHireQuote135(id))+'</div>'}
function restPremiumShop106(r){
 let h='<section class="restPremiumShop106"><h3>特別スタッフ　6人</h3><p>ルナコインで永久解放。勤務は通常スタッフと同じ4枠。初採用Lv.1、再雇用無料（時給Gは必要）。特殊動作はLv.1から、必殺技はLv.10から。</p><b>残高 '+fmt(testLC49())+' LC（TEST）</b>';
 for(let id=20;id<26;id++){let d=restStaffDef60(id),owned=restPremiumAvailable106(r,id),hired=r.staff.some(a=>a.id===id),a=r.staff.find(a=>a.id===id)||r.staffArchive103.find(a=>a.id===id)||{id,xp:0};h+='<div class="restApplicant60 restProfile104 restPremiumCard106 restRankProfile114 restQuoteProfile135"><div class="restDetail60 restHireHead136">'+restPremiumSprite106(id)+restHireSpeech135(id)+restRankBadge114(a)+'<div class="restHireInfo136"><b>'+d.name+'　Lv.'+restStaffLevel104(a)+'</b><small>'+d.profile+' ｜ '+d.wage+' G/時</small><small>'+(hired?'勤務中':owned?'解放済み':restPremiumPrice106+' LCで永久解放')+'</small></div></div><p>'+restPremium106[id-20][11]+'</p>'+restRadar104(a)+restSkillCard104(a,r)+(hired?'<small>採用済み</small>':owned?'<div class="restActions60">'+['cash','order','serve','clean'].map(role=>b10(restRoles64[role]+'採用','restHire60:'+id+':'+role,!restCanHire67(r,role))).join('')+'</div>':b10(restPremiumPrice106+' LCで解放','restPremiumBuy106:'+id,testLC49()<restPremiumPrice106))+'</div>'}
 return h+'</section>'
}
function restPremiumBuy106(r,id,ask=confirm){if(!restIsPremium106(id)||restPremiumAvailable106(r,id)||testLC49()<restPremiumPrice106)return false;if(!ask(restStaffNames60[id]+'を '+restPremiumPrice106+' LC（テスト）で永久解放しますか？'))return false;s.testLC49=testLC49()-restPremiumPrice106;restOwned106(r).push(id);return true}
function restTimeActive106(r){return r.staff.some(a=>a.id===25&&a.active!==false&&restStaffLevel104(a)>=10&&a.skillUntil104>r.clock)}
function restSpecialActive106(a,r){return a&&restStaffLevel104(a)>=10&&a.skillUntil104>r.clock}
function restParallel106(a,r){return a&&(a.id===22||a.id===24||a.id===21&&restSpecialActive106(a,r))?2:1}
function restPremiumDuration106(a,r,d){if(!restIsPremium106(a.id))return d;let scale=a.id===20?.65:a.id===21?.78:a.id===23?.8:a.id===25?.85:.9;return Math.max(2,Math.ceil(d*scale))}
function restPremiumClean106(r,a){
 let c=restCleanerState105(r,a),d=r.dirt.find(q=>q.uid===c.target);
 if(!d){c.target=null;c.phase='idle';if(r.dirt.length){c.target=r.dirt[0].uid;c.phase='walk';c.until=r.clock+1;return true}c.x=38;c.y=75;return false}
 if(c.phase==='walk'){if(r.clock<c.until)return false;c.x=d.x;c.y=d.y;c.phase='sweep';c.until=r.clock+Math.max(2,Math.ceil(6-restSkill60(a,'speed')*.045));return true}
 if(c.phase==='sweep'&&r.clock>=c.until){let count=(a.id===22||a.id===24||a.id===21&&restSpecialActive106(a,r))?2:1;let targets=[d.uid,...r.dirt.filter(q=>q.uid!==d.uid).slice(0,count-1).map(q=>q.uid)];r.dirt=r.dirt.filter(q=>!targets.includes(q.uid));r.cleaned105=(r.cleaned105||0)+targets.length;restGain104(r,a,targets.length*3);c.target=null;c.phase='idle';return true}return false
}
function restPremiumBeam106(key,from,to,kind,dirtId=null){
 let color=kind==='magic'?'#e5abff':kind==='time'?'#ffe195':'#72f9f1';
 return '<svg data-rest-key="'+key+'" class="restBeam106 '+kind+'"'+(kind==='ufo'?' data-beam-x="'+to[0]+'" data-beam-y="'+to[1]+'"'+(dirtId!==null?' data-beam-dirt="'+dirtId+'"':''):'')+' viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M'+from[0]+' '+(from[1]-(kind==='ufo'?.7:5))+' L'+(to[0]-2)+' '+to[1]+' L'+(to[0]+2)+' '+to[1]+' Z" fill="'+color+'" fill-opacity=".28"/><path d="M'+from[0]+' '+(from[1]-(kind==='ufo'?.7:5))+' L'+to[0]+' '+to[1]+'" stroke="'+color+'" stroke-width=".65" stroke-dasharray="2 1"/><ellipse cx="'+to[0]+'" cy="'+to[1]+'" rx="3" ry="1.5" stroke="'+color+'" stroke-width=".55" fill="none"/></svg>'
}
function restPremiumActor106(a,r,jobs=[]){
 let id=a.id,role=a.role,home=role==='cash'?restCashHome137:role==='serve'?[50,28]:role==='order'?(r.orderWalk111?.staff===a.id?r.orderWalk111.lanes[0]?.pos||restOrderHome111:restOrderHome111):[38,75],g=jobs[0],c=role==='clean'?restCleanerState105(r,a):null,dirty=c&&r.dirt.find(q=>q.uid===c.target),busy=!!(g||dirty),targets=role==='order'?jobs.map(q=>({p:restOrderTarget111(q),g:q})):role==='serve'?jobs.map(q=>({p:[restSeat60(q.seat)[0]+(restSeat60(q.seat)[0]<50?10:-10),restSeat60(q.seat)[1]+2],g:q})):role==='cash'&&g?[{p:restCashSlots137[0],g}]:dirty?[{p:[dirty.x,dirty.y],dirtId:dirty.uid}]:[];
 if(role==='clean'&&dirty&&(id===22||id===24||id===21&&restSpecialActive106(a,r))){let q=r.dirt.find(v=>v.uid!==dirty.uid);if(q)targets.push({p:[q.x,q.y],dirtId:q.uid})}
 let target=targets[0]?.p||home,begin=g?g.at===r.clock:c?.phase==='walk',pos=role==='order'?(id===21||id===23||id===25?restOrderHome111:id===20&&busy&&!begin?target:g?restOrderPos109(g,r):home):id===21&&busy?[50,56]:id===20?(busy&&!begin?target:home):role==='clean'&&busy&&id!==23&&id!==25?target:role==='serve'&&busy&&id!==23&&id!==25?restServePosition62(g,r):home,cls='restActor60 restPremiumActor106 p'+id+(busy?' busy106':'')+(id===20&&busy?(begin?' vanish106':' appear106'):'');
 if(role==='cash'&&id!==21){pos=busy?restCashDesk137:restCashHome137;cls+=' restCashier137'+(busy?' typing137':'')}
 let h='<div data-rest-key="premium'+id+'" class="'+cls+'" style="left:'+pos[0]+'%;top:'+pos[1]+'%">'+restPremiumSprite106(id,busy?role:false)+'</div>';
 if(busy&&(id===21||id===23||id===25)){for(let i=0;i<targets.length;i++){let t=targets[i],kind=id===21?'ufo':id===23?'magic':'time';h+=restPremiumBeam106('beam'+id+'_'+i,pos,t.p,kind,t.dirtId??null);if(role==='serve'&&t.g&&t.g.state==='serving'){let q=t.g,pr=restClamp60((r.clock-q.at)/Math.max(1,q.until-q.at),0,1),x=pos[0]+(t.p[0]-pos[0])*pr,y=pos[1]-5+(t.p[1]-pos[1]+5)*pr,dish=restBy60(q.order);if(dish)h+='<div data-rest-key="floatDish'+q.uid+'" class="restTableDish62 restFlyingDish106" style="left:'+x+'%;top:'+y+'%">'+restDishArt68(dish)+'</div>'}}}
 if(busy&&(id===22||id===24)){for(let i=0;i<targets.length;i++){let t=role==='cash'?[78,30.5]:targets[i].p;h+='<div data-rest-key="clone'+id+'_'+i+'" class="restActor60 restClone106 p'+id+'" style="left:'+t[0]+'%;top:'+t[1]+'%">'+(id===22?restPremiumSprite106(id,role):'<span class="restTentacle106"></span>')+'</div>'}}
 if(id===25&&restSpecialActive106(a,r))h+='<div data-rest-key="timefield106" class="restTimeField106">TIME STOP</div>';
 return h
}


const restRoster104=[["ゴシック令嬢",38,64,58,40,52,"深紅のもてなし","service","serve"],["寡黙なストリート青年",56,32,62,57,45,"サイレントワーク","accuracy","cash"],["銀髪のクールメイド",43,47,72,40,53,"月光の精算","accuracy","cash"],["陽気なサーファー",54,72,35,51,40,"サニーサービス","service","serve"],["金髪のギャル",60,65,33,39,55,"ハイテンション","speed","serve"],["金髪の紳士",47,68,61,39,45,"ロイヤルエスコート","service","serve"],["茶髪のクールな女性",48,45,64,49,59,"クールオペレーション","accuracy","cash"],["眼鏡の読書家",32,48,76,38,66,"パーフェクトチェック","accuracy","cash"],["紺帽子の元気な青年",53,59,45,55,48,"スマイルダッシュ","speed","serve"],["電気工事の職人",60,39,62,66,41,"スパークメンテナンス","stamina","clean"],["お菓子職人",43,75,56,44,53,"スイートスマイル","service","serve"],["ピンク髪の青年",44,69,48,41,65,"ローズ・ハーモニー","service","serve"],["アザラシの着ぐるみ",34,58,44,72,57,"もふもふリカバリー","stamina","clean"],["タコ足吸盤模様の猫",72,58,36,38,64,"ねこの手ダッシュ","speed","clean"],["白髪の執事",42,66,75,41,35,"執事の流儀","accuracy","cash"],["ピンク髪のバニー",65,57,42,42,51,"ラビットステップ","speed","serve"],["青髪のパンク女子",62,38,54,57,52,"パンクラッシュ","speed","clean"],["麦わら帽子の旅人",56,56,38,75,41,"旅人の底力","stamina","clean"],["オレンジ髪のボーイッシュ女子",69,42,48,61,53,"フルスロットル","speed","clean"],["黄金ロボット",57,30,78,75,30,"ゴールド・システム","balance","cash"]];
const restParam104=[['speed','速度'],['service','接客'],['accuracy','正確性'],['stamina','体力'],['growth','成長力']];
const restSkillTypes104={
 warp106:{label:'作業速度 +24',enhanced:'作業速度 +36',boost:{speed:24}},beam106:{label:'速度 +16・配膳/清掃2件同時',enhanced:'速度 +24・配膳/清掃2件同時',boost:{speed:16}},split106:{label:'速度 +18・接客 +10',enhanced:'速度 +27・接客 +15',boost:{speed:18,service:10}},magic106:{label:'接客 +24・正確性 +16',enhanced:'接客 +36・正確性 +24',boost:{service:24,accuracy:16}},octo106:{label:'速度 +20・疲労回復12%',enhanced:'速度 +30・疲労回復18%',boost:{speed:20}},time106:{label:'客の待ち時間・全員の疲労増加停止・正確性 +12',enhanced:'客の待ち時間・全員の疲労増加停止・正確性 +18',boost:{accuracy:12}},
 speed:{label:'作業速度 +24',enhanced:'作業速度 +36',boost:{speed:24}},
 service:{label:'接客 +24・速度 +10・来店客の満足度 +5',enhanced:'接客 +36・速度 +15・来店客の満足度 +8',boost:{service:24,speed:10}},
 accuracy:{label:'正確性 +24・速度 +10',enhanced:'正確性 +36・速度 +15',boost:{accuracy:24,speed:10}},
 stamina:{label:'疲労 −18・速度 +12',enhanced:'疲労 −27・速度 +18',boost:{speed:12}},
 balance:{label:'速度・接客・正確性 +14',enhanced:'速度・接客・正確性 +21',boost:{speed:14,service:14,accuracy:14}}
};
/* 1.18: normal staff initial stats, individual permanent caps and hourly wages. Order: speed/service/accuracy/stamina/growth. */
const restPotential118=[[[8,23,18,9,14],[23,43,35,20,24],45],[[19,7,24,15,12],[48,22,55,40,28],60],[[21,26,42,19,24],[43,52,74,36,45],110],[[17,25,7,19,11],[39,55,22,38,26],50],[[22,25,8,9,17],[72,75,32,40,45],65],[[12,24,19,8,14],[28,43,38,19,23],40],[[23,20,35,24,32],[68,58,88,65,75],145],[[24,34,58,23,45],[52,64,95,55,82],200],[[19,21,12,20,13],[55,59,40,56,35],55],[[21,8,18,24,10],[44,20,40,55,25],60],[[21,40,29,22,26],[51,85,67,48,59],130],[[32,55,36,30,50],[81,99,83,75,91],235],[[7,17,11,28,15],[20,39,26,70,30],55],[[29,18,8,9,22],[100,96,95,94,100],65],[[42,62,76,37,41],[82,95,100,75,75],320],[[35,29,20,21,27],[74,64,48,47,61],120],[[34,18,29,32,25],[53,33,46,50,40],95],[[15,15,8,29,9],[32,32,18,55,23],45],[[52,26,37,47,32],[78,49,60,75,58],190],[[75,55,90,88,35],[100,95,100,100,90],400]];
function restStaffBase64(i){const v=restIsPremium106(i)?restPremium106[i-20].slice(1):restRoster104[i];let stats=restPotential118[i]?.[0]||v.slice(1,6);return {id:i,name:restStaffNames60[i],profile:v[0],speed:stats[0],service:stats[1],accuracy:stats[2],stamina:stats[3],growth:stats[4],special:v[6],skillType:v[7],recommended:v[8]}}
function restXPNeed104(lv){return 8*(Math.max(1,Math.min(50,lv))-1)**2}
function restStaffLevel104(a){return Math.min(50,1+Math.floor(Math.sqrt(Math.max(0,Number(a.xp)||0)/8)))}
function restCap118(a,k){let i=restParam104.findIndex(v=>v[0]===k),p=restPotential118[a.id];if(p)return p[1][i];let d=restStaffDef60(a.id);return Math.min(100,d[k]+Math.floor(49*(k==='growth'?.25:.75+d.growth/200)))}
function restPermanent104(a,k){const d=restStaffDef60(a.id),lv=restStaffLevel104(a),cap=restCap118(a,k),p=restPotential118[a.id];if(!p)return Math.min(cap,d[k]+Math.floor((lv-1)*(k==='growth'?.25:.75+d.growth/200)));let i=restParam104.findIndex(v=>v[0]===k),elite=p[1].reduce((n,v)=>n+v,0)>=475,finish=elite?46+(a.id*7+i*5)%5:36+(a.id*7+i*5)%15;return Math.min(cap,d[k]+Math.floor((cap-d[k])*Math.min(1,(lv-1)/(finish-1))+1e-9))}
function restIsMax118(a,k){return restPermanent104(a,k)>=restCap118(a,k)}
function restProgress104(a){let lv=restStaffLevel104(a),xp=Math.max(0,Number(a.xp)||0),lo=restXPNeed104(lv),hi=restXPNeed104(lv+1);return {lv,xp:lv===50?0:xp-lo,next:lv===50?0:hi-lo,remaining:lv===50?0:Math.max(0,hi-xp),percent:lv===50?100:Math.min(100,(xp-lo)/(hi-lo)*100)}}
function restGain104(r,a,points){if(!a||a.active===false||restStaffLevel104(a)>=50)return false;let before=restStaffLevel104(a),carry=(Number(a.xpCarry104)||0)+points*(.75+restPermanent104(a,'growth')/100)*(before<10?1:before<25?.75:before<40?.5:.35),gain=Math.floor(carry+1e-9);a.xpCarry104=Math.max(0,carry-gain);a.xp=Math.min(restXPNeed104(50),Math.max(0,Number(a.xp)||0)+gain);let after=restStaffLevel104(a);if(after>before){a.levelNotice104='Lv.'+after+' に成長！'+(before<10&&after>=10?' 必殺技習得！':before<25&&after>=25?' 必殺技強化！':'');a.levelNoticeUntil104=r.clock+12}return gain>0}
function restPower104(a){return restStaffLevel104(a)>=25?1.5:1}
function restBoost104(a,k,r){if(restStaffLevel104(a)<10||!(a.skillUntil104>r?.clock))return 0;return Math.round((restSkillTypes104[restStaffDef60(a.id).skillType].boost[k]||0)*restPower104(a))}
function restStaffDuty104(r,a){a.duty104=Math.max(0,Number(a.duty104)||0)+1;let changed=false;if(a.duty104>=15){a.duty104-=15;restGain104(r,a,1);changed=true}
 if(restStaffLevel104(a)<10)return changed;
 a.skillCharge104=Math.min(60,Math.max(0,Number(a.skillCharge104)||0)+1);
 if(a.skillCharge104<60)return changed;
 a.skillCharge104=0;a.skillUntil104=r.clock+20;
 const d=restStaffDef60(a.id),power=restPower104(a);
 if(d.skillType==='octo106')a.fatigue=Math.max(0,(a.fatigue||0)-Math.round(12*power));
 if(d.skillType==='stamina')a.fatigue=Math.max(0,(a.fatigue||0)-Math.round(18*power));
 if(d.skillType==='service')for(const g of r.guests){if(g.state!=='leave')g.satisfaction=restClamp60((Number(g.satisfaction)||0)+Math.round(5*power))}
 return true
}

const restRankBands114=[['SS',95,'#ffe08a'],['S',80,'#f6bd70'],['A',65,'#d4a9ff'],['B',50,'#8dd7ff'],['C',35,'#a9dc8c'],['D',20,'#d0d9dc'],['E',0,'#b4a7a0']];
function restRank114(v){return restRankBands114.find(row=>Math.max(0,Math.min(100,Number(v)||0))>=row[1])}
function restOverall114(a){let vals=restParam104.map(([k])=>restPermanent104(a,k)),avg=vals.reduce((n,v)=>n+v,0)/vals.length;return {avg,rank:restRank114(avg)}}
function restRankBadge114(a){let {avg,rank}=restOverall114(a);return '<div class="restRankBadge114 rank'+rank[0]+'114" style="--rank114:'+rank[2]+'" aria-label="総合ランク '+rank[0]+'、平均能力 '+avg.toFixed(1)+'"><small>総合ランク</small><strong>'+rank[0]+'</strong><span>'+avg.toFixed(1)+' / 100</span></div>'}
function restRadar104(a){
 const cx=150,cy=111,rad=60,pt=(i,v)=>{let angle=-Math.PI/2+i*Math.PI*2/5;return [cx+Math.cos(angle)*rad*v/100,cy+Math.sin(angle)*rad*v/100]},poly=v=>v.map((n,i)=>pt(i,n).map(x=>x.toFixed(1)).join(',')).join(' '),vals=restParam104.map(([k])=>restPermanent104(a,k));
 let h='<svg class="restRadar104 restRadar114" viewBox="0 0 300 210" role="img" aria-label="'+restParam104.map(([k,n],i)=>n+' '+restRank114(vals[i])[0]+' '+vals[i]+(vals[i]>=restCap118(a,k)?' MAX':'/100')).join('、')+'">';
 h+=[20,40,60,80,100].map(v=>'<polygon points="'+poly(Array(5).fill(v))+'" fill="none" stroke="'+(v===100?'#85918a':'#45616a')+'" stroke-width="'+(v===100?1.4:1)+'"/>').join('');
 h+=restParam104.map((_,i)=>{let [x,y]=pt(i,100);return '<path d="M150 111 L'+x.toFixed(1)+' '+y.toFixed(1)+'" stroke="#45616a"/>'}).join('');
 h+='<polygon points="'+poly(vals)+'" fill="#e8bf65" fill-opacity=".26" stroke="#f7d478" stroke-width="2"/>';
 h+=restParam104.map(([k,n],i)=>{let [vx,vy]=pt(i,vals[i]),[lx,ly]=[[150,10],[249,61],[214,165],[86,165],[51,61]][i],rank=restRank114(vals[i]),max=vals[i]>=restCap118(a,k);return '<circle cx="'+vx.toFixed(1)+'" cy="'+vy.toFixed(1)+'" r="3" fill="#ffdc85"/><text x="'+lx+'" y="'+ly+'" text-anchor="middle" fill="#dce9e5" font-size="11">'+n+'</text><text x="'+lx+'" y="'+(ly+20)+'" text-anchor="middle" fill="'+rank[2]+'" font-size="21" font-weight="bold">'+rank[0]+'</text><text x="'+lx+'" y="'+(ly+34)+'" text-anchor="middle" fill="#e1d7b9" font-size="10">'+vals[i]+(max?' <tspan fill="#ff756e" font-weight="900">MAX</tspan>':' / 100')+'</text>'}).join('');
 return h+'</svg>'
}

/* 1.38: visual-only skill feedback. Derive all effects from the existing saved timer. */
const restSkillLines138=["紅茶より熱いおもてなしですわ！","……本気だ。","精算精度、限界突破。","接客のビッグウェーブだ！","テンション、盛ってくよ！","優雅に参りましょう！","無駄を削ぎ落とすわ。","注文票、完全解読。","全力でいっらっしゃいませ！","出力上げるぞ、ブレーカー注意！","甘さも笑顔も増量です！","愛を運びます。皿も！","もふもふ充電、完了。","猫の手、全開にゃ！","お任せを。完璧に。","ぴょん！ 加速するよ！","仕事もロックに決める！","まだまだ旅は終わらない！","全速力で片付ける！","ピピッ。黄金モード起動。","ヒュルル……壁など無い……","ピポッ！ 全方位作業モード！","ぷるっ！ ぼくが増えた！","古の魔力よ、皿を導け！","ヌルルッ！ 八足全開たこ！","カチッ……時よ、止まれ。"];
const restSkillPalette138={warp106:['ghost','#c2d9ff'],beam106:['ufo','#83f7d4'],split106:['slime','#a9ef8a'],magic106:['magic','#d4a4ff'],octo106:['octo','#ffa7a1'],time106:['time','#a9dfff']};
function restSkillActive138(a,r){return !!(r.open&&a&&a.active!==false&&restStaffLevel104(a)>=10&&Number(a.skillUntil104)>r.clock)}
function restSkillGauge138(a,r){let lv=restStaffLevel104(a);if(lv<10)return '';let active=restSkillActive138(a,r),charge=Math.max(0,Math.min(60,Number(a.skillCharge104)||0)),left=active?Math.max(0,Math.min(20,a.skillUntil104-r.clock)):0,pct=active?left*5:charge/60*100,label=active?'⚡ 発動中・残り '+left+'秒':(!r.open||r.closing67||a.active===false?'充電停止':'自動発動まで '+(60-charge)+'秒');return '<div class="restSkillGauge138'+(active?' active138':'')+'"><span>'+label+'</span><div role="progressbar" aria-label="'+(active?'必殺技の残り時間':'必殺技チャージ')+'" aria-valuemin="0" aria-valuemax="'+(active?20:60)+'" aria-valuenow="'+(active?left:charge)+'"><i style="width:'+pct.toFixed(1)+'%"></i></div></div>'}
function restSkillActorFx138(a,r,x){let d=restStaffDef60(a.id),[kind,color]=restSkillPalette138[d.skillType]||['gold','#f4d080'],intro=a.skillUntil104-r.clock>16,edge=x>=67?' right138':x<=33?' left138':'',glyph={ghost:'◇',ufo:'▱',slime:'●',magic:'✦',octo:'●',time:'◷',gold:'✦'}[kind],bits=Array.from({length:6},(_,i)=>'<i style="--bit-x:'+(i*37%81+9)+'%;--bit-y:'+(i*29%56+12)+'%;--bit-delay:-'+(i*137)+'ms">'+glyph+'</i>').join('');
 return '<span class="restSkillVisual138 fx_'+kind+'138'+edge+(intro?' intro138':'')+'" style="--skill-color138:'+color+'" aria-hidden="true"><span class="restSkillRing138"></span><span class="restSkillBits138">'+bits+'</span>'+(intro?'<span class="restSkillCall138"><b>'+restEsc67(d.special)+'</b><small>'+restEsc67(restSkillLines138[a.id]||'いくぞ！')+'</small></span>':'')+'</span>'
}
function restDecorateSkillActors138(html,r){
 if(!r.open)return html;
 const active=r.staff.filter(a=>restSkillActive138(a,r));if(!active.length)return html;
 return html.replace(/<div\b[^>]*>/g,tag=>{let key=tag.match(/data-rest-key="([^"]+)"/)?.[1],cls=tag.match(/class="([^"]+)"/)?.[1]||'';if(!cls.split(/\s+/).includes('restActor60')||!key)return tag;let a=active.find(v=>key==='staff'+v.id||key==='premium'+v.id||key==='order110'&&v.role==='order'&&!restIsPremium106(v.id)||key==='server62'&&v.role==='serve'&&!restIsPremium106(v.id));if(!a)return tag;let x=Number(tag.match(/left:([\d.]+)%/)?.[1]||50);return tag.replace('class="','class="restSkillActor138 ')+restSkillActorFx138(a,r,x)})
}
function restSkillCard104(a,r){const d=restStaffDef60(a.id),lv=restStaffLevel104(a),type=restSkillTypes104[d.skillType],active=restSkillActive138(a,r),charge=Math.max(0,Math.min(60,Number(a.skillCharge104)||0));return '<div data-skill-card138="'+a.id+'" class="restSkillCard104 '+(active?'active104':'')+'"><b>'+ (lv<10?'🔒 Lv.10で解放':active?'⚡ 発動中':lv>=25?'◆ 強化済み':'◆ 習得済み')+'　'+d.special+'</b><small>'+ (lv>=25?type.enhanced:type.label)+'／20秒'+(lv<25?'・Lv.25で強化':'')+'</small>'+(lv<10?'<small>あと '+(10-lv)+' レベル</small>':restSkillGauge138(a,r))+'</div>'}
function restLive104(r){return '<div class="restLiveGrid104">'+r.staff.map(a=>{let p=restProgress104(a),d=restStaffDef60(a.id),active=restSkillActive138(a,r);return '<div class="restLiveStaff104 '+(active?'active104':'')+'">'+restSprite60(a.id,'staff',a.role)+'<div><b>'+d.name+' Lv.'+p.lv+' <span class="restLiveRank114" style="color:'+restOverall114(a).rank[2]+'">'+restOverall114(a).rank[0]+'</span></b><small>'+restRoles64[a.role]+' ｜ '+(p.lv===50?'MAX':p.xp+'/'+p.next+' XP')+'</small><div class="restXP104"><i style="width:'+p.percent+'%"></i></div><small>'+(a.levelNoticeUntil104>r.clock?a.levelNotice104:active?'⚡ '+d.special+' '+(a.skillUntil104-r.clock)+'秒':p.lv>=10?'必殺技まで '+(60-Math.max(0,Math.min(60,Number(a.skillCharge104)||0)))+'秒':'Lv.10で必殺技')+'</small>'+restSkillGauge138(a,r)+restFatigueHTML105(a,r)+'</div></div>'}).join('')+'</div>'}

const restStaffOrder64=Array.from({length:20},(_,i)=>i).sort((i,j)=>{let score=k=>(35+(k*17+8)%61)*3+(35+(k*23+16)%61)*2+(35+(k*13+24)%61)*2+(45+(k*19+12)%51)+(45+(k*11+3)%51);return score(i)-score(j)||i-j});
const restWages64=[35,40,45,50,60,70,80,90,105,120,140,160,185,210,235,260,290,320,350,400];
const restStaffDef60=i=>({...restStaffBase64(i),wage:restIsPremium106(i)?restPremium106[i-20][10]:(restPotential118[i]?.[2]||35)});
const restRoles64={cash:'レジ',order:'注文受付',serve:'配膳',clean:'清掃'};
function restNormalizeStaff103(r){
 if(!Array.isArray(r.staffArchive103))r.staffArchive103=[];
 const old=r.staff, kept=[], used=new Set();
 for(const role of ['cash','order','serve','clean']){
  const candidates=old.filter(a=>a&&a.role===role&&Number.isInteger(a.id)&&a.id>=0&&(a.id<20||restPremiumAvailable106(r,a.id))&&!used.has(a.id));
  const a=candidates.find(a=>a.active!==false)||candidates[0];
  if(a){kept.push(a);used.add(a.id)}
 }
 if(old.length!==kept.length||old.some(a=>!kept.includes(a))){
  for(const a of old)if(a&&!kept.includes(a)&&!used.has(a.id)&&!r.staffArchive103.some(v=>v.id===a.id))r.staffArchive103.push({...a,active:false});
  r.staff=kept;r.open=false;r.pause64='雇用枠が4人固定になりました。余剰スタッフは記録を保存して勤務から外しました。';
 }
}
function restStaffSlots103(r){
 const n=['cash','order','serve','clean'].filter(role=>restEmployee60(r,role)).length;
 return '<div class="restStaff103Notice"><b>開店条件：4人必須（'+n+'/4）</b><div class="restStaff103Slots">'+['cash','order','serve','clean'].map(role=>{let a=r.staff.find(v=>v.role===role),ready=a&&a.active!==false;return '<div class="restStaff103Slot '+(ready?'ready':'empty')+'"><b>'+restRoles64[role]+'</b>'+(a?restSprite60(a.id,'staff',role):'')+'<small>'+(a?restStaffNames60[a.id]+(ready?'・勤務中':'・休憩中'):'未採用')+'</small></div>'}).join('')+'</div><small>各担当1人ずつ、合計4人まで。未配置・休憩中のスタッフがいる場合は開店できません。</small>'+(restTab60!=='hire'&&n<4?b10('求人へ','restTab60:hire'):'')+(r.staffArchive103?.length?'<small>旧バージョンの余剰スタッフ '+r.staffArchive103.length+'人の経験記録を保存済み。再応募時に引き継ぎます。</small>':'')+'</div>';
}
function restMissing64(r){return Object.keys(restRoles64).filter(k=>!restEmployee60(r,k))}
function restWageTotal64(r){return r.staff.filter(a=>a.active!==false).reduce((n,a)=>n+restStaffDef60(a.id).wage,0)}
function restPause64(r,why){r.recoverAt105=now();r.open=false;r.pause64=why;restModalClose64Safe()}
function restModalClose64Safe(){if(typeof document!=='undefined')restModalClose61()}
function restTut64(r){if(!r.tutorial64||typeof r.tutorial64!=='object')r.tutorial64={done:false,uid:null,stage:0};return r.tutorial64}
function restTutFollow64(r,g){let t=restTut64(r);if(t.done||t.uid!==g.uid)return;let stage={cook:3,servewait:4,serving:4,eat:5,reaction:5,walkcash:6,cashwait:6,cashwork:6}[g.state];if(stage)t.stage=Math.max(t.stage,stage)}
function restTutHtml64(r){let t=restTut64(r),missing=restMissing64(r),n=missing.length?0:!r.open?1:Math.max(2,t.stage),msg=['求人でレジ・注文・配膳・清掃を各1人採用しましょう。','閉店中に料理を作り置きし、メニューで登録して開店しましょう。','お客様が✋を出すと注文受付スタッフが自動で注文を伺います。','注文受付係が客席で注文を送信し、配膳係が作り置きの料理を運びます。','配膳スタッフが完成した料理を客席に運びます。','食事のあとに 😋♫・🙂・🤢 が表示されます。','レジ担当が会計を終えるまで見届けましょう。'][n];
let roles='<div class="restRoles64">'+Object.keys(restRoles64).map(k=>'<span class="'+(missing.includes(k)?'missing64':'ready64')+'">'+(missing.includes(k)?'未配置 ':'✓ ')+restRoles64[k]+'</span>').join('')+'</div>';
if(t.done)return '<div class="restHelp117">'+(r.pause64?'<p>'+restEsc67(r.pause64)+'</p>':'')+b10('？ 遊び方','restTutReset64')+'</div>';
return '<div class="restTutorial64"><b>はじめてのレストラン　'+(n+1)+'/7</b><div class="restTutProgress64"><i style="width:'+((n+1)/7*100)+'%"></i></div>'+roles+'<p>'+msg+'</p>'+(n===0&&restTab60!=='hire'?b10('求人へ','restTab60:hire'):n===1&&restTab60!=='service'?b10('営業へ','restTab60:service'):'')+(r.pause64?'<p>'+r.pause64+'</p>':'')+'</div>'}
function restTutDone64(r,g,paid){let t=restTut64(r);if(t.done||t.uid!==g.uid)return;if(paid){t.done=true;t.stage=7;r.tutCongrats64=true}else{t.uid=null;t.stage=2}}
const restClamp60=(n,a=0,b=100)=>Math.max(a,Math.min(b,n));
let restStaffFocus117=-1,restTab60='service',restSelected60=-1,restPick60=[],restMethod60='焼く',restLastPaint60=0;
function restState60(){
 if(!s.restaurant60||typeof s.restaurant60!=='object')s.restaurant60={open:false,clock:0,seq:0,spawn:0,rep:25,aff:Array(restNames60.length).fill(0),visits:Array(restNames60.length).fill(0),guests:[],dirt:[],staff:[],known:[],secret:[],hints:[],master:{},dishes:[],chefUntil:0,cashUntil:0,sales:0,tips:0,wages:0,cost:0,served:0,upset:0,failed:0,day:'',daySales:0,dayTips:0,dayWages:0,dayCost:0,dayServed:0,dayUpset:0,dayHints:0,trophies:[],skin:[]};
 let r=s.restaurant60;
 for(let k of ['aff','visits','guests','dirt','staff','known','secret','hints','dishes','trophies','skin'])if(!Array.isArray(r[k]))r[k]=[];
 while(r.aff.length<restNames60.length)r.aff.push(0);while(r.visits.length<restNames60.length)r.visits.push(0);
 if(!r.master||typeof r.master!=='object')r.master={};
 if(!r.prices61||typeof r.prices61!=='object')r.prices61={};if(!Array.isArray(r.notices61))r.notices61=[];if(!r.prep61||typeof r.prep61!=='object')r.prep61=null;
 for(let k of ['clock','seq','spawn','rep','chefUntil','cashUntil','sales','tips','wages','cost','served','upset','failed','daySales','dayTips','dayWages','dayCost','dayServed','dayUpset','dayHints'])if(!Number.isFinite(r[k]))r[k]=0;
 restNormalizeStaff103(r);restRecovery105(r);restTut64(r);if(r.open&&restMissing64(r).length){r.open=false;r.pause64='スタッフが不足しています。求人から配置してください。'}
 if(r.day!==dkey10()){r.day=dkey10();for(let k of ['daySales','dayTips','dayWages','dayCost','dayServed','dayUpset','dayHints'])r[k]=0}
 return r
}
function restStars60(id,r=restState60()){let n=r.master[id]||0;return n>=60?5:n>=30?4:n>=15?3:n>=5?2:n>=1?1:0}
function restQuality60(item,p,idx){return ({N:0,R:1,LR:4}[p.label]??0)}
function restBaseID60(id){return /^(egg|milk|pork)_\d+$/.test(id)?id.split('_')[0]+'_0':id}

function restItems60(){return invItems27().filter(a=>['crop','animal','fish','fruit'].includes(a.cat)&&a.sub!=='wool'&&a.sub!=='loot')}
function restPlan60(a,items=restItems60(),high=false){if(!a)return null;let out=[];for(let id of a[4]){let options=items.filter(v=>restBaseID60(v.id)===id).flatMap(item=>item.parts.map((p,i)=>({item,p,i,quality:restQuality60(item,p,i)}))).filter(v=>v.p.count()>0).sort((x,y)=>high?y.quality-x.quality||(y.p.price||0)-(x.p.price||0):x.quality-y.quality||(x.p.price||0)-(y.p.price||0));if(!options.length)return null;out.push({id:options[0].item.id,part:options[0].i})}return out}

function restConsume60(picks,items=restItems60()){if(!Array.isArray(picks)||!picks.length||picks.length>5||new Set(picks.map(p=>p.id)).size!==picks.length)return null;let arr=picks.map(q=>{let item=items.find(a=>a.id===q.id),p=item?.parts[q.part];return p&&p.count()>0?{item,p,quality:restQuality60(item,p,q.part)}:null});if(arr.some(x=>!x))return null;let quality=arr.reduce((n,x)=>n+x.quality,0)/arr.length,cost=arr.reduce((n,x)=>n+Math.round(x.p.price||0),0);for(let x of arr)x.p.take(1);return {quality,cost}}
function restTheme60(t=now()){let d=new Date(t+9*3600000),types=['fish','veg','sweet','fruit','egg','meat','all'];return types[(d.getUTCFullYear()*12+d.getUTCMonth())%types.length]}



function restKnown60(a,r=restState60()){return !!a&&(a[6]==='public'||a[6]==='hidden'&&r.known.includes(a[0])||a[6]==='secret'&&r.secret.includes(a[0]))}
/* v0.83: reference labour 660 G / 60 active seconds, 3 paid dishes per minute. Price includes a profit buffer; quality and custom prices retain existing rules. */
function restLabor82(a){return 320+35*(Math.max(1,Math.min(5,Number(a?.[5])||1))-1)}
function restPrice60(a,m){let cost=Math.max(0,Number(m?.cost)||0),rate=a?.[6]==='secret'?1.95:1.80;return Math.max(320,Math.round((cost*rate+restLabor82(a))/10)*10)}
function restMaterialBase82(a,items=restItems60()){return a[4].reduce((sum,id)=>{let item=items.find(q=>q.id===id);return sum+Math.max(1,Math.round(item?.parts[0]?.price||15))},0)}
function restCustom82(a,r){let n=r.prices61[a[0]];return Number.isSafeInteger(n)&&n>=1&&n<=999999}
function restDishPrice82(a,r,quality=0,cost){let base=restMenuPrice61(a,r)*restRate67(quality);return Math.round(!restCustom82(a,r)&&Number.isFinite(cost)?Math.max(base,restPrice60(a,{cost})):base)}
function restScore60(a,quality,stars,theme=restTheme60()){return restClamp60(Math.round(stars*5+restClamp60(quality,0,4)*8.75+a[5]*5+(theme==='all'||a[2]===theme?15:0)))}
function restFinishDish60(a,m,r=restState60()){r.master[a[0]]=(r.master[a[0]]||0)+1;let stars=restStars60(a[0],r);return {id:a[0],quality:m.quality,stars,score:restScore60(a,m.quality,stars),cost:m.cost,value:restDishPrice82(a,r,m.quality,m.cost),at:now(),uid:++r.seq}}

const restTimes61=[8,15,25,35,45];
function restDuration61(a){return a?restTimes61[a[5]-1]||15:15}
/* v0.84: price perception is separate from flavour. All prices are relative to the same quality-adjusted recommended quote. */
function restPriceTolerance84(a,r,g,estimate){
 let d=restGuestDef60(g.id),q=Math.max(0,Number(estimate?.quality)||0),stars=estimate?.stars??restStars60(a[0],r),pref=restPrefMatch155(a,d),aff=Number(r.aff?.[g.id])||0;
 let kind=({ '気長':0,'せっかち':-.10,'食通':-.12,'気さく':.06,'きれい好き':-.05,'食いしん坊':pref?.20:.08 })[d.kind]||0;
 let service=r.staff.filter(x=>x.active!==false).map(x=>restSkill60(x,'service')),avg=service.length?service.reduce((x,y)=>x+y,0)/service.length:50;
 return restClamp60(1+kind+(!restIsVIP153(g.id)&&g.id%7===0?-.16:0)+(d.vip?.22:0)+(pref?.08:0)+Math.min(.20,stars*.04)+Math.min(.12,q*.03)+Math.min(.12,aff*.0012)+Math.max(0,(r.rep-25)*.002)+Math.min(.08,(r.decor67||0)*.002)+Math.max(0,(avg-60)*.003)+(a[6]==='secret'?.08:0)+(typeof creativeBy70!=='undefined'&&creativeBy70.has(a[0])?.05:0),.75,1.65)
}
function restPriceBand84(ratio){
 if(ratio<=.8)return {name:'お得',chance:1,line:'このお値段、お得だね！',reject:'今日はやめておこう。',penalty:0,bonus:5};
 if(ratio<=1.2)return {name:'適正',chance:1,line:'ちょうどいいお値段ね！',reject:'今日はやめておこう。',penalty:0,bonus:0};
 if(ratio<=1.5)return {name:'やや高め',chance:.85,line:'少し高いけど、食べてみよう。',reject:'少し高いから、今日はやめよう。',penalty:8,bonus:0};
 if(ratio<=2)return {name:'高め',chance:.55,line:'この値段なら味に期待するよ。',reject:'この値段はちょっと厳しいな。',penalty:20,bonus:0};
 if(ratio<=3)return {name:'かなり高い',chance:.18,line:'特別な一皿を期待しています。',reject:'さすがに高すぎない？',penalty:38,bonus:0};
 return {name:'高すぎる',chance:.025,line:'相当な料理を期待します。',reject:'この値段じゃ注文できないよ！',penalty:55,bonus:0}
}
function restPriceOffer84(a,r,g,normal=false,estimate=restEstimateOrder69(a,r,g,normal)){
 if(!a||!estimate)return null;
 let quality=Number(estimate.quality)||0,cost=Number(estimate.cost),base=restDefault61(a),fairBase=Math.max(base*restRate67(quality),Number.isFinite(cost)?restPrice60(a,{cost}):0),mult=(g.special&&!normal?1.25:1)*(restIsVIP153(g.id)?1.15:1),fair=Math.max(1,Math.round(fairBase*mult)),quote=restQuote61(a,g,normal,r,quality,Number.isFinite(cost)?cost:undefined),ratio=quote/fair,tolerance=restPriceTolerance84(a,r,g,estimate),effective=ratio<=1.2?ratio:1.2+(ratio-1.2)/tolerance,band=restPriceBand84(effective),chance=ratio>=4?0:ratio>3?Math.min(.08,band.chance):band.chance;
 return {...band,chance,ratio,effective,quote,fair,quality,normal}
}
function restPriceSpeech84(g,r,line){g.speech69={line,until:r.clock+5};delete g.shareReply69}
function restPriceDecline84(r,g,offer,rng=Math.random){
 if(r.session67)r.session67.priceDeclined84=(r.session67.priceDeclined84||0)+1;
 g.priceRejected84=true;g.value=0;restLeave60(r,g,false,rng);restPriceSpeech84(g,r,offer.reject);return false
}
function restPriceAccept84(r,g,offer,rng=Math.random){
 if(!offer)return true;
 if(!Number.isFinite(g.priceRoll84))g.priceRoll84=rng();
 if(g.priceRoll84>=offer.chance)return restPriceDecline84(r,g,offer,rng);
 g.priceOffer84=offer;g.quote61=offer.quote;g.orderLine69=offer.line;restPriceSpeech84(g,r,offer.line);return true
}
function restPriceThink84(r,g,rng=Math.random){
 let a=restBy60(g.order),offer=restPriceOffer84(a,r,g);
 if(!restPriceAccept84(r,g,offer,rng))return false;
 restChange60(g,'call',r);
 if(offer){g.orderLine69=offer.line;restPriceSpeech84(g,r,offer.line)}return true
}
function restPriceAfterEat84(r,g){
 if(g.priceRated84||!g.priceOffer84)return;
 g.priceRated84=true;let o=g.priceOffer84,penalty=Math.max(0,o.penalty-(g.taste62==='good'?8:0)),bonus=g.taste62==='bad'?0:o.bonus;
 g.satisfaction=restClamp60(g.satisfaction+bonus-penalty);
 if(o.ratio<=.8&&g.taste62!=='bad'){g.priceCheap84=true;restPriceSpeech84(g,r,'この値段でこの味！ また来たいな。')}
 else if(penalty>=15){restPriceSpeech84(g,r,g.taste62==='good'?'おいしいけど、少し高かったな。':'値段に見合う料理がよかったな。');if(r.session67)r.session67.priceUnhappy84=(r.session67.priceUnhappy84||0)+1}
 else if(o.penalty&&g.taste62==='good')restPriceSpeech84(g,r,'この味なら納得のお値段！')
}

function restDefault61(a,items=restItems60()){return restPrice60(a,{cost:restMaterialBase82(a,items)})}
function restMenuPrice61(a,r=restState60()){let n=r.prices61[a[0]];return Number.isSafeInteger(n)&&n>=1&&n<=999999?n:restDefault61(a)}
function restSetPrice61(r,id,n){let a=restBy60(id);if(!restKnown60(a,r)||!Number.isSafeInteger(n)||n<1||n>999999)return false;if(n===restDefault61(a))delete r.prices61[id];else r.prices61[id]=n;return true}
function restQualityLabel61(q){let n=Number(q)||0;return n>=4?'LR':n>=1?'R':'N'}
function restQuote61(a,g,normal=false,r=restState60()){return Math.round(restMenuPrice61(a,r)*(g.special&&!normal?1.25:1)*(restIsVIP153(g.id)?1.15:1))}
function restChefBusy61(r){return r.guests.some(g=>g.state==='cook'&&g.pending61)}
function restNotice61(r,d,g=null,found=false){r.notices61.push({uid:++r.seq,dish:d?.id||'',quality:d?.quality||0,stars:d?.stars||0,value:d?.value||0,score:d?.score||0,guest:g?.id??-1,found,failed:!d});if(r.notices61.length>30)r.notices61.shift()}
function restCompletePrep61(r,t=now()){let p=r.prep61;if(!p||t<p.end)return false;r.prep61=null;let a=restBy60(p.id);if(!a){r.failed++;restNotice61(r,null);return true}let found=!restKnown60(a,r);if(found&&a[6]==='hidden')r.known.push(a[0]);let dish=restFinishDish60(a,p.material,r);r.dishes.push(dish);restNotice61(r,dish,null,found);return true}
function restPrepHtml61(r){let p=r.prep61;if(!p)return '<div class="restPrep61"><b>厨房：'+(r.guests.some(g=>g.state==='cook')?'注文調理中':'調理できます')+'</b><small>料理は1品ずつ調理します。</small></div>';let a=restBy60(p.id);return '<div class="restPrep61"><b>調理中：'+(p.research?'レシピ研究':a?.[1]||'料理')+'</b><span id="restPrepTime61">あと '+Math.max(0,Math.ceil((p.end-now())/1000))+'秒</span><div class="restProgress61"><i id="restPrepBar61" style="width:'+restClamp60((now()-p.start)/(p.end-p.start)*100)+'%"></i></div></div>'}
let restPriceEdit61='',restModalKey61='';
function restModalClose61(){let el=$('restModal61');if(el)el.hidden=true;restModalKey61='';restSelected60=-1;restPriceEdit61=''}
function restModal61(r,force=false){let el=$('restModal61');if(!el){el=document.createElement('div');el.id='restModal61';el.hidden=true;el.addEventListener('click',ev=>{let b=ev.target.closest('[data-a]');if(!b||b.disabled)return;let [cmd,x,y]=b.dataset.a.split(':');restCommand60(cmd,x,y)});$('app').appendChild(el)}
 if(!['restaurant52','creative71'].includes(panel)||r.closeExit69||panel==='restaurant52'&&(!restVisible122()||r.pendingReport110)){restModalClose61();return}
 let g=r.guests.find(q=>q.uid===restSelected60&&['call','cashwait'].includes(q.state)),a=restBy60(restPriceEdit61),n=r.notices61[0],key='',h='';
 if(g){let d=restGuestDef60(g.id),recipe=restBy60(g.order);if(!recipe)return;key='g'+g.uid+':'+g.state;h='<div class="restPopup61 order61"><button class="restPopClose61" data-a="v10restDismiss61" aria-label="閉じる">×</button><div class="restPopTitle61">'+(g.state==='call'?'ご注文':'お会計')+'</div><div class="restPopGuest61">'+restSprite60(g.id)+'<div><b>'+(d.vip?'VIP ｜ ':'')+d.name+'</b><small>'+d.kind+' ｜ 好感度 '+r.aff[g.id]+'/100</small></div></div>';
 if(g.state==='call'){let fresh=restFresh69(g,false),estimate=restEstimateOrder69(recipe,r,g,false),price=restQuote61(recipe,g,false,r,estimate?.quality||0,estimate?.cost),ready=!fresh&&!!estimate,dur=restDuration61(recipe);h+='<div class="restPopTalk61">'+(restEsc67(g.orderLine69||(g.extra67?'もう一品お願いします！':g.off67?'メニューにはないけど、こちらをお願いできる？':g.special?'今日は上質な食材を使った料理が食べたいな！':'こちらをお願いします。')))+'</div><div class="restPopDish61">'+restDishArt68(recipe)+'<div><b>'+restName67(recipe,r)+'</b><strong>'+fmt(price)+' G</strong><small>'+ (ready?'作り置きあり・すぐ配膳':fresh?'注文後に調理 '+dur+'秒':'作り置き売り切れ')+(g.special?' ｜ 特別注文':'')+'</small></div></div><div class="restPopButtons61">'+b10(g.special?'特別注文を受ける':'注文を受ける','restAccept60:'+g.uid,!estimate)+ (g.special?b10('通常品質で提案する','restNormal60:'+g.uid):'')+b10('注文をお断りする','restDecline60:'+g.uid)+'</div><small id="restOrderError61" role="status"></small>'}
 else h+='<div class="restPopDish61"><b>お会計 '+fmt(g.value)+' G</b></div>'+b10('会計する','restPay60:'+g.uid);h+='</div>';
 }else if(a&&restKnown60(a,r)){key='price'+a[0];let p=restMenuPrice61(a,r),base=restDefault61(a);h='<div class="restPopup61 price61"><button class="restPopClose61" data-a="v10restDismiss61">×</button><div class="restPopTitle61">販売価格を設定</div><div class="restPopDish61">'+restDishArt68(a)+'<b>'+a[1]+'</b></div><small>おすすめ価格 '+fmt(base)+' G</small><small>参考原価 '+fmt(restMaterialBase82(a))+' G ｜ 運営費・利益確保分 '+fmt(restLabor82(a))+' G / 皿</small><small>おすすめ価格は原価と運営費を含みます。'+(restCustom82(a,r)?'現在は手動設定です。':'自動価格を適用中です。')+'</small><label class="restNameField67">メニュー表示名<input id="restNameInput67" maxlength="24" value="'+restEsc67(r.names67[a[0]]||a[1])+'"></label><div class="restPriceInput61"><button data-a="v10restPriceStep61:-10">−10</button><input id="restPriceInput61" type="number" min="1" max="999999" step="1" inputmode="numeric" value="'+p+'" aria-label="販売価格"><button data-a="v10restPriceStep61:10">＋10</button></div>'+b10('おすすめ価格に戻す','restPriceReset61')+b10('この価格で保存する','restPriceSave61')+'<small id="restOrderError61" role="status"></small><small>新しい注文から反映。おすすめ価格で保存すると自動価格に戻ります。値上げすると注文率や価格満足度が下がることがあります。高品質・評判・常連客は高めの価格を許容します。</small></div>';
 }else if(n){key='done'+n.uid;let a=restBy60(n.dish);h='<div class="restPopup61 done61"><div class="restPopTitle61">'+(n.failed?'研究調理完了！':n.found?'NEW！ レシピ発見！':'料理完成！')+'</div>'+(a?'<div class="restPopResult61">'+restDishArt68(a)+'<b>'+a[1]+'</b><strong class="restQuality61 rank'+restQualityLabel61(n.quality)+'">'+restQualityLabel61(n.quality)+' 品質</strong><span class="restStars61">'+'★'.repeat(restClamp60(n.stars,0,5))+'☆'.repeat(5-restClamp60(n.stars,0,5))+'</span><small>熟練度 '+n.stars+'/5 ｜ 食材品質 '+Number(n.quality).toFixed(1)+'/4</small><small>'+(n.guest>=0?restNames60[n.guest]+'へ提供':'作り置きに追加')+' ｜ '+fmt(n.value)+' G</small></div>':'<p>不思議な料理が完成しました。</p>')+b10('OK','restNoticeOK61')+'</div>'}
 if(!key){el.hidden=true;restModalKey61='';return}if(!force&&restModalKey61===key&&!el.hidden)return;restModalKey61=key;el.innerHTML=h;el.hidden=false
}
function restError61(msg){let el=$('restOrderError61');if(el)el.textContent=msg;else seedNotice58(msg,false)}

function restMake60(id,picks,method,research=false){let r=restState60(),a=restBy60(id),items=restItems60();if(r.open||r.closing67||r.prep61||r.guests.some(g=>g.state==='cook'))return false;
 if(research){let key=picks.map(p=>restBaseID60(p.id)).sort().join(',');a=restRecipes60.find(q=>!creativeBy70.has(q[0])&&q[3]===method&&q[4].slice().sort().join(',')===key&&restUnlocked67(q,r)&&(q[6]!=='secret'||restKnown60(q,r)))}else{if(!restKnown60(a,r))return false;picks=restPlan60(a,items,method==='high');if(!picks)return false}
 let m=restConsume60(picks,items);if(!m)return false;let t=now();r.prep61={id:a?.[0]||'',material:m,start:t,end:t+restDuration61(a)*1000,research};r.cost+=m.cost;r.dayCost+=m.cost;update('調理を開始しました');return true
}
function restHint60(r,g,rng=Math.random){return restQueueHint113(r,g,rng)}
function restHintText60(id){let a=restBy60(id);if(!a)return '';let items=restItems60(),names=a[4].map(k=>items.find(x=>x.id===k)?.name||'食材');return 'この前、<em>'+names[0]+'</em>を使ってね。<em>'+a[3]+'</em>と美味しかったんだ。'+(names.length>1?'確か <em>'+names[1]+'</em> も入っていたよ。':'')+(names.length>2?' あとは何だったかな…？':'')}
function restMenu60(r,items=restItems60()){return restRecipes60.filter(a=>restKnown60(a,r)&&(r.dishes.some(d=>d.id===a[0])||restPlan60(a,items)))}
function restSpawn60(r,force=false,rng=Math.random){if(r.guests.length>=restSeatCap67(r))return false;let used=new Set(r.guests.map(g=>g.id)),seats=new Set(r.guests.map(g=>g.seat));let vip=force||r.rep>=20&&rng()<(.04+r.rep*.001);let pool=restGuestPool153(r,used,vip);if(!pool.length&&vip&&!force){vip=false;pool=restGuestPool153(r,used,false)}if(!pool.length)return false;let id=pool[Math.floor(rng()*pool.length)],def=restGuestDef60(id),seat=Array.from({length:6},(_,i)=>i).find(i=>!seats.has(i)),menu=restMenu60(r),fav=menu.filter(a=>restPrefMatch155(a,def)),choice=(fav.length?fav:menu);if(!choice.length&&!force){r.spawn=r.clock+7;return false}let a=choice[Math.floor(rng()*choice.length)]||restRecipes60[0],special=rng()<def.special;
 r.guests.push({uid:++r.seq,id,seat,state:'arrive',at:r.clock,until:r.clock+5,order:a[0],special,quote61:restQuote61(a,{id,special},false,r),quality:0,stars:0,value:0,satisfaction:100,waitSince:0});r.visits[id]++;r.spawn=r.clock+7+Math.floor(rng()*5);return true}
function restSeat60(seat){return seat<3?[20,41+seat*12]:[81,47+(seat-3)*11.5]}

/* 1.37: checkout queue follows the actual room's clear floor. */
const restCashHome137=[80,29],restCashDesk137=[73,30.5];
// 1.39: full-sized guests need roughly 9.5% vertical or 10% horizontal spacing.
const restCashSlots137=[[73,39],[62,39],[62,48.5],[62,58],[62,67.5],[62,77],[50,77],[38,77],[38,67.5],[38,58],[38,48.5],[38,39]];
function restCashLine137(r){const priority={cashwork:0,cashwait:1,walkcash:2};return r.guests.filter(g=>Object.prototype.hasOwnProperty.call(priority,g.state)).sort((a,b)=>priority[a.state]-priority[b.state]||(a.at||0)-(b.at||0)||a.uid-b.uid)}
function restCashSlot137(g,r){let i=restCashLine137(r).indexOf(g);return restCashSlots137[Math.max(0,Math.min(restCashSlots137.length-1,i))].slice()}
function restCashRoutePos137(route,p){let lens=route.slice(1).map((q,i)=>Math.hypot(q[0]-route[i][0],(q[1]-route[i][1])*4/3)),left=lens.reduce((a,b)=>a+b,0)*Math.max(0,Math.min(1,p));for(let i=0;i<lens.length;i++){let l=lens[i],a=route[i],b=route[i+1];if(l>0&&left<=l)return [a[0]+(b[0]-a[0])*left/l,a[1]+(b[1]-a[1])*left/l];left-=l}return route.at(-1).slice()}
function restCashApproach137(seat,slot){let left=seat[0]<50,x=left?38:62,other=slot[0]<45?38:62;
 let gap=left?(seat[1]<48?45.5:seat[1]<60?57.4:69.5):(seat[1]<54?51.5:seat[1]<65?63.1:74);
 let route=[seat,[seat[0],gap],[x,gap]];
 if(slot[1]>=77){route.push([x,77],slot);return route}
 if(x!==other){let cross=slot[1]>=62?77:39;route.push([x,cross],[other,cross])}
 route.push([other,slot[1]],slot);return route
}
function restCashExitRoute137(start){let x=start[0]<45?38:62;if(start[1]>=77)return [start,[50,start[1]],[50,91]];if(start[1]<42&&start[0]>65)return [start,[62,39],[38,39],[38,77],[50,77],[50,91]];return [start,[x,start[1]],[x,77],[50,77],[50,91]]}
function restCashActor137(a,r){let g=r.guests.find(g=>g.state==='cashwork'&&g.cashStaff===a.id),p=g?restCashDesk137:restCashHome137;return '<div class="restActor60 restCashier137'+(g?' typing137':'')+'" data-rest-key="staff'+a.id+'" style="left:'+p[0]+'%;top:'+p[1]+'%">'+restSprite60(a.id,'staff',g?'cash':false)+'</div>'}
function restPosition60(g,r){let seat=restSeat60(g.seat),p=restClamp60((r.clock-g.at)/Math.max(1,g.until-g.at),0,1);let lerp=(a,b,n)=>[a[0]+(b[0]-a[0])*n,a[1]+(b[1]-a[1])*n];let aisle=seat[0]<50?38:62;if(g.state==='arrive'){if(p<.2)return lerp([50,88],[aisle,75],p/.2);if(p<.7)return lerp([aisle,75],[aisle,seat[1]],(p-.2)/.5);return lerp([aisle,seat[1]],seat,(p-.7)/.3)}if(g.state==='walkcash')return restCashRoutePos137(restCashApproach137(seat,restCashSlot137(g,r)),p);if(g.state==='cashwait'||g.state==='cashwork')return restCashSlot137(g,r);if(g.state==='leave'){let start=g.exitFrom||seat;if(g.cashExit137)return restCashRoutePos137(restCashExitRoute137(start),p);if(p<.25)return lerp(start,[aisle,start[1]],p/.25);if(p<.8)return lerp([aisle,start[1]],[aisle,76],(p-.25)/.55);return lerp([aisle,76],[50,91],(p-.8)/.2)}return seat}
function restChange60(g,state,r,duration=0){g.state=state;g.at=r.clock;g.until=r.clock+duration}

/* 1.05: persistent dirt, walk/clean state machine, wall-clock rest */
const restDirtSpots105=[[38,39],[38,49],[38,61],[38,73],[62,40],[62,51],[62,63],[62,74],[50,37],[50,80],[30,76],[70,76]];
function restAddDirt105(r,rng=Math.random,near=null){
 if(r.dirt.length>=8)return false;
 let spots=restDirtSpots105.filter(([x,y])=>!r.dirt.some(d=>Math.hypot(d.x-x,d.y-y)<8));
 if(!spots.length)return false;
 if(near){spots.sort((a,b)=>Math.hypot(a[0]-near[0],a[1]-near[1])-Math.hypot(b[0]-near[0],b[1]-near[1]));spots=spots.slice(0,3)}
 let [x,y]=spots[Math.min(spots.length-1,Math.floor(rng()*spots.length))];
 r.dirt.push({uid:++r.seq,x,y,type:Math.min(3,Math.floor(rng()*4)),at:r.clock});return true
}
function restDirtTick105(r,rng=Math.random){
 if(r.closing67)return false;
 if(!Number.isFinite(r.nextDirt105))r.nextDirt105=r.clock+12;
 if(r.clock<r.nextDirt105)return false;
 r.nextDirt105=r.clock+14+Math.floor(rng()*9);
 restAddDirt105(r,rng);return true
}
function restCleanerState105(r,a){
 let c=r.cleaner105;
 if(!c||c.id!==a.id||!Number.isFinite(c.x)||!Number.isFinite(c.y)){c={id:a.id,x:38,y:75,target:null,phase:'idle',until:0};r.cleaner105=c}
 return c
}
function restCleanerTick105(r,a){
 if(!a||a.active===false)return false;
 if(restIsPremium106(a.id))return restPremiumClean106(r,a);
 let c=restCleanerState105(r,a),speed=restSkill60(a,'speed'),d=r.dirt.find(q=>q.uid===c.target);
 if(!d){c.target=null;c.phase='idle';if(r.dirt.length){d=r.dirt.reduce((best,q)=>Math.hypot(q.x-c.x,q.y-c.y)<Math.hypot(best.x-c.x,best.y-c.y)?q:best);c.target=d.uid;c.phase='walk';return true}}
 if(!d){let dx=38-c.x,dy=75-c.y,dist=Math.hypot(dx,dy);if(dist<.1){c.x=38;c.y=75;c.phase='idle';return false}let step=Math.min(dist,4+speed*.055);c.x+=dx/dist*step;c.y+=dy/dist*step;c.phase='return';return true}
 if(c.phase==='sweep'){
  if(r.clock<c.until)return false;
  let i=r.dirt.findIndex(q=>q.uid===c.target);
  if(i>=0){r.dirt.splice(i,1);restGain104(r,a,3);r.cleaned105=(r.cleaned105||0)+1}
  c.target=null;c.phase='idle';c.until=0;return true
 }
 let tx=d.x,ty=d.y,dx=tx-c.x,dy=ty-c.y,dist=Math.hypot(dx,dy),step=4+speed*.055;
 if(dist<=step){c.x=tx;c.y=ty;c.phase='sweep';c.until=r.clock+Math.max(2,Math.ceil(7-speed*.055));return true}
 c.x+=dx/dist*step;c.y+=dy/dist*step;c.phase='walk';return true
}
function restFatigueValue105(a){return Math.max(0,Math.min(100,Number(a.fatigue)||0))}
function restMaxFatigue105(r){return Math.max(0,...r.staff.map(restFatigueValue105))}
function restRecovery105(r,t=now()){
 if(!Number.isFinite(r.recoverAt105)||r.recoverAt105>t){r.recoverAt105=t;return false}
 if(r.open||r.closing67){r.recoverAt105=t;return false}
 let seconds=Math.floor((t-r.recoverAt105)/1000);if(seconds<1)return false;
 r.recoverAt105+=seconds*1000;let changed=false;
 for(let a of r.staff){let old=restFatigueValue105(a);a.fatigue=Math.max(0,old-seconds/3);if(a.fatigue!==old)changed=true}
 return changed
}
function restFatiguePenalty105(a,k){let f=restFatigueValue105(a);if(!['speed','service','accuracy'].includes(k))return 0;return Math.floor(f*.08+Math.max(0,f-50)*.28)}
function restFatigueHTML105(a,r){let f=restFatigueValue105(a),n=Math.ceil(f),tone=f>=80?'danger105':f>=50?'warn105':'normal105',status=f>=80?'要休憩':f>=50?'疲れ気味':'元気';return '<div class="restFatigue105 '+tone+'"><small>疲労 '+n+'% ・ '+status+(!r.open&&f>0?' ｜ 全回復まで '+Math.ceil(f*3)+'秒':'')+'</small><div><i style="width:'+n+'%"></i></div></div>'}
function restRestPanel105(r){let f=restMaxFatigue105(r);if(restTab60==='service'){return '<div class="restFatigueMini117 '+(f>=80?'warn117':'')+'"><div><b>スタッフの最大疲労</b><strong>'+Math.round(f)+'%</strong></div><div class="restFatigueTrack117"><i style="width:'+restClamp60(f)+'%"></i></div><small>'+(r.closing67?'閉店準備中':r.open?(f>=80?'疲労警告：閉店をおすすめします':'50%から能力低下・100%で自動閉店'):(f>0?'閉店中：自動回復中':'全員元気'))+'</small></div>'}let closed=!r.open&&!r.closing67,wait=Math.max(0,Math.ceil((f-80)*3)+1),ready=f<80;return '<div class="restRestBox105 '+(f>=80?'danger105':'')+'"><b>'+(r.closing67?'閉店準備中':closed?(f>0?'スタッフ休憩中':'スタッフ全員元気'):f>=80?'疲労警告：閉店して休ませましょう':'スタッフの疲労管理')+'</b><small>'+(closed?(f>0?'実時間3秒ごとに疲労1%回復。全回復まで約 '+Math.ceil(f*3)+'秒。'+(!ready?' 再開まで約 '+wait+'秒。':' 開店可能です。'):'疲労0%。開店できます。'):r.closing67?'お客様の退店後、回復が始まります。':'疲労50%から能力低下が大きくなり、100%で自動閉店します。閉店すると無料で回復します。')+'</small>'+(!closed&&!r.closing67?b10('閉店して全員を休ませる','restOpen60'):'')+'</div>'}
function restCleanStatus105(r){let c=r.cleaner105,a=restEmployee60(r,'clean'),phase=!r.open?'閉店中':!a?'未配置':c?.id===a.id?({walk:'汚れへ移動中',sweep:'掃除中',return:'待機場所へ移動中',idle:'巡回待機中'}[c.phase]||'巡回待機中'):'巡回待機中';return '<div class="restCleanInfo105"><b>清掃：'+phase+'</b><small>汚れ '+r.dirt.length+'/8 ｜ 自動清掃 '+(r.cleaned105||0)+'回</small><small>汚れをタップして手動清掃もできます。</small></div>'}
function restRefresh105(r){let root=$('restRecovery105');if(root){let h=restRestPanel105(r);if(root.innerHTML!==h)root.innerHTML=h}let clean=$('restCleanInfo105');if(clean){let h=restCleanStatus105(r);if(clean.innerHTML!==h)clean.innerHTML=h}let live=$('restStaffLive104');if(live){let h=restLive104(r);if(live.innerHTML!==h)live.innerHTML=h}for(let el of $('sheet')?.querySelectorAll('[data-skill-card138]')||[]){let a=r.staff.find(q=>q.id===Number(el.dataset.skillCard138));if(a){let h=restSkillCard104(a,r);if(el.outerHTML!==h)el.outerHTML=h}}if(!r.open){let open=$('sheet')?.querySelector('[data-a="v10restOpen60"]');if(open)open.textContent=restMissing64(r).length?'スタッフ配置':restMaxFatigue105(r)>=80?'休憩中':'開店する';for(let a of r.staff){let el=$('restFatigue105_'+a.id);if(el){let h=restFatigueHTML105(a,r);if(el.innerHTML!==h)el.innerHTML=h}}}}
function restDirty60(r,g,rng=Math.random){if(rng()>(restGuestDef60(g.id).kind==='食いしん坊'?.5:.22))return;restAddDirt105(r,rng,restSeat60(g.seat))}
function restClean60(r){return Math.max(0,100-r.dirt.length*12)}
function restLeave60(r,g,paid=false,rng=Math.random){if(g.bill67>0){g.value=(paid?g.value:0)+g.bill67;g.bill67=0;paid=true}restTutDone64(r,g,paid);let def=restGuestDef60(g.id),clean=restClean60(r),ok=paid&&g.satisfaction>=50;
 if(paid){let praise=ok&&g.taste62==='good'&&rng()<.12,tip=ok?Math.floor(Math.min(g.value,g.priceFairTotal84>0?g.priceFairTotal84:g.value)*((restIsVIP153(g.id)?.25:.06)+(praise?.20:0))):0;if(praise)restEvent67(r,'praise','特別チップを獲得！');let oldLv=restLevel67(r);r.xp67+=5+(g.taste62==='good'?3:0)+(restIsVIP153(g.id)?3:0);if(restLevel67(r)>oldLv)r.levelUp67=restLevel67(r);s.coins+=g.value+tip;r.sales+=g.value;r.tips+=tip;r.daySales+=g.value;r.dayTips+=tip;r.served++;r.dayServed++;extra10().earned+=g.value+tip}
 if(ok){let change=(g.specialDone?12:g.taste62==='good'?6:3)+(g.priceCheap84?2:0);if(g.priceOffer84?.penalty>=20)change=Math.max(0,change-3);if(clean<60&&def.kind==='きれい好き')change-=5;r.aff[g.id]=restClamp60(r.aff[g.id]+change);r.rep=restClamp60(r.rep+(clean>=85?(g.taste62==='good'?2:1):clean<60?-1:0));if(g.specialDone&&rng()<.55||r.aff[g.id]>=40&&rng()<(g.taste62==='good'?.20:.12)||g.taste62==='good'&&rng()<.06)restHint60(r,g,rng)}
 else{r.aff[g.id]=restClamp60(r.aff[g.id]-(restIsVIP153(g.id)?8:4));r.rep=restClamp60(r.rep-(restIsVIP153(g.id)?3:1));r.upset++;r.dayUpset++}
 if(g.critic67)r.rep=restClamp60(r.rep+(ok&&g.taste62==='good'?5:ok?1:-5));g.cashExit137=['cashwait','cashwork','walkcash'].includes(g.state);g.exitFrom=restPosition60(g,r);restChange60(g,'leave',r,5)
}
function restOrder60(r,g,normal=false){if(!g||g.state!=='call'||r.closing67)return false;let a=restBy60(g.order),items=restItems60();if(normal&&!r.dishes.some(d=>d.id===a?.[0])&&!restPlan60(a,items)){let menu=restMenu60(r,items);a=menu.find(q=>q[2]===restGuestDef60(g.id).pref)||menu[0];if(!a)return false}if(!restKnown60(a,r))return false;
 let high=g.special&&!normal,existing=r.dishes.findIndex(d=>d.id===a[0]&&(!high||d.quality>=1)),dish=null,m=null;
 if(existing>=0)dish=r.dishes.splice(existing,1)[0];else{if(r.prep61)return false;let plan=restPlan60(a,items,high);if(!plan)return false;if(high&&plan.reduce((n,q)=>{let item=items.find(x=>x.id===q.id);return n+restQuality60(item,item.parts[q.part],q.part)},0)/plan.length<1)return false;m=restConsume60(plan,items);if(!m)return false;r.cost+=m.cost;r.dayCost+=m.cost}
 let quote=restQuote61(a,g,normal,r,dish?.quality??m?.quality??0);g.order=a[0];g.specialDone=high;g.value=quote;g.quality=dish?.quality||0;g.stars=dish?.stars||0;g.pending61=m;g.readyDish61=dish;g.cookStart=Math.max(r.clock,r.chefUntil);g.cookEnd=g.cookStart+(dish?3:restDuration61(a));r.chefUntil=g.cookEnd;restChange60(g,'cook',r,g.cookEnd-r.clock);let tut=restTut64(r);if(!tut.done&&tut.uid==null){tut.uid=g.uid;tut.stage=3}return true
}
function restEmployee60(r,role){return r.staff.find(a=>a.role===role&&a.active!==false)}
function restSkill60(a,k){let fatigue=restFatiguePenalty105(a,k);return Math.max(0,Math.min(100,restPermanent104(a,k)+restBoost104(a,k,s.restaurant60)-fatigue))}
function restCheckout60(r,g,manual=false){if(!g||g.state!=='cashwait'||r.cashUntil>r.clock)return false;let staff=restEmployee60(r,'cash');if(!staff)return false;let speed=restSkill60(staff,'speed'),dur=restPremiumDuration106(staff,r,Math.max(2,Math.ceil(16-speed*.14)));r.cashUntil=r.clock+dur;g.cashStaff=staff.id;restChange60(g,'cashwork',r,dur);return true}

const restFaces62={good:'😋♫',normal:'🙂',bad:'🤢'};
const restFaceNames62={good:'美味しい',normal:'普通',bad:'まずい'};
function restTaste62(g,r,rng=Math.random){let def=restGuestDef60(g.id),a=restBy60(g.order),score=50+(g.stars||0)*6+(g.quality||0)*9+(restPrefMatch155(a,def)?12:0)+(g.specialDone?8:0)-(def.kind==='食通'?12:0)-(def.vip?6:0)-Math.min(25,(g.serveDelay62||0)/2)-(g.satisfaction<85?8:0)+Math.floor(rng()*17)-8;
 return score>=76?'good':score>=47?'normal':'bad'}
function restServeStart62(r,g,manual=false){if(!g||g.state!=='servewait')return false;let a=restEmployee60(r,'serve');if(!a||restServerBusy109(r)>=restParallel106(a,r))return false;let seconds=restPremiumDuration106(a,r,Math.max(3,Math.ceil(17-restSkill60(a,'speed')*.14)));g.serveDelay62=r.clock-g.at;g.server62=a.id;restChange60(g,'serving',r,seconds);return true}
function restServePosition62(g,r){let p=restClamp60((r.clock-g.at)/Math.max(1,g.until-g.at),0,1),seat=restSeat60(g.seat),aisle=seat[0]<50?38:62,point=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],end=[seat[0]+(seat[0]<50?12:-12),seat[1]+2];if(p<.25)return point([50,27],[aisle,33],p/.25);if(p<.75)return point([aisle,33],[aisle,end[1]],(p-.25)/.5);return point([aisle,end[1]],end,(p-.75)/.25)}
function restServingHTML62(r,a,g){let p=g?restServePosition62(g,r):[50,28],sprite=a?restSprite60(a.id,'staff','serve'):'<span class="restManual62">🍽️</span>';return '<div class="restActor60 restServer62" data-rest-key="server62" style="left:'+p[0]+'%;top:'+p[1]+'%">'+sprite+'</div>'}

function restTickState60(r,rng=Math.random){if(!r.open)return false;if(restMissing64(r).length){restPause64(r,'スタッフが不足しています。求人で勤務を再開してください。');return true}let due=r.staff.filter(a=>a.active!==false).reduce((n,a)=>n+Math.floor((a.pay||0)+restStaffDef60(a.id).wage/60),0);if(s.coins<due){restPause64(r,'給与を支払うGが不足したため営業を一時停止しました。');return true}r.clock++;let changed=false;if(restClockClose109(r)){changed=true;if(!r.open)return true}const frozen106=restTimeActive106(r);
 if(frozen106)for(let g of r.guests){if(['call','servewait','cashwait'].includes(g.state)){g.at++;if(g.state==='cashwait')g.waitSince++}}
 for(let a of r.staff){if(a.active===false){a.fatigue=Math.max(0,(a.fatigue||0)-2);continue}let def=restStaffDef60(a.id);if(!frozen106)a.fatigue=Math.min(100,restFatigueValue105(a)+(105-restPermanent104(a,'stamina'))/360);if(!r.closing67&&restStaffDuty104(r,a))changed=true;let w=def.wage;a.pay=(a.pay||0)+w/60;let n=Math.floor(a.pay);if(n){if(s.coins<n){a.active=false;a.pay=0;changed=true;continue}s.coins-=n;a.pay-=n;r.wages+=n;r.dayWages+=n;changed=true}}
 if(!r.closing67&&r.clock>=r.spawn&&r.guests.length<restSeatCap67(r)){if(restSpawn60(r,false,rng))changed=true}
 for(let g of r.guests){let d=restGuestDef60(g.id),age=r.clock-g.at;
  if(g.state==='arrive'&&r.clock>=g.until){restChange60(g,'think',r,4+g.id%4);changed=true}
  else if(g.state==='think'&&r.clock>=g.until){restChange60(g,'call',r);changed=true}
  else if(g.state==='call'&&age>d.patience&&g.orderTask109?.phase!=='ask'){restLost109(r,g,'wait',rng);changed=true}
  else if(g.state==='vipwait112'&&r.clock>=g.vipUntil112){restVipDecline112(r,g,true);changed=true}
  else if(g.state==='sad109'&&r.clock>=g.until){if(g.bill67>0){g.value=0;restChange60(g,'walkcash',r,5)}else {g.exitFrom=restPosition60(g,r);restChange60(g,'leave',r,5);restPriceSpeech84(g,r,g.sadLine109)}changed=true}
  else if(g.state==='cook'&&r.clock>=g.until){let delay=r.clock-g.at,a=restBy60(g.order),dish=g.pending61&&a?restFinishDish60(a,g.pending61,r):g.readyDish61;if(dish){g.quality=dish.quality;g.stars=dish.stars;if(g.pending61){g.cookedDish69=dish;g.pending61=null;restNotice61(r,{...dish,value:g.value},g);}}delete g.pending61;delete g.readyDish61;restChange60(g,'servewait',r);if(delay>d.patience)g.satisfaction-=15;changed=true}
  else if(g.state==='servewait'){if(age>d.patience){g.satisfaction=Math.max(35,g.satisfaction-8);if(age>d.patience+60){restLeave60(r,g,false,rng);changed=true}}}
  else if(g.state==='serving'&&r.clock>=g.until){let a=r.staff.find(q=>q.id===g.server62);if(a){restGain104(r,a,3);if(restSkill60(a,'service')>=80)g.satisfaction=restClamp60(g.satisfaction+5)}restChange60(g,'eat',r,9);changed=true}
  else if(g.state==='eat'&&r.clock>=g.until){g.taste62=restTaste62(g,r,rng);if(r.session67)r.session67[g.taste62]++;if(g.taste62==='good')g.satisfaction=restClamp60(g.satisfaction+12);else if(g.taste62==='bad')g.satisfaction=Math.min(40,g.satisfaction-25);restPriceAfterEat84(r,g);restDirty60(r,g,rng);restChange60(g,'reaction',r,3);changed=true}
  else if(g.state==='reaction'&&r.clock>=g.until){if(!restRepeat67(r,g,rng))restChange60(g,'walkcash',r,5);changed=true}
  else if(g.state==='walkcash'&&r.clock>=g.until){restChange60(g,'cashwait',r);g.waitSince=r.clock;changed=true}
  else if(g.state==='cashwait'&&age>d.patience){g.satisfaction=40;restLeave60(r,g,true,rng);changed=true}
  else if(g.state==='cashwork'&&r.clock>=g.until){let a=r.staff.find(q=>q.id===g.cashStaff);if(a){restGain104(r,a,3);if(r.clock-g.waitSince>Math.max(6,d.patience/3))g.satisfaction-=40;if(rng()>(restSkill60(a,'accuracy')/100))g.satisfaction-=8;if(restSkill60(a,'service')>=80)g.satisfaction+=8}if(restClean60(r)<50)g.satisfaction-=d.kind==='きれい好き'?45:20;restLeave60(r,g,true,rng);changed=true}
 }
 let old=r.guests.length;r.guests=r.guests.filter(g=>g.state!=='leave'||g.until>r.clock);if(r.guests.length!==old)changed=true;
 if(restAutoOrders109(r,rng))changed=true;
 for(let ready of r.guests.filter(g=>g.state==='servewait')){if(!restServeStart62(r,ready))break;changed=true}
 let cash=restCashLine137(r).find(g=>g.state==='cashwait');if(cash&&restCheckout60(r,cash))changed=true;
 if(restDirtTick105(r,rng))changed=true;let cleaner=restEmployee60(r,'clean');if(restCleanerTick105(r,cleaner))changed=true;
 if(!r.closing67&&restMaxFatigue105(r)>=100){r.closeReason109='fatigue';restStartClose67(r);r.pause64='スタッフが疲労100%に達したため自動閉店しました。休憩で回復します。';return true}
 for(let g of r.guests)restTutFollow64(r,g);if(restEventsTick67(r,rng))changed=true;if(restCloseReady67(r)){restFinalize67(r);changed=true}
 if(r.clock%30===0&&restClean60(r)<60){r.rep=restClamp60(r.rep-1);changed=true}
 return changed
}
function restSprite60(id,kind='guest',work=false){if(kind==='guest'&&(id>=55&&id<=57)){let b=window.FARMELUNE_GUEST_ART153?.[id];return b?'<img class="restSprite60 normal60 '+(id<57?'restGuestScale155':'')+'" alt="" draggable="false" src="data:image/png;base64,'+b+'">':'<span class="restSprite60 restArtMissing65" aria-label="画像を読み込めません">!</span>'}if(kind==='staff'&&restIsPremium106(id))return restPremiumSprite106(id,work);if(kind==='staff'&&Number.isInteger(id)&&id>=0&&id<20){let frame=({cash:1,order:1,serve:2,clean:3})[work]??(work===true?1:0);return '<span class="restSprite60 staff60 staffArt103" role="img" aria-label="'+restStaffNames60[id]+'" style="background-position:'+(frame*100/3)+'% '+(id*100/19)+'%"></span>'}let type,idx;if(kind==='staff'){type='staff';idx=id*2+(work?1:0)}else if(kind==='chef'){type='chef';idx=id}else if(id>=40){type='vip';idx=id-40}else if(id>=30){type='tako';idx=id-30}else{type='normal';idx=id}let b=window.RESTAURANT_INDIV65?.[type]?.[idx];return b?'<img class="restSprite60 '+type+'60" alt="" draggable="false" src="data:image/png;base64,'+b+'">':'<span class="restSprite60 restArtMissing65" aria-label="画像を読み込めません">!</span>'}
// Restaurant art is requested only when the restaurant is opened.
let restArtLoad66='idle';
function restArtInit60(){
 if(window.RESTAURANT_INDIV65){restArtLoad66='ready';return true}
 if(restArtLoad66==='loading'||restArtLoad66==='error')return false;
 restArtLoad66='loading';
 const tag=document.createElement('script');
 tag.src='assets09/restaurant-art-065.js?v=065';
 tag.onload=()=>{restArtLoad66=window.RESTAURANT_INDIV65?'ready':'error';tag.remove();if(panel==='restaurant52')render()};
 tag.onerror=()=>{restArtLoad66='error';tag.remove();if(panel==='restaurant52')render()};
 document.head.appendChild(tag);
 return false
}
function restGuestHTML60(g,r){let p=restPosition60(g,r),def=restGuestDef60(g.id),status=g.hintPending113?'':g.orderArt112&&g.orderArt112.until>r.clock?'':({think:'…',call:g.orderTask109?.phase==='ask'?'':'✋',vipwait112:'❔',sad109:g.sadReason109==='wait'?'😠':'😢',cook:'🍳',servewait:'🍽️',serving:'…',eat:'🍽',reaction:restFaces62[g.taste62]||'🙂',cashwait:'💰',cashwork:'…'}[g.state]||(g.state==='leave'&&g.sadLine109?(g.sadReason109==='wait'?'😠':'😢'):'') );return '<button class="restActor60 '+(def.vip?'vipActor60 ':'')+(g.state==='arrive'||g.state==='walkcash'||g.state==='leave'?'walk60 ':'')+(['cashwait','cashwork','walkcash'].includes(g.state)||g.state==='leave'&&g.cashExit137?'restCashGuest137':'')+'" style="left:'+p[0]+'%;top:'+p[1]+'%" data-a="v10restGuest60:'+g.uid+'" aria-label="'+def.name+' '+g.state+'">'+(def.vip?'<span class="restVIP60">VIP</span>':'')+restSprite60(g.id)+restSpeechHtml69(g,r)+(status?'<span class="restBubble60 '+(g.state==='reaction'?'restReaction62 '+g.taste62:'')+'" title="'+(g.state==='reaction'?restFaceNames62[g.taste62]||'普通':'')+'">'+status+'</span>':'')+'</button>'}
function restStage60(r){let h='<div class="restStage60"><div class="restRoomFallback60"><span>厨房</span><div class="restTables60">'+Array.from({length:6},(_,i)=>'<i></i>').join('')+'</div><span>入口</span></div><div class="restScene60"></div><div id="restActors60">'+restActors60(r)+'</div></div>';return h}
function restActors60(r){let h=r.guests.map(g=>restGuestHTML60(g,r)).join('');let chef=restChefPose69(r);h+='<div class="restActor60 restChef60" style="left:'+chef.x+'%;top:'+chef.y+'%">'+restSprite60(chef.frame,'chef')+'</div>';
 for(let a of r.staff){if(a.active===false)continue;if(a.role==='serve'||a.role==='order')continue;if(a.role==='cash'&&!restIsPremium106(a.id)){h+=restCashActor137(a,r);continue}if(restIsPremium106(a.id)){h+=restPremiumActor106(a,r,a.role==='cash'?r.guests.filter(g=>g.state==='cashwork'&&g.cashStaff===a.id):[]);continue}let c=a.role==='clean'?restCleanerState105(r,a):null,p=c?[c.x,c.y]:[80,29];h+='<div class="restActor60 '+(c?'restCleaner105 '+(c.phase==='sweep'?'sweep105':c.phase==='walk'||c.phase==='return'?'walking105':''):'')+'" data-rest-key="staff'+a.id+'" style="left:'+p[0]+'%;top:'+p[1]+'%">'+restSprite60(a.id,'staff',a.role)+(c?.phase==='sweep'?'<span class="restSweepLabel105">掃除中</span>':'')+'</div>'}
 let active=r.guests.find(g=>g.state==='serving'),server=active&&active.server62>=0?r.staff.find(a=>a.id===active.server62):restEmployee60(r,'serve');if(server)h+=restServerActors109(r,server);else if(active)h+=restServingHTML62(r,null,active);let orderer=restEmployee60(r,'order');if(orderer)h+=restOrderActors110(r,orderer);for(let g of r.guests.filter(q=>['eat','reaction'].includes(q.state))){let a=restBy60(g.order),p=restTablePosition110(g.seat);if(a)h+='<div class="restTableDish62 restPlaced110" data-rest-key="dish'+g.uid+'" style="left:'+p[0]+'%;top:'+p[1]+'%">'+restDishArt68(a)+'</div>'}
 for(let d of r.dirt)h+='<button class="restDirt60 restDirt105 type'+d.type+'" style="left:'+d.x+'%;top:'+d.y+'%" data-a="v10restClean60:'+d.uid+'" aria-label="汚れを片付ける"><i></i><i></i><i></i></button>';return restDecorateSkillActors138(h,r)}
function restService60(r){let action=r.open?(r.closing67?'閉店準備中':'閉店する'):restMissing64(r).length?'スタッフ配置':restMaxFatigue105(r)>=80?'休憩中':'開店する';let h='<div class="restServiceBar117"><div class="restStats60"><span>評判 <b id="restRep60">'+r.rep+'</b></span><span>清潔度 <b id="restCleanStat60">'+restClean60(r)+'%</b></span><span>客席 <b id="restN60">'+r.guests.length+'/'+restSeatCap67(r)+'</b></span></div><button class="restOpen117 '+(r.open?'closing117':'')+'" data-a="v10restOpen60"'+(r.closing67?' disabled':'')+'>'+action+'</button></div>'+restStage60(r)+'<div id="restRecovery105">'+restRestPanel105(r)+'</div><div id="restCleanInfo105">'+restCleanStatus105(r)+'</div><div id="restStaffLive104">'+restLive104(r)+'</div><div id="restJobs61">'+restJobs61(r)+'</div>'+(restTut64(r).done?'<div id="restTutorial64">'+restTutHtml64(r)+'</div>':'');if(r.lastHint)h+=b10('レシピのヒントメモ（'+r.hints.length+'件）','restTab60:memo');return h}
function restJobs61(r){let jobs=r.guests.filter(g=>g.state==='cook'),serving=r.guests.filter(g=>g.state==='servewait'||g.state==='serving');return restPrepHtml61(r)+(r.guests.some(g=>g.state==='vipwait112')?'<div class="restPrep61"><b>VIP特別注文：確認待ち '+r.guests.filter(g=>g.state==='vipwait112').length+'件</b></div>':'')+(r.guests.some(g=>g.state==='call')?'<div class="restPrep61"><b>注文受付 '+r.guests.filter(g=>g.state==='call'&&g.orderTask109).length+'件 ｜ 注文待ち '+r.guests.filter(g=>g.state==='call'&&!g.orderTask109).length+'件</b></div>':'')+(serving.length?'<div class="restPrep61"><b>配膳 '+serving.length+'件</b>'+serving.map(g=>'<small>'+restBy60(g.order)[1]+' ｜ '+(g.state==='serving'?'配膳中':'配膳待ち')+'</small>').join('')+'</div>':'')+(jobs.length?'<div class="restPrep61"><b>注文調理 '+jobs.length+'件</b>'+jobs.map(g=>'<small>'+restBy60(g.order)[1]+' ｜ '+(r.clock<g.cookStart?'順番待ち':'あと '+Math.max(0,g.cookEnd-r.clock)+'秒')+'</small>').join('')+'</div>':'')}
function restRecipeHtml60(r){let items=restItems60(),busy=r.open||!!r.prep61||r.guests.some(g=>g.state==='cook'),h=restPrepHtml61(r)+restRecipeNav67(r)+'<p>閉店中に作り置きを準備しましょう。通常客は作り置きから即配膳、VIP・特別注文は注文後に調理します。熟練度は★1〜5。</p><div class="restRecipeGrid60">';
 for(let a of restPageRecipes67(r)){let known=restKnown60(a,r),stars=restStars60(a[0],r);h+='<div class="restRecipe60">'+(known?restDishArt68(a):'<strong class="restUnknown60">?</strong>')+'<b>'+(known?a[1]:!restUnlocked67(a,r)?'Lv.'+a[8]+'で解放':a[6]==='secret'?'秘伝のレシピ':'未発見レシピ')+'</b><small class="restGold60">'+'★'.repeat(stars)+'☆'.repeat(5-stars)+'</small>';
 if(known){h+='<small class="restStock69">作り置き '+restStock69(a,r)+' 皿'+(r.menu67.includes(a[0])?' ｜ 提供メニュー':'')+'</small><small>Lv.'+a[8]+' ｜ 調理 '+restDuration61(a)+'秒 ｜ 難易度 '+a[5]+' ｜ '+(r.master[a[0]]||0)+'回</small><small>'+a[4].map(id=>items.find(x=>x.id===id)?.name||id).join('・')+'</small>'+b10('通常素材で作り置き','restMake60:'+a[0]+':low',busy||!restPlan60(a,items))+b10('高品質素材で作り置き','restMake60:'+a[0]+':high',busy||!restPlan60(a,items,true))}else if(a[6]==='secret')h+='<small>料理品評会の上位報酬（予定）</small>';h+='</div>'}
 h+='</div><h3>自由調理・レシピ研究</h3><div class="restActions60">'+restMethods60.map(m=>b10((restMethod60===m?'✓ ':'')+m,'restMethod60:'+m)).join('')+'</div><p>食材 '+restPick60.length+'/5種類：'+restPick60.map(q=>items.find(x=>x.id===q.id)?.name||q.id).join('・')+'</p>';
 let ids=new Set(restRecipes60.filter(a=>restUnlocked67(a,r)&&(a[6]!=='secret'||restKnown60(a,r))).flatMap(a=>a[4]));for(let item of items.filter(x=>ids.has(restBaseID60(x.id))&&x.count)){let selected=restPick60.find(x=>x.id===item.id);h+='<div class="restIngredient60">'+icon(item.art)+'<b>'+item.name+'</b><div>'+item.parts.map((p,i)=>p.count()?b10((selected?.part===i?'✓ ':'')+p.label+' ×'+p.count(),'restPick60:'+item.id+':'+i):'').join('')+'</div></div>'}h+=b10('研究調理をする','restResearch60',busy||!restPick60.length)+b10('食材選択を解除','restReset60');
 h+='<h3>ヒント手帳</h3>'+(r.hints.map(id=>'<div class="restTalk60">'+restHintText60(id)+'</div>').join('')||'<p>まだヒントがありません。客の好感度を上げましょう。</p>');
 h+='<h3>作った料理</h3>'+(r.dishes.slice(-30).reverse().map(d=>{let a=restBy60(d.id);return a?'<div class="restIngredient60">'+restDishArt68(a)+'<div><b>'+a[1]+'</b><small>★'+d.stars+' ｜ 品質 '+restQualityLabel61(d.quality)+' ｜ '+fmt(d.value)+' G</small></div>'+b10('品評会に出品','restContest60:'+d.uid,!restContestAllowed60(d,r))+'</div>':''}).join('')||'<p>まだ料理を作っていません。</p>')+(r.failed?b10('不思議な料理 '+r.failed+'個を出荷（'+r.failed*5+' G）','restFailed60'):'');return h}

const restHiringSlot117=(t=now())=>Math.floor((t+9*3600000)/28800000);
function restCandidates117(r,t=now()){
 let slot=restHiringSlot117(t),lv=restLevel67(r),used=new Set(r.staff.map(a=>a.id)),chosen=[],pool=restPotential118.map((p,id)=>({id,rank:restRank114(p[0].reduce((n,v)=>n+v,0)/5)[0]})),order=['E','D','C','B','A'];
 let maxTier=lv>=25?4:lv>=15?3:lv>=8?2:lv>=4?1:0;
 let desired=['E','E','E','E'];
 if(maxTier>=1)desired[3]='D';if(maxTier>=2){desired[2]='D';if(slot%2===0)desired[3]='C'}
 if(maxTier>=3&&slot%3===0)desired[3]='B';
 if(maxTier>=4&&slot%6===1)desired[3]='A';
 for(let n=0;n<desired.length;n++){let tier=desired[n],options=pool.filter(p=>p.rank===tier&&!used.has(p.id)&&!chosen.includes(p.id));if(!options.length)options=pool.filter(p=>order.indexOf(p.rank)<=maxTier&&!used.has(p.id)&&!chosen.includes(p.id));if(options.length)chosen.push(options[((slot*(n+1)+n*3)%options.length+options.length)%options.length].id)}
 return chosen
}
function restHiringNew117(r){return r.hiringSeen117!==restHiringSlot117()}
function restHiringSeen117(r){if(restHiringNew117(r)){r.hiringSeen117=restHiringSlot117();save()}}
function restHiringNext117(t=now()){return new Date((restHiringSlot117(t)+1)*28800000).toISOString().slice(11,16)}
const restNavPaths117={service:'M3 9h18l-2-5H5L3 9Zm1 0v11h16V9M9 20v-7h6v7',recipe:'M5 9h14l-1 10H6L5 9ZM3 9h18M9 6V3m6 3V3',book:'M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15',creative:'M6 15a5 5 0 1 1 3-9 4 4 0 0 1 6 0 5 5 0 1 1 3 9v5H6Zm0 2h12',staff:'M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-6 9v-3a6 6 0 0 1 12 0v3m2-16a4 4 0 0 1 0 8m0 2c4 0 6 2 6 5v1',hire:'M7 5H4v16h16V5h-3M8 3h8v5H8Zm0 11h8m-4-4v8',guest:'M4 4h16v16H4Zm8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 5c1-4 9-4 10 0',memo:'M5 3h14v18H5Zm3 5h8m-8 4h8m-8 4h5',report:'M4 20V4m0 16h17M8 16v-5m5 5V7m5 9V3'};
function restNav117(r){let tabs=[['service','営業'],['recipe','仕込み'],['book','メニュー'],['creative','創作料理'],['staff','スタッフ'],['hire','求人'],['guest','客図鑑'],['memo','メモ'],['report','売上']];return '<nav class="restTabs60 restNav117" aria-label="レストラン機能">'+tabs.map(([k,n])=>'<button type="button" class="'+(restTab60===k?'on60':'')+(k==='creative'&&!restCreativeAllowed121(r)?' restCreativeLocked121':'')+'" aria-pressed="'+(restTab60===k)+'" data-a="v10restTab60:'+k+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+restNavPaths117[k]+'"/></svg><span>'+n+'</span>'+(k==='creative'?'<span class="restCreativeSeal121"'+(restCreativeAllowed121(r)?' hidden':'')+'><i></i><b>🔒</b><small>Lv.15</small></span>':'')+(k==='hire'?'<span class="restHireNew117" id="restHireNew117"'+(restHiringNew117(r)?'':' hidden')+'>NEW</span>':'')+'</button>').join('')+'</nav>'}
function restStaffRoster117(r){let n=4-restMissing64(r).length;return '<section class="restRoster117"><div class="restSectionHead117"><b>勤務スタッフ</b><small>'+n+'/4 配置済み</small></div><div class="restRosterGrid117">'+Object.keys(restRoles64).map(role=>{let a=r.staff.find(v=>v.role===role);if(!a)return '<button class="restRosterCard117 vacant117" data-a="v10restTab60:hire"><small>'+restRoles64[role]+'</small><strong>＋</strong><span>募集中</span></button>';let rank=restOverall114(a).rank;return '<button class="restRosterCard117 '+(restStaffFocus117===a.id?'selected117':'')+'" aria-pressed="'+(restStaffFocus117===a.id)+'" data-a="v10restStaffDetail117:'+a.id+'"><small>'+restRoles64[role]+'</small><span class="restRosterRank117" style="color:'+rank[2]+'">'+rank[0]+'</span>'+restSprite60(a.id,'staff',role)+'<b>'+restStaffNames60[a.id]+'</b><span>Lv.'+restStaffLevel104(a)+(a.active===false?' 休憩':'')+'</span></button>'}).join('')+'</div><div class="restRosterFoot117"><small>人件費 <b>'+fmt(restWageTotal64(r))+' G / 時</b></small><button data-a="v10restTab60:hire">求人を見る ›</button></div></section>'}
function restStaffHtml60(r){if(restStaffFocus117>=0&&!r.staff.some(a=>a.id===restStaffFocus117))restStaffFocus117=-1;let h=restStaffRoster117(r)+'<div id="restRecovery105">'+restRestPanel105(r)+'</div>'+(!r.staff.length?'<p>求人から4つの担当にスタッフを採用しましょう。</p>':restStaffFocus117<0?'<p class="restStaffHelp117">スタッフをタップすると能力・経験値・必殺技を確認できます。</p>':'<h3>スタッフ詳細</h3>'); for(let a of r.staff.filter(a=>a.id===restStaffFocus117)){let d=restStaffDef60(a.id),p=restProgress104(a);h+='<div class="restApplicant60 restProfile104 restRankProfile114">'+restRankBadge114(a)+'<div class="restDetail60">'+restSprite60(a.id,'staff',a.role)+'<div><b>'+d.name+'　Lv.'+p.lv+'</b><small>'+d.profile+' ｜ '+restRoles64[a.role]+'</small><small>'+d.wage+' G/時</small><small>得意：'+restRoles64[d.recommended]+'</small></div></div><div class="restXP104"><i style="width:'+p.percent+'%"></i></div><small class="restXPText104">'+(p.lv===50?'MAX LEVEL':p.xp+' / '+p.next+' XP ｜ 次まで '+p.remaining+' XP')+'</small>'+'<div id="restFatigue105_'+a.id+'">'+restFatigueHTML105(a,r)+'</div>'+restRoleChoices155(a,r)+restRadar104(a)+restSkillCard104(a,r)+'<div class="restActions60">'+(a.active===false?b10('勤務再開','restStaffToggle60:'+a.id):'')+b10('解雇','restFire60:'+a.id,r.open||r.closing67)+'</div></div>'}
return h}
function restHireHtml117(r){let list=restCandidates117(r);let h='<section class="restHiring117"><div class="restSectionHead117"><b>新着の応募者</b><small>'+list.length+'人</small></div><div class="restHireInfo117"><span>次の更新 <b>'+restHiringNext117()+' JST</b></span><span>雇用 '+r.staff.length+'/4</span></div><small>8時間ごとに応募者が入れ替わります。経営レベルが上がると高ランクの応募者も現れます。再採用時は過去の経験値を引き継ぎます。</small>'+((r.open||r.closing67)?'<p>営業中は閲覧のみ。閉店後に採用できます。</p>':r.staff.length>=4?'<p>雇用枠がいっぱいです。スタッフ管理から空き枠を作れます。</p>':'')+'</section>';for(let i of list){let d=restStaffDef60(i);let a=r.staffArchive103?.find(q=>q.id===i)||{id:i,xp:0};h+='<div class="restApplicant60 restProfile104 restRankProfile114 restQuoteProfile135"><div class="restDetail60 restHireHead136">'+restSprite60(i,'staff')+restHireSpeech135(i)+restRankBadge114(a)+'<div class="restHireInfo136"><b>'+d.name+'　Lv.'+restStaffLevel104(a)+'</b><small>'+d.profile+'</small><small>時給 '+d.wage+' G ｜ 得意：'+restRoles64[d.recommended]+'</small></div></div>'+restRadar104(a)+restSkillCard104(a,r)+'<div class="restActions60">'+b10('レジ採用','restHire60:'+i+':cash',r.open||r.closing67||!restCanHire67(r,'cash')) +b10('注文採用','restHire60:'+i+':order',r.open||r.closing67||!restCanHire67(r,'order'))+b10('配膳採用','restHire60:'+i+':serve',r.open||r.closing67||!restCanHire67(r,'serve'))+b10('清掃採用','restHire60:'+i+':clean',r.open||r.closing67||!restCanHire67(r,'clean'))+'</div></div>'}return h+restPremiumShop106(r)}
function restGuestList60(r){
 const found=restNames60.filter((_,i)=>Number(r.visits[i])>0).length,total=restNames60.length,lv=restLevel67(r);
 return '<div class="restBookHead153"><div><b>お客様図鑑</b><strong>'+found+' / '+total+'</strong></div><div class="restBookMeter153"><i style="width:'+(found/total*100)+'%"></i></div><small>初来店で登録。経営レベルを上げると新しいお客様が訪れます。</small></div><div class="restGuestGrid60">'+restNames60.map((_,i)=>i).sort((a,b)=>Number(restIsVIP153(a))-Number(restIsVIP153(b))||a-b).map((i,order)=>{
 let n=restNames60[i],d=restGuestDef60(i),seen=Number(r.visits[i])>0,gate=restGuestLevel153(i);
 if(!seen)return '<div class="restGuestCard60 restUnknown153"><span class="restGuestNo153">No.'+String(order+1).padStart(2,'0')+'</span>'+restSprite60(i)+'<b>？？？</b><small>'+(lv<gate?'経営 Lv.'+gate+' で解放':'まだ来店していません')+'</small></div>';
 return '<div class="restGuestCard60 '+(d.vip?'vipCard60':'')+'"><span class="restGuestNo153">No.'+String(order+1).padStart(2,'0')+'</span>'+(d.vip?'<span class="restVIPStatic60">VIP</span>':'')+restSprite60(i)+'<b>'+n+'</b><small>'+d.kind+' / '+restCat60[d.pref]+(!d.vip&&i%7===0?' ｜ 節約派':'')+'</small><small>好感度 '+r.aff[i]+'/100</small>'+meter10(r.aff[i],100)+'<small>来店 '+r.visits[i]+'回</small></div>'}).join('')+'</div>'
}
function restReport60(r){return '<h3>本日の営業結果</h3>'+[['来店・会計完了',r.dayServed+'人'],['料理売上',fmt(r.daySales)+' G'],['チップ',fmt(r.dayTips)+' G'],['人件費',fmt(r.dayWages)+' G'],['食材の参考原価',fmt(r.dayCost)+' G'],['営業利益（原価控除後）',fmt(r.daySales+r.dayTips-r.dayWages-r.dayCost)+' G'],['不満客',r.dayUpset+'人'],['レシピのヒント',r.dayHints+'件']].map(([a,b])=>'<div class="restReportRow60"><span>'+a+'</span><b>'+b+'</b></div>').join('')+'<p>食材原価は参考値で、所持Gから二重に引きません。</p>'}
function restaurantRender52(){let r=restState60(),artReady=restArtInit60();if(!artReady){restModalClose61();screen10('レストラン',restArtLoad66==='error'?'<p class="restArtMissing65">キャラクター画像を読み込めませんでした。</p>'+b10('再読み込み','restRetryArt66'):'<p role="status">レストランの画像を読み込み中…</p>');return}if(restTab60==='hire')restHiringSeen117(r);let h=restNav117(r)+'<div class="restTop60"><b class="'+(r.open?'open117':'')+'">'+(r.open?(r.closing67?'● 閉店準備中':'● 営業中'):'● 閉店中')+'</b><span>'+fmt(s.coins)+' G</span><button type="button" id="restBgm120" class="restBgm120" data-a="v10restBgm120" aria-label="レストランBGM" aria-pressed="false">♫ BGM</button></div>';if(!restTut64(r).done)h+='<div id="restTutorial64">'+restTutHtml64(r)+'</div>';if(restTab60==='service')h+='<div id="restManagement67">'+restManagement67(r)+'</div>';h+=restTab60==='service'?restService60(r):restTab60==='recipe'?restRecipeHtml60(r):restTab60==='book'?restBook67(r):restTab60==='creative'?creativeRender70(r):restTab60==='staff'?restStaffHtml60(r):restTab60==='hire'?restHireHtml117(r):restTab60==='guest'?restGuestList60(r):restTab60==='memo'?restMemo110(r):restReport60(r);screen10('レストラン',h);restBeamWake120();restBgmLabel120();restModal61(r)}
function restPaint60(r){let root=$('restActors60');if(!root)return;let tmp=document.createElement('template');tmp.innerHTML=restActors60(r);let key=el=>el.dataset.a||el.dataset.restKey||(el.classList.contains('restChef60')?'chef':'');let old=new Map([...root.children].map(el=>[key(el),el]));for(let next of [...tmp.content.children]){let k=key(next),el=old.get(k);if(!el){root.appendChild(next);continue}old.delete(k);if(next.matches('svg.restBeam106.ufo')){for(let name of ['data-beam-x','data-beam-y','data-beam-dirt']){if(next.hasAttribute(name))el.setAttribute(name,next.getAttribute(name));else el.removeAttribute(name)}continue}el.setAttribute('class',next.getAttribute('class')||'');el.style.left=next.style.left;el.style.top=next.style.top;if(el.innerHTML!==next.innerHTML)el.innerHTML=next.innerHTML;if(next.hasAttribute('aria-label'))el.setAttribute('aria-label',next.getAttribute('aria-label'))}for(let el of old.values())el.remove();restBeamWake120()}
function restTick60(){
 let r=restState60(),done=restCompletePrep61(r);if(done){save();stats();if(['restaurant52','creative71'].includes(panel))render()}
 if(document.hidden)return;
 let view=panel==='restaurant52',service=view&&restTab60==='service',visible=service&&!!$('restActors60');if(view){let badge=$('restHireNew117');if(restTab60==='hire'&&restHiringNew117(r)){restHiringSeen117(r);render()}else if(badge)badge.hidden=!restHiringNew117(r);}
 if(r.open){if(restSelected60>=0||restPriceEdit61)restModalClose61();if(r.notices61.length)r.notices61=[];let prev=r.lastHint,changed=restTickState60(r);if(changed||r.clock%10===0){save();stats()}if(!r.open){if(view)render();return}if(r.tutCongrats64){r.tutCongrats64=false;save();if(view)seedNotice58('チュートリアル完了！ 初めての営業おめでとうございます！',true)}
 if(visible){let tut=$('restTutorial64');if(tut){let html=restTutHtml64(r);if(tut.innerHTML!==html)tut.innerHTML=html}restPaint60(r);let bal=$('sheet').querySelector('.restTop60 span');if(bal)bal.textContent=fmt(s.coins)+' G';for(let [id,value] of [['restRep60',r.rep],['restCleanStat60',restClean60(r)+'%'],['restN60',r.guests.length+'/'+restSeatCap67(r)]])if($(id))$(id).textContent=value;restRefresh105(r);let jobs=$('restJobs61');if(jobs)jobs.innerHTML=restJobs61(r);restRefresh109(r);if(prev!==r.lastHint)render()}
 else if(view&&restTab60==='book'&&r.clock%5===0)render();else if(view&&restTab60==='memo'&&prev!==r.lastHint)render();
 else if(view)restRefresh105(r);
 return}
 if(!['restaurant52','creative71'].includes(panel)){if($('restModal61')&&!$('restModal61').hidden)restModalClose61();return}
 let p=r.prep61,t=$('restPrepTime61'),bar=$('restPrepBar61');if(p&&t)t.textContent='あと '+Math.max(0,Math.ceil((p.end-now())/1000))+'秒';if(p&&bar)bar.style.width=restClamp60((now()-p.start)/(p.end-p.start)*100)+'%';
 if(r.staff.some(a=>restFatigueValue105(a)>0)&&Math.floor(now()/1000)%10===0)save();if(view)restRefresh105(r);restModal61(r)
}
function restSchedule60(t=now()){let d=new Date(t+9*3600000),y=d.getUTCFullYear(),m=d.getUTCMonth(),start=Date.UTC(y,m,1)-9*3600000,id=y+'-'+String(m+1).padStart(2,'0');return [['fish',0,7],['harvest',10,17],['cook',20,27]].map(([type,a,b])=>({id:id+'-'+type,type,start:start+a*86400000,end:start+b*86400000}))}
function restSyncSchedule60(){let sch=restSchedule60();if(eventSchedule39[0]?.id!==sch[0].id)eventSchedule39.splice(0,eventSchedule39.length,...sch)}
function restContestAllowed60(d,r=restState60(),t=now()){let e=eventActive39('cook',d.at,t);if(!e)return false;let rec=eventLedger39(e),day=new Date(t+9*3600000).toISOString().slice(0,10);return !!rec&&((rec.cookDays60||{})[day]||0)<3}
function restContest60(uid,r=restState60()){let i=r.dishes.findIndex(d=>d.uid===uid),d=r.dishes[i];if(!d||!restContestAllowed60(d,r))return false;let e=eventActive39('cook',d.at,now()),rec=eventLedger39(e),day=new Date(now()+9*3600000).toISOString().slice(0,10);if(!rec.cookDays60)rec.cookDays60={};rec.cookDays60[day]=(rec.cookDays60[day]||0)+1;let score=restScore60(restBy60(d.id),d.quality,d.stars);if(score>rec.score){rec.score=score;rec.best={id:d.id,score,at:d.at}}r.dishes.splice(i,1);update('品評会に出品：'+score+'点（端末内テスト記録）');return true}
function restCommand60(cmd,x,y){let r=restState60(),i=Number(x),g=r.guests.find(q=>q.uid===i);if(!['restaurant52','creative71'].includes(panel))return false;
 if(cmd==='v10restBgm120'){restBgmToggle120();return true}
 if(cmd==='v10restRetryArt66'){if(restArtLoad66==='error'){restArtLoad66='idle';render()}return true}
 if(cmd==='v10restDismiss61'){restModalClose61();restModal61(r);return true}
 if(cmd==='v10restNoticeOK61'){r.notices61.shift();restModalClose61();save();restModal61(r);return true}
 if(cmd==='v10restPrice61'){if(restKnown60(restBy60(x),r)){restPriceEdit61=x;restSelected60=-1;restModal61(r,true)}return true}
 if(cmd==='v10restPriceStep61'||cmd==='v10restPriceReset61'){let a=restBy60(restPriceEdit61),el=$('restPriceInput61');if(a&&el){let v=Number(el.value)||restMenuPrice61(a,r);el.value=cmd==='v10restPriceReset61'?restDefault61(a):restClamp60(v+Number(x),1,999999)}return true}
 if(cmd==='v10restPriceSave61'){let el=$('restPriceInput61');if(el&&restSetPrice61(r,restPriceEdit61,Number(el.value))){let name=$('restNameInput67')?.value.trim().slice(0,24);if(name)r.names67[restPriceEdit61]=name;else delete r.names67[restPriceEdit61];restModalClose61();update('メニューを変更しました')}else restError61('1〜999,999 Gの整数を入力してください。');return true}
 if(cmd==='v10restStaffDetail117'){if(restTab60==='staff'&&r.staff.some(a=>a.id===i)){restStaffFocus117=restStaffFocus117===i?-1:i;render()}return true}
 if(cmd==='v10restTab60'){if(['service','recipe','staff','hire','guest','memo','report'].includes(x)){restTab60=x;restSelected60=-1;if(x==='hire')restHiringSeen117(r);render();if($('sheet'))$('sheet').scrollTop=0}return true}
 if(cmd==='v10restTutReset64'){r.tutorial64={done:false,uid:null,stage:0};r.tutCongrats64=false;update();return true}
 if(cmd==='v10restOpen60'){if(!r.open){let missing=restMissing64(r);if(missing.length){restTab60='staff';r.pause64='開店にはレジ・注文・配膳・清掃の勤務スタッフが必要です。';update();return true}if(s.coins<Math.ceil(restWageTotal64(r)/60)){r.pause64='給与を支払うGが不足しています。';update();return true}r.open=true;r.pause64='';r.spawn=r.clock}else{r.open=false}update(r.open?'開店しました':'閉店しました');return true}
 if(cmd==='v10restVIP60')return true;
 if(cmd==='v10restGuest60'){if(g?.state==='call'){note('注文受付スタッフが自動で注文を伺います。');return true}if(g?.state==='servewait'||g?.state==='serving'){note('配膳スタッフが料理を運びます。');return true}if(g?.state==='cashwait'||g?.state==='cashwork'){note('レジスタッフが会計を行います。');return true}if(g&&g.state==='call'){restSelected60=i;restPriceEdit61='';restModal61(r,true)}else if(g){note(g.state==='think'?'メニューを見ています。✋が出たら注文できます。':'お客様は移動・食事中です。')}return true}
 if(cmd==='v10restAccept60'||cmd==='v10restNormal60'){if(restOrder60(r,g,cmd==='v10restNormal60')){restModalClose61();update('注文を受け付けました')}else if(g?.priceRejected84){restModalClose61();update('価格を見て注文を見送りました')}else restError61(r.prep61?'厨房で作り置きを調理中です。完成後に注文できます。':'作り置き、または特別注文用の食材・品質が不足しています。');return true}
 if(cmd==='v10restDecline60'){if(g?.state==='call'){restUnorderedExit67(r,g);restModalClose61();update('注文をお断りしました')}return true}
 if(cmd==='v10restPay60'){restModalClose61();note('レジスタッフが会計を行います。');return true}
 if(cmd==='v10restClean60'){let j=r.dirt.findIndex(q=>q.uid===i);if(j>=0){r.dirt.splice(j,1);if(r.cleaner105?.target===i){r.cleaner105.target=null;r.cleaner105.phase='idle';r.cleaner105.until=0}update('店内をきれいにしました')}return true}
 if(cmd==='v10restPremiumBuy106'){if(restPremiumBuy106(r,i))update(restStaffNames60[i]+'を永久解放しました！');return true}
 if(cmd==='v10restHire60'){let candidates=restCandidates117(r);if((candidates.includes(i)||restPremiumAvailable106(r,i))&&['cash','order','serve','clean'].includes(y)&&r.staff.length<4&&!r.staff.some(a=>a.id===i||a.role===y)){r.staff.push({id:i,role:y,xp:0,active:true,pay:0});update(restStaffDef60(i).name+'を採用しました')}return true}
 if(cmd==='v10restFire60'){let j=r.staff.findIndex(a=>a.id===i);if(j>=0&&confirm(restStaffDef60(i).name+'を解雇しますか？')){let former=r.staff.splice(j,1)[0];r.staffArchive103=(r.staffArchive103||[]).filter(a=>a.id!==former.id);r.staffArchive103.push({...former,active:false,skillUntil104:0});if(r.open&&restMissing64(r).length)restPause64(r,'スタッフが不足したため閉店しました。');update('雇用を終了しました')}return true}
 if(cmd==='v10restStaffToggle60'){let a=r.staff.find(q=>q.id===i);if(a){a.active=a.active===false;if(r.open&&restMissing64(r).length)restPause64(r,'スタッフが不足したため閉店しました。');update()}return true}
 if(cmd==='v10restMake60'){if(!restMake60(x,[],y))seedNotice58(r.prep61||r.guests.some(g=>g.state==='cook')?'厨房は調理中です':'食材が不足しています',false);return true}
 if(cmd==='v10restMethod60'){if(restMethods60.includes(x)){restMethod60=x;render()}return true}
 if(cmd==='v10restPick60'){let item=restItems60().find(a=>a.id===x),part=Number(y);if(item?.parts[part]?.count()){let old=restPick60.find(q=>restBaseID60(q.id)===restBaseID60(x));if(old?.id===x&&old?.part===part)restPick60=restPick60.filter(q=>q!==old);else if(old){old.id=x;old.part=part;}else if(restPick60.length<5)restPick60.push({id:x,part});render()}return true}
 if(cmd==='v10restReset60'){restPick60=[];render();return true}
 if(cmd==='v10restResearch60'){if(restMake60('',restPick60,restMethod60,true)){restPick60=[];render()}else seedNotice58('食材を確認してください',false);return true}
 if(cmd==='v10restFailed60'){let n=r.failed;if(n){s.coins+=n*5;r.failed=0;update('不思議な料理を出荷しました')}return true}
 if(cmd==='v10restContest60'){restContest60(i,r);return true}
 return false
}



