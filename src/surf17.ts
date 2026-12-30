// Excerpt of Oceanwavescrushing by Luftrum, CC BY 3.0. Fetch only on request.
const button=document.querySelector<HTMLButtonElement>('#surf17')!;
const stop=document.querySelector<HTMLButtonElement>('#mute17')!;
const plant=document.querySelector<HTMLElement>('.journey')!;
const sunset=document.querySelector<HTMLElement>('#contact')!;
let ctx:AudioContext|undefined, volume:GainNode|undefined, scheduled=0;
let recording:AudioBuffer|undefined;
function sync(){
 scheduled=0;
 ui();
 if(!ctx||!volume)return;
 const coast=Math.min(1,Math.max(0,plant.getBoundingClientRect().top/innerHeight,1-sunset.getBoundingClientRect().top/innerHeight));
 volume.gain.setTargetAtTime(.105+.42*coast,ctx.currentTime,.38);
}
function ui(){
 button.setAttribute('aria-pressed',String(!!ctx));
 stop.hidden=!ctx||scrollY<innerHeight*.09;
}
function visibility(){
 if(!ctx)return;
 if(document.hidden||document.querySelector('#interview21[open]'))void ctx.suspend();
 else void ctx.resume();
}
function tick(){if(ctx&&!scheduled)scheduled=requestAnimationFrame(sync)}
async function toggle(){
 if(ctx){
  const done=ctx;ctx=undefined;
  volume?.gain.setTargetAtTime(0,done.currentTime,.028);
  volume=undefined;
  setTimeout(()=>done.close(),170);
  ui();return;
 }
 const c=ctx=new AudioContext();
 ui();
 try{
  await c.resume();
  if(!recording){
   const response=await fetch('/assets/surf23.mp3');
   if(!response.ok)throw Error('Surf unavailable');
   const bytes=await response.arrayBuffer();
   if(ctx!==c)return;
   recording=await c.decodeAudioData(bytes);
  }
  if(ctx!==c)return;
  const sea=c.createBufferSource();sea.buffer=recording;sea.loop=true;
  volume=c.createGain();volume.gain.value=0;
  sea.connect(volume).connect(c.destination);sea.start();
  sync();visibility();
 }catch{
  if(ctx===c){ctx=undefined;volume=undefined;ui();void c.close()}
 }
}
if(window.AudioContext){
 document.querySelector('header .languages')?.after(stop);
 button.hidden=false;
 button.onclick=stop.onclick=toggle;
 window.addEventListener('scroll',tick,{passive:true});
 document.addEventListener('visibilitychange',visibility);
 document.addEventListener('interview21',visibility);
 window.addEventListener('pagehide',()=>ctx?.suspend());
 window.addEventListener('pageshow',visibility);
}
