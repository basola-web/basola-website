import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ramp,clip} from './direction';

// Shared by the two renderers. The skiff origin is its moving waterline.
export const samplePose={angle:0,level:5};
// Begin the hand-off by the team, independent of how many portraits are expanded.
const team=document.getElementById('team');
export function boarding(){
 return team?ramp(1-team.getBoundingClientRect().top/innerHeight,.48,1.02):0;
}
const boat={x:0,y:0,beam:0,roll:0};
let follow:(()=>void)|undefined;
export function hull(x:number,y:number,beam=0,roll=0){Object.assign(boat,{x,y,beam,roll});follow?.()}

export function pour(){
 const get=(s:string)=>document.querySelector<SVGElement>(s)!;
 const art=get('.dropArt'),vial=get('.vial'),liquid=get('#oilPlane20'),top=get('#oilTop20');
 const stream=get('#stream20'),trace=get('#trace20'),glint=get('#glint20');
 const fallback=get('.seaFallback svg');
 const goal=document.querySelector<HTMLElement>(".goal21")!;
 const crew=get('#crew201'),nozzle=get('#nozzle202'),arm=get('#arm201'),hose=get('#hose202');
 const operator=get('#operator213'),legs=get('#legs213');
 const rim=get('#hoseLight202'),signal=get('#tankSignal202');
 const join=document.getElementById('mitmachen')!;
 let progress=0,finish=0,started=-1,frame=0;
 function animate(time:number){
  frame=0;if(started<0)return;
  finish=clip((time-started)/2050);paint();
  if(finish<1)frame=requestAnimationFrame(animate);
 }
 function onScroll(){
  if(progress<.35){started=-1;finish=0;cancelAnimationFrame(frame);return}
  const arrived=document.documentElement.scrollHeight-innerHeight-scrollY<=(started<0?2:24);
  if(arrived&&started<0){started=performance.now();frame=requestAnimationFrame(animate)}
  if(!arrived&&started>=0){started=-1;finish=0;cancelAnimationFrame(frame)}
  paint();
 }
 function paint(){
  const p=progress;
  // A free surface stays horizontal as the measuring glass rotates.
  const degrees=98*ramp(p,0,.65);
  const a=degrees*Math.PI/180,s=Math.sin(a),c=Math.cos(a);
  const level=Math.max(5,89*s-135*c);
  samplePose.angle=a;samplePose.level=level;
  vial.setAttribute('transform','rotate('+degrees+' 240 212)');
  const plane='rotate('+(-degrees)+' 240 212) translate(0 '+(level-5)+')';
  liquid.setAttribute('transform',plane);top.setAttribute('transform',plane);
  if(p<=.35){stream.style.opacity='0';return}
  const r=art.getBoundingClientRect(),k=r.width/480;
  const x=r.left+k*(240+90*c+136*s),y=r.top+k*(212+90*s-136*c);
  const gpu=boat.x>0&&document.querySelector('#pacific[data-view]');
  const f=fallback.getBoundingClientRect();
  const w=document.documentElement.clientWidth,h=innerHeight;
  const total=Math.max(1,document.documentElement.scrollHeight-h);
  goal.style.opacity=String(1-ramp(total-scrollY,4,Math.min(96,h*.14)));
  const arrival=boarding();
  const bx=gpu?boat.x:f.left+f.width*.5,by=gpu?boat.y:f.top+f.height*.83;
  const scale=(gpu?boat.beam:f.width*.44)/43,roll=gpu?boat.roll:0;
  crew.setAttribute('transform',`translate(${bx} ${by}) rotate(${roll*180/Math.PI}) scale(${scale})`);
  crew.style.opacity=String(arrival);
  // The operator lifts the nozzle at the invitation, then seats its tip
  // in the filler neck before the fuel pulse can arrive.
  const raise=ramp(1-join.getBoundingClientRect().top/h,.15,.93);
  // Turn at the contact section and walk aft before the refuelling starts.
  // Distance from the footer also works when arriving from an anchor link.
  const remaining=Math.max(0,total-scrollY);
  const walk=1-ramp(remaining,h*.20,h*.93);
  const face=walk<.04?1:-1;
  const foot=21-42*walk;
  const stride=Math.sin(walk*8*Math.PI);
  const bob=-1.05*Math.abs(stride);
  operator.setAttribute('transform',`translate(${foot} ${bob}) scale(${face} 1) translate(-21 0)`);
  legs.setAttribute('d',`M${18+stride*2.7} ${-8-bob-Math.max(0,stride)*2} L21 -16 L${25-stride*2.7} ${-8-bob+Math.min(0,stride)*2}`);
  const dock=ramp(finish,0,.32)-ramp(finish,.81,1);
  const lift=5*raise*(1-ramp(finish,.8,1));
  const cx=27+dock,cy=(-21-lift)*(1-dock)-23*dock;
  const angle=-28*raise*(1-dock)*(1-ramp(finish,.8,1));
  const a2=angle*Math.PI/180;
  const hx=cx-4*Math.cos(a2)-4*Math.sin(a2),hy=cy-4*Math.sin(a2)+4*Math.cos(a2);
  nozzle.setAttribute('transform',`translate(${cx} ${cy}) rotate(${angle})`);
  arm.setAttribute('d',`M22 -20 L23 ${cy+5} L${cx-2} ${cy}`);
  const grip=foot+face*(hx-21);
  // Move the intake under the falling oil before contact. Invert the boat's
  // pitch so its motion never pulls the oil sideways in screen coordinates.
  const edge=w-Math.min(22,w*.03);
  const cos=Math.cos(roll),sin=Math.sin(roll);
  const target=((edge-bx)/Math.max(.001,scale)-26*sin)/cos;
  const align=1-ramp(remaining,24,Math.max(80,h*.18));
  const inlet=43+(target-43)*align;
  const ty=by+scale*(inlet*sin-26*cos);
  const hosePath=`M${inlet} -26 C${inlet+15*sin/cos} -11 ${inlet-4} -10 ${inlet-10} -10 S${grip-face*4} ${hy+bob+10} ${grip} ${hy+bob}`;
  hose.setAttribute('d',hosePath);rim.setAttribute('d',hosePath);
  const flow=ramp(finish,.46,.74);
  signal.style.opacity=String(ramp(finish,.66,.72)*(1-ramp(finish,.74,.83)));
  rim.style.strokeDasharray=finish>0&&finish<.8?'6 80':'none';
  rim.setAttribute('pathLength','60');
  rim.style.strokeDashoffset=String(-54*flow);
  rim.style.stroke=finish>.45&&finish<.8?'#fff09e':'#d99d57';
  // Once the glass leaves the viewport, a short travelling bead stays in the margin.
  const exit=total-scrollY;
  const distance=clip(1-exit/Math.max(1,total-scrollY-r.top+.1*h));
  const lead=ramp(p,.35,.76);
  const dropY=h*(.51+.32*distance);
  const catchUp=ramp(finish,.04,.47);
  const headY=p<1?y+(Math.max(y+4,h*.51)-y)*lead:dropY+(ty-dropY)*catchUp;
  const detach=ramp(p,.58,.94);
  const tailY=y+(headY-h*.115*(1-ramp(finish,.35,.48))-y)*detach;
  const startX=x+(edge-x)*detach;
  const endX=p>=.51?edge:x+(edge-x)*ramp(p,.35,.51);
  trace.setAttribute('d',p>=.94?`M${edge} ${tailY} V${headY}`:`M${startX} ${tailY} Q${endX} ${tailY+3} ${endX} ${tailY+Math.max(0,(headY-tailY)*.63)} Q${endX} ${headY-4} ${endX} ${headY}`);
  trace.setAttribute('stroke-width',String(2.4-1.1*detach));
  trace.style.opacity=String(1-ramp(finish,.45,.5));
  glint.setAttribute('transform',`translate(${endX} ${headY}) scale(${.29+.22*ramp(finish,.38,.48)})`);
  glint.style.opacity=String(1-ramp(finish,.46,.53));
  stream.style.opacity=String(clip((p-.35)*30));
 }
 follow=()=>{if(progress>.35)paint()};
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('resize',onScroll);
 const trigger=ScrollTrigger.create({trigger:art,start:'center 62%',end:'center 10%',
  onUpdate:self=>{progress=self.progress;onScroll();if(progress<=.35)paint()},onRefresh:self=>{progress=self.progress;onScroll();if(progress<=.35)paint()}});
 paint();
 return ()=>{trigger.kill();follow=undefined;cancelAnimationFrame(frame);started=-1;
 window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);progress=0;paint()};
}
