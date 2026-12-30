import {hull} from './pour20';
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
 let current=0;
 function select(i:number){
  offers.forEach((a,j)=>a.classList.toggle('chosen14',i===j));
  if(current===i)return;
  previews[current].removeAttribute('data-active');
  previews[i].setAttribute('data-active','yes');current=i;
 }
 offers.forEach((link,i)=>{
  link.addEventListener('focus',()=>select(i));
  link.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')select(i)});
 });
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
  const growth=Math.max(0,Math.min(1,(fraction-.883)/.092));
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

// The portrait is also visible without a pinned scroll scene (landscape phones).
const portraitButton=document.querySelector<HTMLButtonElement>('.olberPortrait')!;
const portrait=portraitButton.querySelector('video')!;
const dataSaver=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
let onScreen=false, userPaused=false, requested=false;
portrait.muted=true;
function portraitState(){
 const playing=!portrait.paused;
 portraitButton.toggleAttribute('data-active',playing);
 portraitButton.setAttribute('aria-label',(playing?portraitButton.dataset.pause:portraitButton.dataset.play)+' · Olber Grueso');
}
function syncPortrait(){
 if(document.hidden||!onScreen||userPaused||(!requested&&(motion.matches||dataSaver))){
  portrait.pause();
 }else portrait.play().catch(portraitState);
}
portrait.addEventListener('playing',()=>{portrait.classList.add('playing');portraitState()});
portrait.addEventListener('pause',portraitState);
portraitButton.onclick=()=>{
 requested=true;
 onScreen=true;
 userPaused=!portrait.paused;
 syncPortrait();
};
new IntersectionObserver(([entry])=>{
 onScreen=entry.isIntersecting&&entry.intersectionRatio>=.4;
 syncPortrait();
},{threshold:[0,.4]}).observe(portraitButton);
document.addEventListener('visibilitychange',syncPortrait);
motion.addEventListener('change',()=>{requested=false;syncPortrait()});
