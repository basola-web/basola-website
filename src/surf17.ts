// Locally synthesised surf. The audio graph only exists after a gesture.
const button=document.querySelector<HTMLButtonElement>('#surf17')!;
const stop=document.querySelector<HTMLButtonElement>('#mute17')!;
const hero=document.querySelector<HTMLElement>('.hero')!;
const plant=document.querySelector<HTMLElement>('.journey')!;
const sunset=document.querySelector<HTMLElement>('#contact')!;
let ctx:AudioContext|undefined, filter:BiquadFilterNode, volume:GainNode, scheduled=0, away=false;
function sync(){
 scheduled=0;
 if(!ctx)return;
 const t=ctx.currentTime,box=plant.getBoundingClientRect();
 const coast=Math.min(1,Math.max(0,box.top/innerHeight,1-sunset.getBoundingClientRect().top/innerHeight));
 volume.gain.setTargetAtTime(.016+.079*coast,t,.4);
 filter.frequency.setTargetAtTime(240+coast*785,t,.5);
}
document.addEventListener('interview21',()=>{if(document.querySelector('#interview21[open]'))ctx?.suspend();else if(!document.hidden)ctx?.resume()});
function tick(){if(ctx&&!scheduled)scheduled=requestAnimationFrame(sync)}
async function toggle(){
 if(ctx){
  const done=ctx;ctx=undefined;
  volume.gain.setTargetAtTime(0,done.currentTime,.028);
  setTimeout(()=>done.close(),170);
 }else{
  const c=ctx=new AudioContext();
  const noise=c.createBuffer(1,c.sampleRate*6,c.sampleRate);
  const a=noise.getChannelData(0);
  for(let i=0;i<a.length;i++){
   const k=i/a.length*2*Math.PI;
   a[i]=(Math.random()*2-1)*(.51-.32*Math.cos(k)+.11*Math.sin(3*k));
  }
  const sea=c.createBufferSource();sea.buffer=noise;sea.loop=true;
  filter=c.createBiquadFilter();filter.type='lowpass';filter.Q.value=.15;
  volume=c.createGain();volume.gain.value=0;
  sea.connect(filter).connect(volume).connect(c.destination);sea.start();
  try{await c.resume();sync()}catch{await c.close();ctx=undefined}
 }
 button.setAttribute('aria-pressed',String(!!ctx));stop.hidden=!ctx||!away;
}
if(window.AudioContext){
 document.querySelector('header .languages')?.after(stop);
 button.hidden=false;
 button.onclick=stop.onclick=toggle;
 new IntersectionObserver(([entry])=>{away=!entry.isIntersecting;stop.hidden=!ctx||!away}).observe(hero);
 window.addEventListener('scroll',tick,{passive:true});
 document.addEventListener('visibilitychange',()=>document.hidden||document.querySelector('#interview21[open]')?ctx?.suspend():ctx?.resume());
 window.addEventListener('pagehide',()=>ctx?.suspend());
 window.addEventListener('pageshow',()=>ctx?.resume());
}
