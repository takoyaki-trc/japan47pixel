/* FARMELUNE — "Moonlit Meadow", original synthesized farm music.
   No third-party recordings, samples or melodies are used. */
window.FarmMusic128=(()=>{
 const key='farmelune_dev_farm_bgm128',beat=60/76;
 const chords=[
 [48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,57,62],
 [48,55,60,64],[45,52,57,64],[50,57,60,65],[43,50,55,59],
 [41,48,57,60],[48,55,59,64],[45,52,60,64],[43,50,57,62],
 [41,48,52,57],[50,57,60,65],[43,50,55,59],[48,55,60,64]];
 // Eight half-beat positions per bar, [MIDI pitch, duration in beats].
 const melody=[
 [[64,1.4],null,[67,.8],null,[69,1.7],null,null,null],
 [[67,1.3],null,[64,.8],null,[60,1.4],null,null,null],
 [null,[65,.8],[67,.8],null,[64,1.5],null,null,null],
 [[62,1.5],null,null,[59,.5],[62,1.5],null,null,null],
 [[64,.8],null,[67,1.3],null,null,[72,.5],[71,.8],null],
 [[69,1.7],null,null,null,[67,.8],null,[64,.8],null],
 [[65,1.3],null,[62,.8],null,[60,1.5],null,null,null],
 [[59,1.6],null,null,null,[62,1.4],null,null,null],
 [[69,1.4],null,[72,.8],null,[76,1.4],null,null,null],
 [[74,1.4],null,[71,.8],null,[67,1.5],null,null,null],
 [[72,.8],null,[69,.8],null,[64,1.6],null,null,null],
 [null,[62,.6],[67,1.4],null,null,[69,.5],[71,.8],null],
 [[72,1.4],null,[69,.8],null,[65,1.5],null,null,null],
 [[64,.8],null,[65,.8],null,[62,1.7],null,null,null],
 [[59,1.3],null,[62,.8],null,[67,1.5],null,null,null],
 [[64,1.6],null,null,null,[60,1.7],null,null,null]];
 let enabled=true;try{enabled=localStorage.getItem(key)!=='off'}catch(e){}
 let ctx=null,bus=null,timer=null,pending=false,token=0,unlocked=false,next=0,step=0,getPanel=()=>'',button=null;
 const eligible=()=>enabled&&!document.hidden&&!['restaurant52','creative71'].includes(getPanel());
 const running=()=>timer!==null&&ctx?.state==='running';
 function label(){if(!button)return;button.textContent=enabled?'♪':'♪̸';button.classList.toggle('musicOn128',running());button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'農園BGM：オン（タップでオフ）':'農園BGM：オフ（タップでオン）');button.title=enabled?'農園BGM ON':'農園BGM OFF'}
 function tone(m,t,d,v,kind){if(!bus)return;const g=ctx.createGain(),o=ctx.createOscillator(),f=440*2**((m-69)/12);o.type=kind==='lead'?'triangle':'sine';o.frequency.value=f;
 const attack=kind==='lead'?.045:.065,release=kind==='lead'?.28:.36,end=t+d+release;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v*.25),t+d);g.gain.exponentialRampToValueAtTime(.0001,end);
 o.connect(g);g.connect(bus);o.onended=()=>{try{o.disconnect();g.disconnect()}catch(e){}};o.start(t);o.stop(end+.015)}
 function schedule(){if(!eligible()){stop();return}if(!running()||!bus)return;if(next<ctx.currentTime-.2)next=ctx.currentTime+.055;
 while(next<ctx.currentTime+.22){const bar=Math.floor(step/8)%16,i=step%8,ch=chords[bar],m=melody[bar][i],t=next;
 if(m)tone(m[0],t,m[1]*beat,.055,'lead');
 if(i===0||i===4)tone(ch[0],t,beat*1.6,.048,'bass');
 if(i%2===0)tone(ch[1+(i/2)%3],t,beat*.76,.032,'keys');
 if(i===2||i===6)tone(ch[2],t+.035,beat*.65,.013,'keys');
 step=(step+1)%128;next+=beat/2}}
 function stop(){token++;pending=false;if(timer!==null){clearInterval(timer);timer=null}if(bus){const old=bus;bus=null;try{const t=ctx.currentTime;old.gain.cancelScheduledValues(t);old.gain.setTargetAtTime(.0001,t,.035);setTimeout(()=>{try{old.disconnect()}catch(e){}},160)}catch(e){try{old.disconnect()}catch(e2){}}}label()}
 function sync(){if(!eligible()){if(timer!==null||pending||bus)stop();return}if(!unlocked||pending||running())return;
 if(timer!==null||bus)stop();const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 try{if(!ctx||ctx.state==='closed')ctx=new C();const mine=++token;pending=true;
 const start=()=>{if(mine!==token)return;pending=false;if(!eligible()||ctx.state!=='running'){label();return}bus=ctx.createGain();bus.gain.value=.48;const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=2100;filter.Q.value=.2;bus.connect(filter);filter.connect(ctx.destination);const old=bus;const disconnect=old.disconnect.bind(old);old.disconnect=()=>{disconnect();filter.disconnect()};next=ctx.currentTime+.045;timer=setInterval(schedule,90);schedule();label()};
 if(ctx.state==='running')start();else Promise.resolve(ctx.resume()).then(start).catch(()=>{if(mine===token){pending=false;label()}});
 }catch(e){pending=false;label()}}
 function init(panelReader){getPanel=panelReader;button=document.getElementById('farmBgm128');if(!button)return;label();
 button.addEventListener('click',()=>{const first=!unlocked;unlocked=true;enabled=first&&enabled?true:!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch(e){}if(enabled)sync();else stop();label()});
 const gesture=e=>{if(e.target?.closest?.('#farmBgm128'))return;unlocked=true;sync()};
 document.addEventListener('pointerdown',gesture,{passive:true});document.addEventListener('keydown',gesture);
 document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',stop);window.addEventListener('pageshow',sync)}
 return {init,sync};
})();