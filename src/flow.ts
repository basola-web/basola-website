import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';



gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});
const advance=(seconds:number)=>scroller?.raf(seconds*1000);
// Keep the native document, history, keyboard and touch scrolling intact.
const desktop=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
let scroller:Lenis|undefined;
const contact=document.getElementById('contact');
function setup(){
 gsap.ticker.remove(advance);
 scroller?.destroy();
 scroller=desktop.matches?new Lenis({
  autoRaf:false,lerp:.1,smoothWheel:true,syncTouch:false,
  stopInertiaOnNavigate:true,
  prevent:el=>el.matches('select,textarea,[data-lenis-prevent],.open nav'),
  virtualScroll:({event,deltaY})=>{
   if(event.type!=='wheel'||!Number.isFinite(deltaY)||event.ctrlKey||event.shiftKey)return false;
   // At the form and footer, let the browser handle both directions immediately.
   // Clear any in-flight target before returning a native wheel event, even
   // over the textarea (which bypasses the smooth handler altogether).
   if(contact && contact.getBoundingClientRect().top<=innerHeight*.65){
    if(scroller?.isScrolling==='smooth'){scroller.stop();scroller.start()}
    return false;
   }
   return true;
  }
 }):undefined;
 if(scroller){
  scroller.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(advance);
 }
}
function interrupt(){
 if(scroller?.isScrolling==='smooth'){
  scroller.scrollTo(window.scrollY,{immediate:true,force:true});
 }
}
window.addEventListener('pointerdown',interrupt,{passive:true,capture:true});
window.addEventListener('keydown',interrupt,true);
desktop.addEventListener('change',setup);
setup();


// Refresh only on layout changes, never during ordinary scrolling.
let queued=0;
function refreshLayout(){
 cancelAnimationFrame(queued);
 queued=requestAnimationFrame(()=>{scroller?.resize(); ScrollTrigger.refresh()});
}
document.fonts.ready.then(refreshLayout);
window.addEventListener('pageshow',refreshLayout);
document.addEventListener('toggle',refreshLayout,true);
new ResizeObserver(refreshLayout).observe(document.querySelector('main')!);

if(!document.body.classList.contains('home')){
 gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
  for(const node of document.querySelectorAll('.specs dl > div,.prose .endLinks,.dossier .invite p:not(.paper)')){
   gsap.fromTo(node,{opacity:.8,y:10},{opacity:1,y:0,ease:'sine.out',scrollTrigger:{
    trigger:node,start:'top 99%',end:'clamp(top 80%)',scrub:true}});
  }
  // Only the rule moves. Headings, column labels and data keep their layout.
  for(const row of document.querySelectorAll('.experiments .row')){
   gsap.fromTo(row,{'--trace':0},{'--trace':1,ease:'none',scrollTrigger:{
    trigger:row,start:'top 92%',end:'top 58%',scrub:true}});
  }
  for(const node of document.querySelectorAll('main h2:not(.experiments h2),main .story,main .gallery img')){
   gsap.fromTo(node,{y:22,opacity:.76},{y:0,opacity:1,scrollTrigger:{trigger:node,start:'top bottom',end:'top 78%',scrub:true}});
  }
 });
}
