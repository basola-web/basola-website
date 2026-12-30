const movie=document.querySelector<HTMLDialogElement>('#interview21')!;
const clip=movie.querySelector('video')!;
const watch=document.querySelector<HTMLButtonElement>('#watch21')!;
const sound=()=>document.dispatchEvent(new Event('interview21'));
watch.onclick=()=>{
 movie.showModal();
 sound();
 clip.currentTime=0;
 clip.play().catch(()=>{ /* Native controls remain available. */ });
};
movie.querySelector('button')!.onclick=()=>movie.close();
movie.addEventListener('click',e=>{if(e.target===movie)movie.close()});
movie.addEventListener('close',()=>{
 clip.pause();
 sound();
 watch.focus({preventScroll:true});
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clip.pause()});
addEventListener('pagehide',()=>{if(movie.open)movie.close()});

const stage=document.getElementById('foerdern')!;
const buttons=Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-part21]'));
const images=stage.querySelectorAll('.piece21');
const captions=stage.querySelectorAll('.uses21 > span');
function show(n:number){
 stage.dataset.choice=String(n);
 buttons.forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(n===i));
  captions[i].setAttribute('aria-hidden',String(n!==i));
 });
 images.forEach((im,i)=>im.setAttribute('aria-hidden',String(i+1!==n)));
}
buttons.forEach((b,i)=>{
 b.onclick=()=>show(i);
 b.onpointerenter=e=>{if(e.pointerType==='mouse')show(i)};
 b.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();
   const n=(i+(e.key==='ArrowLeft'?3:1))%4;
   buttons[n].focus();show(n);
  }
 };
});

// On narrow screens the browser control strip otherwise pushes captions over the face.
const below=document.getElementById('captions21')!;
const small=matchMedia('(max-width:660px) and (min-height:440px)');
const track=clip.querySelector<HTMLTrackElement>('track[default]')!.track;
function cue(){
 const visible=!Array.from(clip.textTracks).some(t=>t.mode==='showing') && track.mode==='hidden' && !document.fullscreenElement && small.matches;
 below.hidden=!visible;
 below.textContent=visible?(track.activeCues?.[0] as VTTCue|undefined)?.text||'':'';
}
function fit(){
 if(track.mode!=='disabled' && !Array.from(clip.textTracks).some(t=>t!==track&&t.mode==='showing')){
  track.mode=small.matches&&!document.fullscreenElement?'hidden':'showing';
 }
 cue();
}
track.addEventListener('cuechange',cue);
clip.textTracks.addEventListener('change',cue);
clip.addEventListener('loadedmetadata',fit);
document.addEventListener('fullscreenchange',fit);
small.addEventListener('change',fit);
