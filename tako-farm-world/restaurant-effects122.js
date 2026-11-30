/* FARMELUNE 1.20: UFO emitter tracking and original restaurant music. */
let restBeamFrame120=0;
function restBeamLocal122(rect,x,y){return [(x-rect.left)*100/rect.width,(y-rect.top)*100/rect.height]}
function restBeamTrack120(){
 restBeamFrame120=0;
 if(panel!=='restaurant52'||document.hidden)return;
 const root=document.getElementById('restActors60'),stage=root?.closest('.restStage60');
 if(!root||!stage)return;
 const beams=root.querySelectorAll('svg.restBeam106.ufo');
 if(!beams.length)return;
 const emitter=root.querySelector('[data-rest-key="premium21"] .restBeamEmitter122');
 if(emitter){
  const e=emitter.getBoundingClientRect();
  for(const beam of beams){
   const b=beam.getBoundingClientRect(),ring=beam.querySelector('ellipse'),paths=beam.querySelectorAll('path');
   if(b.width<=0||b.height<=0||!ring||paths.length<2)continue;
   let [sx,sy]=restBeamLocal122(b,e.left+e.width/2,e.top+e.height/2);
   let x=Number(beam.dataset.beamX),y=Number(beam.dataset.beamY);
   if(beam.dataset.beamDirt!==undefined){
    const dirt=[...root.querySelectorAll('.restDirt105')].find(el=>el.dataset.a==='v10restClean60:'+beam.dataset.beamDirt);
    if(dirt){const d=dirt.getBoundingClientRect();[x,y]=restBeamLocal122(b,d.left+d.width/2,d.top+d.height/2)}
   }
   if(![sx,sy,x,y].every(Number.isFinite))continue;
   let dx=(x-sx)*b.width/100,dy=(y-sy)*b.height/100,len=Math.hypot(dx,dy)||1;
   let px=-dy/len*7*100/b.width,py=dx/len*7*100/b.height;
   paths[0].setAttribute('d','M'+sx+' '+sy+' L'+(x+px)+' '+(y+py)+' L'+(x-px)+' '+(y-py)+' Z');
   paths[1].setAttribute('d','M'+sx+' '+sy+' L'+x+' '+y);
   ring.setAttribute('cx',x);ring.setAttribute('cy',y);
   ring.setAttribute('rx',9*100/b.width);ring.setAttribute('ry',5*100/b.height);
   beam.classList.add('aligned122');
  }
 }
 restBeamFrame120=requestAnimationFrame(restBeamTrack120);
}
function restBeamWake120(){if(!restBeamFrame120&&!document.hidden&&panel==='restaurant52'&&document.querySelector('#restActors60 svg.restBeam106.ufo'))restBeamFrame120=requestAnimationFrame(restBeamTrack120)}
let restBgmEnabled120=true;
try{restBgmEnabled120=localStorage.getItem('farmelune_restaurant_bgm120')!=='off'}catch(e){}
let restBgmCtx120=null,restBgmBus120=null,restBgmTimer120=null,restBgmNext120=0,restBgmBar120=0,restBgmToken120=0;
const restBgmBeat120=60/104;
// Original melody, in MIDI note numbers; null is a rest. Each slot is an eighth note.
const restBgmTune120=[
 [76,null,79,81,79,76,74,null],[72,74,76,null,67,69,72,null],
 [77,null,76,74,72,74,77,null],[79,77,74,null,71,74,76,null],
 [76,79,84,null,81,79,76,74],[72,null,76,79,77,76,72,null],
 [74,77,81,null,79,77,74,72],[71,74,79,77,74,72,null,null],
 [69,72,76,null,79,76,72,69],[67,71,74,null,76,74,71,null],
 [65,69,72,76,74,72,69,null],[67,71,74,77,76,74,71,null],
 [72,76,79,84,81,79,76,null],[74,77,81,77,74,72,69,null],
 [71,74,77,79,77,74,71,74],[72,null,76,79,72,null,null,null]
];
const restBgmChords120=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,55,59,62],[48,60,64,67],[45,57,60,64],[50,57,62,65],[43,55,59,62],[45,57,60,64],[47,55,59,62],[41,57,60,65],[43,55,59,62],[48,60,64,67],[50,57,62,65],[43,55,59,62],[48,60,64,67]];
function restBgmNote120(m,t,d,type,volume){
 const ctx=restBgmCtx120,bus=restBgmBus120;if(!ctx||!bus||m===null)return;
 const osc=ctx.createOscillator(),gain=ctx.createGain();
 osc.type=type;osc.frequency.value=440*Math.pow(2,(m-69)/12);
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.018);
 gain.gain.exponentialRampToValueAtTime(.0001,t+d);
 osc.connect(gain);gain.connect(bus);osc.onended=()=>{osc.disconnect();gain.disconnect()};
 osc.start(t);osc.stop(t+d+.015);
}
function restBgmSchedule120(){
 const ctx=restBgmCtx120;if(!ctx||ctx.state!=='running'||!restBgmBus120)return;
 if(document.hidden||panel!=='restaurant52'||!restBgmEnabled120){restBgmStop120();return}
 if(restBgmNext120<ctx.currentTime-.1)restBgmNext120=ctx.currentTime+.04;
 while(restBgmNext120<ctx.currentTime+.35){
  const i=restBgmBar120%128,bar=Math.floor(i/8),step=i%8,t=restBgmNext120,ch=restBgmChords120[bar],b=restBgmBeat120;
  restBgmNote120(restBgmTune120[bar][step],t,b*.43,'triangle',.046);
  if(step%4===0)restBgmNote120(ch[0],t,b*.77,'triangle',.032);
  if(step%2===1)restBgmNote120(ch[1+((step-1)/2)%3],t,b*.38,'sine',.022);
  restBgmBar120++;restBgmNext120+=b/2;
 }
}
function restBgmLabel120(){const b=document.getElementById('restBgm120');if(b){const playing=restBgmEnabled120&&restBgmTimer120!==null&&restBgmCtx120?.state==='running';b.textContent=playing?'♫ ON':restBgmEnabled120?'♫ 再生':'♫ OFF';b.setAttribute('aria-pressed',String(!!playing));b.classList.toggle('on120',!!playing)}}
function restBgmStop120(){restBgmToken120++;if(restBgmTimer120!==null){clearInterval(restBgmTimer120);restBgmTimer120=null}if(restBgmBus120){try{restBgmBus120.disconnect()}catch(e){}restBgmBus120=null}restBgmLabel120()}
function restBgmEnter120(){
 if(!restBgmEnabled120||document.hidden||panel!=='restaurant52'){restBgmLabel120();return}
 if(restBgmTimer120!==null){restBgmLabel120();return}
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  if(!restBgmCtx120||restBgmCtx120.state==='closed')restBgmCtx120=new C();
  const ctx=restBgmCtx120,token=++restBgmToken120;
  const start=()=>{if(token!==restBgmToken120||!restBgmEnabled120||document.hidden||panel!=='restaurant52'||ctx.state!=='running')return;restBgmBus120=ctx.createGain();restBgmBus120.gain.value=.6;restBgmBus120.connect(ctx.destination);restBgmNext120=ctx.currentTime+.04;restBgmBar120=0;restBgmTimer120=setInterval(restBgmSchedule120,90);restBgmSchedule120();restBgmLabel120()};
  if(ctx.state==='running')start();else ctx.resume().then(start).catch(()=>restBgmLabel120());
 }catch(e){restBgmLabel120()}
}
function restBgmToggle120(){
 if(restBgmEnabled120&&restBgmTimer120===null){restBgmEnter120();return}
 restBgmEnabled120=!restBgmEnabled120;
 try{localStorage.setItem('farmelune_restaurant_bgm120',restBgmEnabled120?'on':'off')}catch(e){}
 if(restBgmEnabled120)restBgmEnter120();else restBgmStop120();restBgmLabel120();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){restBgmStop120();if(restBeamFrame120){cancelAnimationFrame(restBeamFrame120);restBeamFrame120=0}}else{restBeamWake120();if(typeof panel!=='undefined'&&panel==='restaurant52')restBgmEnter120()}});
