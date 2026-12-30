
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 gsap.registerPlugin(ScrollTrigger);
 const atlas=document.querySelector<HTMLElement>('.atlas')!;
 const map=atlas.querySelector('svg')!;
 const marker=map.querySelector('#pin')!;
 const water=map.querySelector<SVGPathElement>('#water')!;
 const buttons=atlas.querySelectorAll('button');
 const notes=atlas.querySelectorAll('p');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const places=[[77.27,5.71],[-8.4,49.01],[77.36,3.93]];
 let index=0, selected=false;

 let spin:((t:number)=>void)|undefined;
 let previous=-1;
 const loadWorld=new IntersectionObserver(async ([e])=>{
   if(!e.isIntersecting)return;
   loadWorld.disconnect();
   if(document.documentElement.dataset.arrival==='first')
    await new Promise(resolve=>window.addEventListener('basola-arrived',resolve,{once:true}));
   if(reduced.matches)return;
   try{
    spin=(await import('./globe')).globe(map);
    draw();
   }catch{spin=undefined;map.style.opacity='1'}
 },{rootMargin:'500px'});
 loadWorld.observe(map);
 window.addEventListener('pacific-lost',()=>{spin=undefined;map.style.opacity='1'});
 const opening=document.querySelector<HTMLElement>(".openingSequence")!;
 function draw(){
   const r=map.getBoundingClientRect();
   // Keep the globe in view until the circular video mask has dissolved.
   const travel=(innerHeight-r.top)/Math.min(innerHeight*.91,r.height*1.34);
   const flight=opening.classList.contains('iris')
     ?Math.min(travel,(-opening.getBoundingClientRect().top/innerHeight-.46)/.51)
     :travel;
   const t=selected||reduced.matches?1:Math.max(0,Math.min(1,flight));
   // Slow the descent as the chart arrives at the selected port.
   let k=t*t*(3-2*t);
   if(spin){
     const mix=Math.max(0,Math.min(1,(t-.68)/.05));

     map.style.opacity=String(mix);
     if(previous!==t)spin(t);
     previous=t;
     const land=Math.max(0,(t-.73)/.27);
     k=.69+.31*land*land*(3-2*land);
   }
   const z=1.28*Math.pow((index===1?10:31)/1.28,k);
   const cx=(index===1?-12:75)*k, cy=(index===1?49:index===0?5.71:3.93)*k;
   map.querySelector('#camera')!.setAttribute('transform','translate(240 240) scale('+z+') translate('+cx+' '+cy+')');
   const [x,y]=places[index], px=240+z*(cx-x), py=240+z*(cy-y);
   marker.setAttribute('transform','translate('+px+' '+py+')');
   marker.setAttribute('opacity',String(Math.max(0,k*5-4)));
   map.querySelector('#passage')!.setAttribute('opacity',index===1?'0':String(Math.max(0,k*18-17)));
   if(index!==1){
    water.setAttribute('d','M-5 360 Q65 360 93 286T'+px+' '+py);
    const pt=water.getPointAtLength(water.getTotalLength()*(reduced.matches ? .55 : Math.min(.83,Math.max(.15,(innerHeight*.63-r.top)/r.height))));
    map.querySelector('#vessel')!.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
   }
 }
 buttons.forEach((b,i)=>b.onclick=()=>{
   index=i; selected=true;
   buttons.forEach((el,j)=>{el.setAttribute('aria-pressed',String(i===j));notes[j].hidden=i!==j});
   marker.querySelector('text')!.textContent=b.textContent;
   map.setAttribute('aria-label',b.textContent+' · '+notes[i].textContent);
   draw();
 });
 ScrollTrigger.create({id:'pacific-flight',trigger:map,start:'top bottom',end:'bottom top',onUpdate:draw,onRefresh:draw});
 window.addEventListener('resize',draw);
 reduced.addEventListener('change',draw);
 draw();
