import {hull,boarding} from './pour20';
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
// Decode while the intro still covers the hero. Keep the poster until a frame is ready.
let inView=!!document.documentElement.dataset.arrival;
video.muted=true;
if(inView&&wantsVideo&&!document.hidden)play();

function syncVideo(){
 if(wantsVideo && inView && !document.hidden){if(video.paused)play()}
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
const topic202 = new URLSearchParams(location.search).get("topic");
if (topic202 === "lab" || topic202 === "funding") {
  const category = form.querySelector("select")!;
  category.value = topic202 === "funding" ? "funding" : "testing";
}
const submit = form.querySelector<HTMLButtonElement>("[data-send]")!;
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
const topics=form.querySelector<HTMLFieldSetElement>('.topics22')!;
const buttons=Array.from(topics.querySelectorAll('button'));
const previews=Array.from(document.querySelectorAll<HTMLElement>('.opportunity > *'));
function showPrompt(){
 const selected=buttons.find(b=>b.dataset.key===category.value) || buttons[0];
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===selected)));
 const guide=form.querySelector<HTMLElement>('.guide')!;
 const mail=document.querySelector<HTMLAnchorElement>('.direct202')!;
 const subject=['BASOLA',selected.textContent?.trim()].filter(Boolean).join(' – ');
 mail.href='mailto:basola@karlsruhe.enactus.team?subject='+encodeURIComponent(subject);
 form.querySelector<HTMLAnchorElement>('.mailAlternative')!.href=mail.href;
 form.querySelector<HTMLInputElement>('[name=_subject]')!.value=subject;
 guide.hidden=category.value==='question';
 guide.querySelector<HTMLElement>('.donate22')!.hidden=category.value!=='funding';
 guide.querySelector<HTMLElement>('.lab22')!.hidden=category.value!=='testing';
 guide.querySelector('#helpText')!.textContent=selected.dataset.info||'';
 previews.forEach((p,i)=>{
  if(i===Number(selected.dataset.preview??1))p.dataset.active='yes';
  else delete p.dataset.active;
 });
}
function setTopic(value:string){
 category.value=value;

 showPrompt();
}
buttons.forEach(b=>b.onclick=()=>setTopic(b.dataset.key!));
document.querySelector('[data-funding]')?.addEventListener('click',()=>{
 setTopic('funding');
});
category.addEventListener('change',()=>setTopic(category.value));
window.addEventListener('pageshow',showPrompt);
showPrompt();
form.querySelector<HTMLElement>('.native22')!.hidden=true;
topics.hidden=false;
document.body.classList.add('previewReady');

// Keep deliberate jumps short, without changing ordinary scrolling.
let jump=0;
function cancelJump(){cancelAnimationFrame(jump)}
for(const name of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(name,cancelJump,{passive:true});
window.addEventListener('popstate',cancelJump);
document.addEventListener('click',e=>{
 const a=(e.target as Element).closest('a');
 if(!a || e.defaultPrevented || e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0 ||
    a.origin!==location.origin || a.pathname!==location.pathname || a.hash!=='#contact')return;
 e.preventDefault();
 cancelJump();
 const target=document.getElementById('contact')!;
 if(location.hash!=='#contact')history.pushState(null,'','#contact');
 target.focus({preventScroll:true});
 const start=scrollY, time=performance.now();
 const duration=motion.matches?0:Math.min(620,Math.abs(target.getBoundingClientRect().top)*.5);
 function tick(now:number){
  const progress=duration?Math.min(1,Math.max(0,(now-time)/duration)):1;
  const top=target.getBoundingClientRect().top+scrollY;
  window.scrollTo({top:start+(top-start)*(1-(1-progress)**3),behavior:'instant'});
  if(progress<1)jump=requestAnimationFrame(tick);
 }
 tick(time);
});
import './cinema';

// Let the video start before the shared renderer. Wait for
// the first unobstructed paint and is shared with the map.
import { afterOpening } from './afterOpening';
afterOpening.then(()=>{if(!motion.matches) import('./world').then(m=>m.world()).catch(()=>{})});

// Retain the progress boat when WebGL2 is unavailable or the context is lost.
const rescue=document.querySelector<SVGSVGElement>('.seaFallback svg')!;
let boatFrame=0;
function backup(){
 if(boatFrame||motion.matches||document.getElementById('pacific'))return;
 boatFrame=requestAnimationFrame(()=>{
  boatFrame=0;
  const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  const fraction=Math.min(1,Math.max(0,scrollY/max));
  const growth=.68*boarding()+.32*Math.max(0,Math.min(1,(fraction-.91)/.072));
  const size=Math.max(34,Math.min(62,innerWidth*.047));
  rescue.style.width=(size+growth*(Math.max(96,Math.min(122,innerWidth*.249))-size))+'px';
  const run=document.documentElement.clientWidth-rescue.getBoundingClientRect().width;
  rescue.style.transform='translateX('+run*fraction+'px)';
  hull(0,0);
 });
}
for(const type of ['scroll','resize','pageshow','pacific-lost'])window.addEventListener(type,backup,{passive:true});
motion.addEventListener('change',backup);
new ResizeObserver(backup).observe(document.body);
backup();

// Preserve bookmarks to the former home-page questions.
if(location.hash==='#fragen')location.replace(location.pathname+'news/#fragen');
// Direct links can finish loading before the interactive scene is attached.
if(location.hash==='#idee'&&location.search.includes('step=')){
 const n=Number(new URLSearchParams(location.search).get('step'));
 const restore=()=>requestAnimationFrame(()=>{
  if(location.hash==='#idee'&&Number.isInteger(n)&&n>=1&&n<=5){
    const url=new URL(location.href);
    url.searchParams.delete('step');
    url.hash='';
    history.replaceState(history.state,'',url);
    document.querySelectorAll<HTMLButtonElement>('.controls button')[n-1]?.click();
  }
 });
 if(document.readyState==='complete')restore();
 else addEventListener('pageshow',restore,{once:true});
}


import './support21';
