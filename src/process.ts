import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
// One scroll range, no intercepted touch, wheel or keyboard events.
const journey = document.querySelector<HTMLElement>(".journey")!;
const stage = journey.querySelector<HTMLElement>(".stage")!;
const buttons = [
  ...stage.querySelectorAll<HTMLButtonElement>(".controls button"),
];
const chapters = stage.querySelectorAll(".chapter");
const parts = stage.querySelectorAll<SVGElement>("[data-part]");
const media = matchMedia(
  "(prefers-reduced-motion:no-preference) and (min-height:630px) and (min-width:345px)",
);
const model = stage.querySelector<HTMLElement>('.model')!;
const choice = stage.querySelector<HTMLButtonElement>('[data-mode="1"]')!;
const spatialOption=stage.querySelector<HTMLButtonElement>('[data-mode="3"]')!;
const points = stage.querySelectorAll<HTMLButtonElement>('.points button');
let current = -1;
function activate(i: number) {
  if (i === current) return;
  stage.dataset.direction=i<current?'back':'forward';
  current = i;
  points.forEach((point,j)=>point.setAttribute('aria-pressed',String(i===j)));
  stage.querySelector("output")!.textContent =
    "0" + (i + 1) + " / 0" + buttons.length;
  stage.style.setProperty("--done", ((i + 1) / buttons.length) * 100 + "%");
  buttons.forEach((b, j) => {
    b.setAttribute("aria-pressed", String(j === i));
    b.classList.toggle("past", j < i);
    chapters[j].classList.toggle("active", i === j);
  });
  parts.forEach((p) =>
    p.classList.toggle("active", Number(p.dataset.part) === i),
  );
}
function distance() {
  return media.matches && !journey.classList.contains("short")
    ? Math.max(0, journey.offsetHeight - stage.offsetHeight)
    : 0;
}
const stationView=(i:number)=>i === 0 ? .17 : (i + .5) / 5;
function sync(progress?:number) {
 const d=distance();
 if(!d){updateFilm(stationView(current));return}
 const p=progress??gsap.utils.clamp(0,1,-journey.getBoundingClientRect().top/d);
 activate(Math.min(4,Math.floor(p*5)));
 updateFilm(p);
}
buttons.forEach(
  (b, i) =>
    (b.onclick = () => {
      const d = distance();
      if (d)
        window.scrollTo({
          top:
            window.scrollY +
            journey.getBoundingClientRect().top +
            d * stationView(i),
          behavior: "instant",
        });
      activate(i);
      updateFilm(stationView(i));
    }),
);
activate(0);
journey.classList.add("ready");
let pending = false;
function requestSync() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    sync();
  });
}
function measure() {
  journey.classList.remove("short");
  if (stage.offsetHeight > window.innerHeight + 2)
    journey.classList.add("short");
  requestSync();
}

window.addEventListener("resize", measure);
window.addEventListener("pageshow", measure);
media.addEventListener("change", measure);
document.fonts.ready.then(measure);
measure();
if ("IntersectionObserver" in window) {
  const watch = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        journey.classList.add("reveal");
        watch.disconnect();
      }
    },
    { threshold: 0.28 },
  );
  watch.observe(stage.querySelector("figure")!);
  buttons.forEach((b) =>
    b.addEventListener("click", () => journey.classList.remove("reveal")),
  );
}

function switchView(i:number){
  model.dataset.view=String(i);
  engine?.refresh();
  requestSync();
  choice.setAttribute('aria-pressed',String(i===1));
  spatialOption.setAttribute('aria-pressed',String(i===3));
  model.querySelector('.plant')!.setAttribute('aria-hidden',String(i===3));
  journey.classList.remove('reveal');
}
let manual = false;
for(const b of [choice,spatialOption]) b.onclick=()=>{manual=true;switchView(Number(b.dataset.mode))};
points.forEach((point,i)=>point.onclick=()=>buttons[i].click());

stage.querySelector('figure')!.addEventListener('keydown',e=>{
 if(e.key==='Escape'){manual=true;switchView(1);choice.focus()}
});
const canvas=model.querySelector<HTMLElement>('.spatial')!;
const dial=model.querySelector<HTMLInputElement>('.turntable input')!;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let engine:ReturnType<typeof import('./machine').machine>|undefined;
let visible=false, target=0, position=0, last=0, angle=0, elapsed=0;
function start(){
 if(visible && model.dataset.view==='3')engine?.refresh();
}
function render(now:number){
 if(!engine||model.dataset.view!=='3'||document.hidden)return;
 const dt=Math.min(.066,(now-last)/1000);last=now;
 const k=reduced.matches?1:1-Math.exp(-dt*12);
 // Lenis already interpolates wheel motion. Follow it without a second delay.
 position=distance()>0 ? target : position+(target-position)*k;
 angle+=(Number(dial.value)*Math.PI/180-angle)*k;
 if(!reduced.matches)elapsed+=dt;
 engine.draw(position,current,angle,elapsed);
} 
function updateFilm(value:number){
 target=value; start();
}
function fallback(){
 engine=undefined;spatialOption.disabled=true;
 const reason=({de:'Für die 3D-Ansicht wird WebGL 2 benötigt.',fr:'La vue 3D nécessite WebGL 2.',es:'La vista 3D requiere WebGL 2.',en:'The 3D view requires WebGL 2.'} as Record<string,string>)[document.documentElement.lang];
 spatialOption.title=reason;
 spatialOption.setAttribute('aria-label',reason);
 if(model.dataset.view==='3')switchView(1);
}
window.addEventListener('pacific-lost',fallback);
dial.oninput=()=>{manual=true;start()};
let touch:number|undefined,origin=0;
canvas.onpointerdown=e=>{
 if(!e.isPrimary)return;
 canvas.setPointerCapture(e.pointerId);touch=e.clientX;origin=Number(dial.value);
};
canvas.onpointermove=e=>{
 if(touch===undefined||!e.isPrimary)return;
 dial.value=String(origin+(touch-e.clientX)*120/canvas.clientWidth);start();
};
canvas.onlostpointercapture=()=>touch=undefined;
new ResizeObserver(()=>{engine?.resize();start()}).observe(canvas);
document.addEventListener('visibilitychange',start);
reduced.addEventListener('change',()=>{if(reduced.matches)switchView(1);else if(engine&&!manual)switchView(3)});
const proximity=new IntersectionObserver(async ([entry])=>{
 if(!entry.isIntersecting)return;
 proximity.disconnect();
 try{
  const loadCAD=(url:string)=>fetch(url).then(r=>{
   if(!r.ok)throw Error('CAD data missing');return r.arrayBuffer();
  });
  const [{machine},parts,solid]=await Promise.all([import('./machine'),loadCAD('/models/parts.bin'),loadCAD('/models/solid.bin')]);
  engine=machine(canvas,parts,solid);
  engine.onFrame(render);
  spatialOption.disabled=false;
  position=target;
  if(!manual&&!reduced.matches)switchView(3);
  measure();start();
 }catch{fallback()}
},{rootMargin:'700px'});
proximity.observe(stage);
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting;
 if(visible)start();
}).observe(model);

// Text, progress, exploded roof and camera use the same normalized chapter time.
ScrollTrigger.create({
 id:'plant-travel',trigger:journey,start:'top top',end:()=>'+='+Math.max(1,distance()),
 onUpdate:story=>sync(story.progress),onRefresh:()=>requestSync()
});

// Native dialogs preserve the current station and restore focus on close.
stage.querySelectorAll<HTMLButtonElement>('.inspect').forEach(button=>{
 const panel=document.getElementById(button.getAttribute('aria-controls')!) as HTMLDialogElement;
 button.onclick=()=>panel.showModal();
 panel.querySelector<HTMLButtonElement>(".dismiss")!.onclick=()=>panel.close();
 panel.addEventListener('click',event=>{
  if(event.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)panel.close();
 });
});
