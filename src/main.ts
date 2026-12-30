import './map181';
import './surf17';
import "./process";
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const video = document.querySelector("video")!;
const film = document.querySelector<HTMLButtonElement>("#film")!;
function update() {
  film.classList.toggle("playing", !video.paused);
  film.setAttribute(
    "aria-label",
    (video.paused ? film.dataset.play : film.dataset.pause)!,
  );
}
const revealFrame=()=>video.classList.add('hasFrame181');
video.addEventListener('playing',()=>{
 if(typeof video.requestVideoFrameCallback==='function')video.requestVideoFrameCallback(revealFrame);
 else requestAnimationFrame(revealFrame);
},{once:true});
const play = () => video.play().catch(update);
video.addEventListener("play", update);
video.addEventListener("pause", update);
const connection=(navigator as Navigator & {connection?:{saveData?:boolean,effectiveType?:string}}).connection;
let wantsVideo=!motion.matches&&!connection?.saveData&&!['slow-2g','2g'].includes(connection?.effectiveType||'');
update();
let inView=false;
let opening=!!document.documentElement.dataset.arrival;
// Buffer without compositing a moving video underneath the expanding mask.
if(opening){
 if(wantsVideo)video.preload='auto';
 window.addEventListener('basola-arrived',()=>{
  opening=false;
  requestAnimationFrame(syncVideo);
 },{once:true});
}

function syncVideo(){
 if(!opening && wantsVideo && inView && !document.hidden)play();
 else video.pause();
}
film.onclick=()=>{wantsVideo=video.paused;syncVideo()};
new IntersectionObserver(([entry])=>{
 inView=entry.isIntersecting;
 syncVideo();
}).observe(video.closest(".hero")!);
document.addEventListener("visibilitychange",syncVideo);
motion.addEventListener("change", () => {
  if (motion.matches){wantsVideo=false;video.pause()}
});
document.querySelectorAll<HTMLAnchorElement>(".option").forEach(
  (a) =>
    (a.onclick = () => {
      const selector = document.querySelector<HTMLSelectElement>("form select")!;
      selector.value = a.dataset.key!;
      showPrompt();
      requestAnimationFrame(() => document.querySelector<HTMLInputElement>("input[name=name]")!.focus({ preventScroll: true }));
    }),
);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("seen");
          io.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll("[data-in]").forEach((e) => io.observe(e));
}

const team = document.getElementById("team")!;
const more = team.querySelector<HTMLButtonElement>(".allPeople")!;
const expandText = more.textContent;
team.classList.add("expandable");
more.onclick = () => {
  const expanded = team.classList.toggle("expanded");
  more.setAttribute("aria-expanded", String(expanded));
  more.textContent = expanded ? more.dataset.less! : expandText;
  if (!expanded) more.scrollIntoView({ block: "center", behavior: "instant" });
};
const form = document.querySelector<HTMLFormElement>("#contact form")!;
if (new URLSearchParams(location.search).get("topic") === "lab") {
  const category = form.querySelector("select")!;
  if (!category.value) category.value = "testing";
}
const submit = form.querySelector("button")!;
const normal = submit.innerHTML;
form.addEventListener("submit", () => {
  submit.textContent = submit.dataset.send!;
  submit.disabled = true;
});
addEventListener("pageshow", () => {
  submit.disabled = false;
  submit.innerHTML = normal;
});
if (new URLSearchParams(location.search).get("sent") === "1") {
  const thanks = document.querySelector<HTMLElement>(".thanks")!;
  thanks.hidden = false;
  thanks.focus({ preventScroll: true });
  history.replaceState(null, "", location.pathname + "#contact");
}

const category = form.querySelector('select')!;
const promptLine = document.querySelector<HTMLElement>('#prompt')!;
function showPrompt() {
  const match=Array.from(document.querySelectorAll<HTMLElement>('.option')).find(a=>a.dataset.key===category.value);
  const guide=form.querySelector<HTMLElement>('.guide')!;
  guide.hidden=!match;
  guide.querySelector('a')!.hidden=category.value!=='testing';
  guide.querySelector('#helpText')!.textContent=match?.dataset.info || '';
  promptLine.textContent=match?.dataset.prompt || '';
}
category.addEventListener('change',showPrompt);
window.addEventListener('pageshow',showPrompt);
showPrompt();

import './cinema';

// Let the video start before the shared renderer. Wait for
// the first unobstructed paint and is shared with the map.
import { afterOpening } from './afterOpening';
afterOpening.then(()=>{if(!motion.matches) import('./world').then(m=>m.world()).catch(()=>{})});

// Keep existing single-tap links. Only the decorative preview changes.
const offers=Array.from(document.querySelectorAll<HTMLAnchorElement>('#mitmachen .option'));
const previews=Array.from(document.querySelectorAll<HTMLElement>('.opportunity img,.opportunity svg'));
if(offers.length===4&&previews.length===4){
 const section=document.getElementById('mitmachen')!;
 const small=matchMedia('(max-width:900px)');
 let current=0,pending=0,active=false;
 function select(i:number){
  offers.forEach((a,j)=>a.classList.toggle('chosen14',i===j));
  if(current===i)return;
  previews[current].removeAttribute('data-active');
  previews[i].setAttribute('data-active','yes');current=i;
 }
 function follow(){
  pending=0;
  if(!small.matches||!active||section.contains(document.activeElement))return;
  let best=Infinity,index=0;
  offers.forEach((a,i)=>{
   const b=a.getBoundingClientRect(),gap=Math.abs(b.top+b.height*.5-innerHeight*.59);
   if(gap<best){best=gap;index=i}
  });
  select(index);
 }
 function tick(){if(active&&small.matches&&!pending)pending=requestAnimationFrame(follow)}
 offers.forEach((link,i)=>{
  const frame=document.createElement('span');
  frame.className='mobileStill';
  frame.setAttribute('aria-hidden','true');
  frame.append((previews[i].closest('picture')||previews[i]).cloneNode(true));
  link.querySelector('span')!.prepend(frame);
  link.addEventListener('focus',()=>select(i));
  link.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')select(i)});
 });
 const watch=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;tick()});
 watch.observe(section);
 window.addEventListener('scroll',tick,{passive:true});
 window.addEventListener('resize',tick);
 document.body.classList.add('previewReady');
}

// Retain the progress boat when WebGL2 is unavailable or the context is lost.
const rescue=document.querySelector<SVGSVGElement>('.seaFallback svg')!;
let boatFrame=0;
function backup(){
 if(boatFrame||motion.matches||document.getElementById('pacific'))return;
 boatFrame=requestAnimationFrame(()=>{
  boatFrame=0;
  const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  const fraction=Math.min(1,Math.max(0,scrollY/max));
  const run=document.documentElement.clientWidth-rescue.getBoundingClientRect().width;
  rescue.style.transform='translateX('+run*fraction+'px)';
 });
}
for(const type of ['scroll','resize','pageshow','pacific-lost'])window.addEventListener(type,backup,{passive:true});
motion.addEventListener('change',backup);
new ResizeObserver(backup).observe(document.body);
backup();

// Direct links can finish loading before the interactive scene is attached.
if(location.hash==='#idee'&&location.search.includes('step=')){
 const n=Number(new URLSearchParams(location.search).get('step'));
 const restore=()=>requestAnimationFrame(()=>{
  if(location.hash==='#idee'&&Number.isInteger(n)&&n>=1&&n<=5)
    document.querySelectorAll<HTMLButtonElement>('.controls button')[n-1]?.click();
 });
 if(document.readyState==='complete')restore();
 else addEventListener('pageshow',restore,{once:true});
}
