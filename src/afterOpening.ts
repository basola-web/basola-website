// Both users of the shared canvas must wait, including a map inside the
// observer's preload margin. Deep links and skipped intros remain immediate.
export const afterOpening = new Promise<void>(resolve=>{
 if(!document.documentElement.dataset.arrival){resolve();return}
 window.addEventListener('basola-arrived',()=>{
  if(scrollY>0 || location.hash){resolve();return}
  // Do not compile shaders during the poster/video dissolve.
  const wake=()=>{
   clearTimeout(delay);
   window.removeEventListener('scroll',wake);
   if(scrollY>0){resolve();return}
   if('requestIdleCallback' in window)window.requestIdleCallback(()=>resolve(),{timeout:450});
   else setTimeout(resolve,80);
  };
  const delay=setTimeout(wake,550);
  window.addEventListener('scroll',wake,{passive:true,once:true});
 },{once:true});
});
