import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

// Projected nozzle in CSS pixels, with an SVG reference for the flat drawing.
// Scroll position is the only clock, including on the way back.
export function transfer(){
 const find=(s:string)=>document.querySelector<HTMLElement>(s)!;
 const model=find('.model'), spatial=find('.spatial'), flat=find('#tap20');
 const bead=find('#bead20'), surface=find('.dropArt'), echo=find('.echo20');
 const journey=find('.journey'),lastStep=find('.chapter:last-child');
 const clamp=gsap.utils.clamp(0,1);
 let phase=0;
 function paint(){
  if(phase<=0||phase>=1){bead.style.opacity=echo.style.opacity='0';return}
  if(!lastStep.classList.contains("active") && journey.classList.contains('short')){bead.style.opacity=echo.style.opacity="0";return}
  const view=spatial.getBoundingClientRect(), point=flat.getBoundingClientRect();
  const three=model.dataset.view==='3' && view.width && spatial.dataset.tapX!==undefined;
  const x=three?view.left+Number(spatial.dataset.tapX):point.left+point.width/2;
  const y=three?view.top+Number(spatial.dataset.tapY):point.top+point.height/2;
  const target=surface.getBoundingClientRect();
  const tx=target.left+target.width/2,ty=target.top+target.height*217/410;
  const t=clamp((phase-.14)/.64),hit=clamp((phase-.78)/.22);
  const size=clamp(phase/.14);
  // Move the apparent camera sideways early to keep the stream clear of copy.
  const lane=innerWidth>900?Math.max(x,tx+35):innerWidth*.956;
  const approach=clamp(t/.46),land=clamp((t-.67)/.22);
  const cx=x+(lane-x)*approach*approach*(3-2*approach)+(tx-lane)*land*land*(3-2*land);
  const bottom=y+(ty-y)*t*t+21.25*size*(1-t*t);
  bead.style.transform='translate3d('+(cx-8)+'px,'+(bottom-25)+'px,0) scale('+(size*(1+hit))+','+((.85+.22*t)*(1-hit))+')';
  bead.style.opacity=String(1-clamp(hit*3));
  echo.setAttribute('transform','translate(240 217) scale('+(.03+hit*.96)+')');
  echo.style.opacity=String(hit===0?0:1-hit);
 }
 const trigger=ScrollTrigger.create({trigger:'.journey',start:'bottom 102%',invalidateOnRefresh:true,end:()=>{
    const r=surface.getBoundingClientRect();
    const length=r.top+r.height*217/410-journey.getBoundingClientRect().bottom+innerHeight*.27;
    return '+='+Math.max(1,length/.78);
  },
  onUpdate:self=>{phase=self.progress;paint()},onRefresh:self=>{phase=self.progress;paint()}});
 // Only follow the live camera while the outlet is in view.
 const sync=()=>{if(phase>0&&phase<.78)paint()};
 spatial.addEventListener('tapframe',sync);
 return ()=>{spatial.removeEventListener('tapframe',sync);trigger.kill();bead.style.opacity=echo.style.opacity='0'};
}
