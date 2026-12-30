import {ramp,clip} from './direction';
import type {Vector3} from 'three';

const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
// Below the type and above the crossfading stills. Only this small layered
// cutout travels in CSS. The shared camera supplies the 3D attachment points.
export function followMaterial(){
 const carrier=document.createElement('div');
 carrier.setAttribute('aria-hidden','true');
 carrier.id='materialFlight';
 carrier.hidden=true;
 carrier.innerHTML=`<svg viewBox="-50 -50 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M-46 -17 -19 -35 10 -30 34 -17 29 -2 46 17 6 31 -7 20 -35 24Z" fill="#9d4713" transform="translate(0 5)" stroke="#652f12" stroke-width="2"/>
  <path d="M-46 -17 -19 -35 10 -30 34 -17 29 -2 46 17 6 31 -7 20 -35 24Z" fill="#ffb628" stroke="#ffe391" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M-46 -17 -19 -35 10 -30 29 -2 -5 -8Z" fill="#ffda67"/>
  <path d="M-35 24 -5 -8 29 -2 46 17 6 31 -7 20Z" fill="#ec8419"/>
  <path d="M-5 -8 29 -2 6 31Z" fill="#ffac27"/>
  <path d="M-43 -17 -19 -34 9 -29M-32 19 -5 -8 27 -2" stroke="#fff4b4" stroke-width="3" stroke-linecap="round"/>
 </svg>`;
 document.body.append(carrier);
 const chip=carrier.firstElementChild as SVGElement;
 const ring=document.createElement('i');carrier.prepend(ring);
 let shown=false,px=0,py=0,reach=0,fx=0,fy=0,push=0;
 // An optional nudge is local to the shoreline. The normal scroll path
 // always regains control before the screen-to-belt projection takes over.
 function react(e:PointerEvent,w:number,h:number){
  if(!shown||!reach)return false;
  const dx=e.clientX-px,dy=e.clientY-py,d=Math.hypot(dx,dy);
  const tap=e.type==='pointerdown';
  if(d>(tap?100:160)||(!tap&&e.pointerType!=='mouse'))return false;
  const gain=(1-d/(tap?100:160))*reach;
  fx=(tap?-1:1)*dx*gain;fy=tap?-42*gain:dy*gain;push=performance.now();
  return true;
 }
 function hide(){if(shown){carrier.hidden=true;shown=false}}
 return {hide,react,paint(w:number,h:number,story:number,relative:number,clock:number,
    coastPoint:Vector3|null,blend:number,belt:Vector3|null,progress:number,unit:number){
  const narrow=w<=900,short=Math.min(w,h);
  const leaving=ramp(1-relative,0,.62);
  // Keep moving around the outside of the heading on narrow screens.
  const approach=ramp(1-relative,.61,1.22);
  const fly=ramp(progress,.031,.17);
  const size=Math.min(56,Math.max(32,short*.066));
  const dissolve=belt?ramp(progress,.164,.174):ramp(1-relative,.36,.66);
  const alpha=ramp(story,-.075,.035)*(1-dissolve);
  if(alpha<.001){hide();return}
  if(!shown){carrier.hidden=false;shown=true}
  const bay=ramp(story,.39,.87);
  const drift=ramp(story,.01,.405);
  const sail=ramp(story,.84,1);
  const midX=.78-.48*drift+.45*bay;
  const midY=.83+.045*Math.sin(drift*Math.PI)+.035*bay;
  let x=midX*w,y=midY*h;
  if(coastPoint){
   x=mix(x,(1+coastPoint.x)*w*.5,blend);
   y=mix(y,(1-coastPoint.y)*h*.5,blend);
  }
  const exitX=narrow?w-mix(size*.68,16,leaving):w*(.72-.11*approach);
  x=mix(x,exitX,sail);
  y=mix(y,h*(narrow?.48-.09*approach:.39-.12*approach),leaving);
  const bob=Math.sin(clock*1.72+story*5);
  y+=bob*2.7*(1-leaving);
  let diameter=mix(size*.79,size*1.14,bay);
  diameter=mix(diameter,narrow?Math.min(22,w*.055):size*.86,leaving);
  if(belt){
   // Track a projected, moving target, not a hard-coded screen coordinate.
   x=mix(x,(1+belt.x)*w*.5,fly);
   y=mix(y,(1-belt.y)*h*.5,fly)-Math.sin(fly*Math.PI)*h*(narrow?.036:.09);
   diameter=mix(diameter,.158*unit,fly*fly);
  }
  px=x;py=y;reach=1-leaving;
  const age=Math.max(0,(performance.now()-push)*.001);
  const impulse=reach*age*15*Math.exp(-age*5.7);
  x+=fx*impulse;y+=fy*impulse;
  const turn=fx*.015*impulse+drift*1.05+bay*1.44+leaving*1.22+approach*.55+fly*2.09;
  const pitch=mix(.76+.08*bob,.99,leaving)-.18*fly;
  carrier.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+(diameter/100)+')';
  carrier.style.opacity=String(alpha);
  chip.style.transform='scaleY('+pitch+') rotate('+turn+'rad)';
  ring.style.opacity=String(ramp(story,.37,.53)*(1-ramp(story,.80,.935)));
  ring.style.transform='scale('+(1+.1*bob)+',.23)';
 }};
}
