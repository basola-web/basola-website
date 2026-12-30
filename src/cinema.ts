import {cuts,travelOf} from './direction';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
gsap.registerPlugin(ScrollTrigger,SplitText);

const el=(s:string)=>document.querySelector<HTMLElement>(s)!;
const all=(s:string)=>Array.from(document.querySelectorAll<HTMLElement>(s));
const hero=el('.hero'), coast=el('.coastScene'), landscape=el('.voice');
const frames=all('.coastFrames .frame');
const planet=el('.planet');
const clip=gsap.utils.clamp(0,1);
const blend=gsap.parseEase('power2.inOut');
const motion=gsap.matchMedia();

// Each scene is a reversible part of the same scroll axis. Durations within
// a timeline are proportions, not wall-clock seconds.
function sequence(id:string,trigger:string,start:string,end:string|(()=>string)){
 return gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
  id,trigger,start,end,scrub:true,invalidateOnRefresh:true
 }});
}

function opening(){
 const holder=el('.openingSequence');
 const clock={p:0};
 const circle=()=>{
  const t=clock.p;
  const r=planet.getBoundingClientRect();
  const a=blend(clip((t-.05)/.64));
  const w=hero.offsetWidth,h=hero.offsetHeight;
  const cy=r.top+r.height/2-hero.getBoundingClientRect().top;
  const x=w*.5+(r.left+r.width*.5-w*.5)*a;
  const y=h*.5+(cy-h*.5)*a;
  const radius=gsap.utils.interpolate(Math.hypot(w,h)*.61,r.width*.41,a);
  hero.style.clipPath=t<.02?'none':`circle(${radius}px at ${x}px ${y}px)`;
  hero.style.pointerEvents=t>.185?'none':'';
  hero.inert=t>.185;
 };
 const tl=sequence('horizon', '.openingSequence','top top',()=>'+='+hero.offsetHeight);
 tl.to(clock,{p:1,duration:1,onUpdate:circle},0)
   .fromTo('.dive14 div',{yPercent:103,y:0},{yPercent:-6,duration:.32,ease:'sine.inOut'},.185)
   .to('.hero video',{scale:1.28,xPercent:-3,duration:.85},0)
   .to('.hero .footline,.hero .identity,.hero .actions,.hero .resultLink',{opacity:0,y:-16,duration:.17},.015)
   .to('.heroInner .label,.heroInner p',{opacity:0,y:-26,duration:.21},.04)
   .to('.hero h1 .lineA',{xPercent:innerWidth<=760?-3:-13,opacity:0,duration:.27},.05)
   .to('.hero h1 em',{xPercent:innerWidth<=760?3:12,opacity:0,duration:.27},.09)
   .to(hero,{opacity:0,duration:.21,ease:'sine.inOut'},.49)
   .fromTo('#warum > div:first-child',{opacity:.12,y:38},{opacity:1,y:0,duration:.36},.46);
 tl.scrollTrigger!.vars.onRefresh=()=>circle();
 circle();
 return ()=>{hero.inert=false;hero.style.clipPath='';hero.style.pointerEvents='';holder.classList.remove('iris')};
}

function coastalStory(){
 const marks=all('.sceneTicks i');

 const chapter=sequence('voices','.coastScene','top top',()=>'+='+travelOf(coast,landscape));
 // A short, silent portrait, played once and only during the quote.
 const portrait=document.querySelector<HTMLVideoElement>('.olberPortrait video')!;
 const canPlay=!(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
 if(canPlay){
  let visible=false;
  const show=()=>portrait.classList.add('playing');
  portrait.addEventListener('playing',show);
  const sync=()=>{
   const p=chapter.progress();
   const active=p>.215&&p<.534&&!document.hidden;
   if(active===visible)return;
   visible=active;
   if(!active){portrait.pause();return}
   if(!portrait.src)portrait.src=portrait.dataset.src!;
   if(!portrait.ended)portrait.play().catch(()=>{});
  };
  chapter.eventCallback('onUpdate',sync);
  document.addEventListener('visibilitychange',sync);
  gsap.context(()=>()=>{portrait.pause();portrait.removeEventListener('playing',show);document.removeEventListener('visibilitychange',sync)});
 }
 chapter.fromTo('.voice',{'--haze17':0},{'--haze17':.86,duration:.45},0)
  .to('.voice',{'--haze17':.08,duration:.12},.45)
  .to('.voice',{'--haze17':.85,duration:.29},.71);
 chapter.to(coast,{'--progress':1,duration:1},0);
 chapter.fromTo('.passage',{scale:1.12,xPercent:-1},{scale:1.16,xPercent:5,duration:.32},0)
  .fromTo('.foreshore',{scale:1.12,xPercent:-1},{scale:1.22,xPercent:6,duration:.31},0)
  .fromTo('.bank',{opacity:0,scale:1.16,xPercent:3},{opacity:1,scale:1.055,xPercent:0,duration:.15,ease:'sine.inOut'},.25)
  .to('.bank',{scale:1.12,xPercent:-3,duration:.46},.40)
  .fromTo('.wake',{opacity:0,scale:1.22,xPercent:-5},{opacity:1,scale:1.085,xPercent:0,duration:.26,ease:'sine.inOut'},.69);
 frames.forEach((frame,i)=>{
  const left=cuts[i],right=cuts[i+1];
  chapter.fromTo(marks[i],{'--fill':0},{'--fill':1,duration:right-left},left);
  // Short, complementary moves keep the two blocks separated and
  // their combined opacity constant, including while scrolling backwards.
  const gap=()=>Math.round(.54*(frame.offsetHeight+(frames[i-1]?.offsetHeight||0)));
  const next=()=>-Math.round(.54*(frame.offsetHeight+(frames[i+1]?.offsetHeight||0)));
  if(i)chapter.fromTo(frame,{autoAlpha:0,y:gap},{autoAlpha:1,y:0,ease:'sine.inOut',duration:.064,immediateRender:true},left-.032);
  if(i<3)chapter.to(frame,{autoAlpha:0,y:next,duration:.064,ease:'sine.inOut',immediateRender:false},right-.032);
 });
 const entry=sequence('landfall','.coastScene','top bottom','top top');
 entry.fromTo('.soundings',{opacity:0,attr:{transform:'scale(.16)'}},{opacity:.93,attr:{transform:'scale(.72)'},duration:.18,ease:'sine.out'},0)
   .to('.soundings',{opacity:0,attr:{transform:'scale(1.38)'},duration:.24,ease:'sine.in'},.18)
   .fromTo(coast,{'--lens14':'78%','--origin14':()=>innerWidth>760?'70%':'45%'},{'--lens14':'117%','--origin14':'50%',duration:.79,ease:'sine.inOut'},.06)
   .fromTo(coast,{'--land':0},{'--land':1,duration:1},0)
   .fromTo('.coastFrames',{yPercent:16,opacity:.08},{yPercent:0,opacity:1,duration:.65},.24)
   .to('.atlas',{scale:.96,opacity:.69,duration:.52,ease:'sine.inOut'},.31)
   .fromTo('.shore .passage',{yPercent:-5},{yPercent:0,duration:1,ease:'sine.out'},0);
 const exit=sequence('sunrise','#idee','top bottom','top top');
 exit.fromTo(coast,{'--sea':0},{'--sea':1,duration:1},0)
  .to('.coastFrames',{opacity:0,duration:.4,immediateRender:false},.04)
  .to('.sceneTicks',{opacity:0,duration:.16},0)
  .fromTo('.shore .wake',{yPercent:0,scale:1.085},{yPercent:4,scale:1.31,duration:.96},0)
  .fromTo('.showcase .model',{scale:.84,yPercent:9},
   {scale:1,yPercent:0,duration:.72,ease:'sine.inOut'},.23);
}

function currents(){
 const edge=sequence('surface','.dropScene','top bottom','top 12%');
 edge.fromTo('.meniscus',{scaleY:1,xPercent:0},{scaleY:.09,xPercent:-12,duration:1,ease:'sine.inOut'},0)
  .fromTo('.meniscus path:last-child',{strokeDashoffset:1},{strokeDashoffset:0,duration:.72},0);
 const hold=el('.dropGrid').offsetHeight<=innerHeight+1 && innerHeight>=620;
 const scene=el('.dropScene');
 scene.classList.toggle('held16',hold);
 // Finish the sample while its centre is still in the reading area.
 // On short screens the illustration, not the tall text column, is the anchor.
 const narrow=innerWidth<=760;
 const drop=hold?sequence('sample','.dropScene',narrow?'top 80%':'top 68%',narrow?'top 35%':'top 24%')
                :sequence('sample','.dropArt','center 109%',narrow?'center 71%':'center 81%');
 const glass=hold?sequence('pour','.dropScene',narrow?'top 39%':'top 28%',narrow?'top 7%':'top top')
                 :sequence('pour','.dropArt',narrow?'center 74%':'center 84%',narrow?'center 47%':'center 57%');
 glass.fromTo('.rim16',{attr:{transform:'translate(240 212) scale(1 1)'},opacity:1},
   {attr:{transform:'translate(240 76) scale(1 .19)'},opacity:0,duration:.56,ease:'sine.inOut'},.06)
  .fromTo('.vial',{opacity:0},{opacity:1,duration:.36,ease:'sine.out'},.23)
  .fromTo('.assay span',{opacity:.56,y:7},{opacity:1,y:0,duration:.27,stagger:.15},.12);
 gsap.context(()=>()=>scene.classList.remove('held16'));
 // The tip of the falling drop, the ripples and the mark share (240,212).
 // Scale about the impact point even while scrolling backwards.
 drop.fromTo('.dropArt .fall',{opacity:0,attr:{transform:'translate(0 -164) scale(.64 .64)'}},{opacity:1,attr:{transform:'translate(0 -123) scale(1 1)'},duration:.17},0)
  .to('.dropArt .fall',{attr:{transform:'translate(0 0) scale(.93 1.17)'},ease:'power2.in',duration:.28},.17)
  .to('.dropArt .fall',{attr:{transform:'translate(0 0) scale(1.48 .035)'},opacity:0,duration:.065},.45)
  .fromTo('.dropArt .echo',{attr:{transform:'scale(.01)'},opacity:0},{attr:{transform:'scale(.40)'},opacity:.94,duration:.12,stagger:.022},.45)
  .to('.dropArt .echo',{attr:{transform:'scale(1)'},opacity:0,duration:.30,stagger:.024,ease:'power1.out'},.64)
  .fromTo('.dropArt .crest',{opacity:0,attr:{transform:'scale(.025 .012)'}},{opacity:1,attr:{transform:'scale(.70 .19)'},duration:.145,ease:'power1.out'},.459)
  .to('.dropArt .crest',{attr:{transform:'scale(1 1)'},duration:.345,ease:'sine.inOut'},.604)
  .fromTo('.crest circle:nth-child(2)',{rotation:-50,svgOrigin:'240 212'},{rotation:-86,duration:.36},.59)
  .fromTo('.crest circle:last-child',{rotation:-180,svgOrigin:'240 212'},{rotation:-116,duration:.4},.6)
  .fromTo('.reflection',{opacity:.15},{opacity:.93,duration:.24},.29)
  .to('.reflection',{opacity:.12,duration:.32},.59)
  .fromTo('.dropCopy',{opacity:.38,y:24},{opacity:1,y:0,duration:.31},.16);
 if(coast.classList.contains('cinematic')){
  sequence('mist','.coastScene','top bottom','top top')
    .fromTo('.shore',{'--draft':'-18%','--mist':.08},{'--draft':'-4%','--mist':.85,duration:.44},0)
    .to('.shore',{'--draft':'19%','--mist':0,duration:.56},.44);
 }
 for(const item of all('#fortschritt ol li:not(:last-child)')){
  gsap.fromTo(item,{'--line-draw':0},{'--line-draw':1,ease:'none',scrollTrigger:{trigger:item,start:'top 78%',end:'bottom 58%',scrub:true}});
 }
 for(const item of all('.awardCopy,#partner,.fieldnote')){
  gsap.fromTo(item,{'--stroke':0},{'--stroke':1,ease:'sine.out',scrollTrigger:{trigger:item,start:'top 96%',end:'top 54%',scrub:true}});
 }
 sequence('drafting','.plan','top 92%','top 29%')
  .fromTo('.plan > div',{'--scan':'0%','--intensity':0},{'--scan':'24%','--intensity':.8,duration:.24},0)
  .to('.plan > div',{'--scan':'100%','--intensity':0,duration:.76},.24);
 const words=all('#warum em .motionWord,.dropCopy em,.processTitle em .motionWord,.awardCopy em .motionWord,#mitmachen em .motionWord,#contact em .motionWord');
 for(const word of words){
  word.classList.add('currentTitle');
  gsap.fromTo(word,{'--glint':'0%'},{'--glint':'62%',ease:'sine.inOut',yoyo:true,repeat:1,scrollTrigger:{trigger:word,start:'top 84%',end:'top 38%',scrub:true}});
 }
 return ()=>words.forEach(word=>word.classList.remove('currentTitle'));
}

function technology(){
 const end=sequence('handover','.plan','top bottom','top top');
 end.fromTo('.plan > div',{scale:.72,rotationY:-24,transformPerspective:1250,yPercent:14},
     {scale:1,rotationY:0,yPercent:0,ease:'power2.out',duration:.8},.2);
 const plan=sequence('blueprint',innerWidth>900?'#fortschritt .split':'.plan','top 82%','bottom 30%');
 plan.fromTo('.plan picture',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.38},.15)
   .fromTo('.draft16',{opacity:1,clipPath:'inset(0 0 0 0%)'},{opacity:.4,clipPath:'inset(0 0 0 100%)',duration:.38},.15)
   .fromTo('.planCoast',{opacity:0,scale:1.18},{opacity:.65,scale:1,duration:.4},.53);

}

// The three goals remain readable throughout one continuous pass.
function panorama(){
 const film=sequence('horizons','.horizons','top bottom','bottom top');
 film.fromTo('.reel',{scale:1.10,yPercent:-3},{scale:1.10,yPercent:3,duration:1},0)
  .fromTo('.reel img:nth-child(2)',{opacity:0},{opacity:1,duration:.32,ease:'sine.inOut'},.19)
  .fromTo('.reel img:last-child',{opacity:0},{opacity:1,duration:.32,ease:'sine.inOut'},.51)
  .fromTo('.exposure',{'--tide-x':'82%'},{'--tide-x':'25%',duration:1},0)
  .fromTo('.intentions',{y:15},{y:-8,duration:1},0);
}

function closing(){
 // Pair the outgoing image with the incoming text, without pinning either.
 sequence('sample-to-award','.award','top bottom','top top')
  .fromTo('.awardCopy',{yPercent:6,opacity:.48},{yPercent:0,opacity:1,duration:.64,ease:'sine.out'},.07);
 sequence('journal-tide','#news','top bottom','bottom 30%')
  .fromTo('#news',{'--tide-x':'16%'},{'--tide-x':'72%',duration:1,ease:'sine.inOut'},0);
 sequence('port-to-team','#team','top bottom','top 32%')
  .fromTo('#team',{'--shoreline':0},{'--shoreline':1,duration:.78,ease:'sine.inOut'},0)
  .fromTo('.teamPhoto',{y:26,opacity:.68},{y:0,opacity:1,duration:.72,ease:'sine.out'},.04)
  .fromTo('.teamLead>div:first-child',{y:12},{y:0,duration:.7,ease:'sine.out'},0);
 const rows=['.reason'];
 all(rows.join(',')).forEach((row,i)=>{
  gsap.fromTo(row,{y:22,opacity:.26},{y:0,opacity:1,ease:'power1.out',
   scrollTrigger:{trigger:row,start:'top 100%',end:'top 79%',scrub:true}});
 });
 sequence('route16','.crossing16','top 95%','bottom 45%')
  .fromTo('.crossing16 path',{strokeDashoffset:1},{strokeDashoffset:0,duration:.8},0)
  .fromTo('.crossing16 p',{opacity:.4,y:26},{opacity:1,y:0,duration:.6},0)
  .fromTo('.crossing16 span:last-child',{opacity:.3},{opacity:1,duration:.3},.65);
 for(const row of all('.option,.story')){
  gsap.fromTo(row,{'--trace16':0},{'--trace16':1,ease:'none',scrollTrigger:{trigger:row,start:'top bottom',end:'top 58%',scrub:true}});
 }
 const home=sequence('ebb','#contact','top bottom','top 12%');
 home.fromTo('.returnTide path',{strokeDashoffset:1},{strokeDashoffset:0,stagger:.027,duration:.72},0)
  .fromTo('#contact .wrap>div:first-child',{y:28},{y:0,duration:.85},0);
}

// Split only large display type. Text remains one accessible heading.
function typography(){
 const splitters:SplitText[]=[];
 if(coast.classList.contains('cinematic')){
 
  frames.forEach((frame,i)=>{
   const node=frame.querySelector<HTMLElement>('blockquote,.statement p:last-child')!;
   const words=SplitText.create(node,{type:'words',wordsClass:'spoken',aria:'auto'});
   splitters.push(words);
   const length=()=>travelOf(coast,landscape);
   const start=()=> 'top+='+Math.round(cuts[i]*length())+' top';
   const end=()=> 'top+='+Math.round((cuts[i]+(cuts[i+1]-cuts[i])*.66)*length())+' top';
   gsap.fromTo(words.words,{opacity:.88,yPercent:6},{opacity:1,yPercent:0,stagger:.036,duration:.4,ease:'sine.out',scrollTrigger:{trigger:coast,start,end,scrub:true}});
  });
 }
 all('.reason p,#fortschritt li > p,.fieldnote > div:last-child p').forEach(node=>{
  const split=SplitText.create(node,{type:'words',wordsClass:'inkWord',aria:'auto'});
  splitters.push(split);
  gsap.fromTo(split.words,{opacity:.48,yPercent:10},{opacity:1,yPercent:0,stagger:.034,duration:.27,scrollTrigger:{trigger:node,start:'top 94%',end:'bottom 66%',scrub:true}});
 });
 sequence('award-photo','.award','top bottom','bottom top')
  .fromTo('.award figure img',{scale:1.075,yPercent:1},{scale:1.02,yPercent:0,duration:1},0)
  .fromTo('.award figure',{'--aperture':'9%'},{'--aperture':'84%',duration:.41,ease:'sine.inOut'},0);

 
 all('#warum h2,.processTitle h2,#fortschritt h2,#news h2,#mitmachen h2,#team h2,.fieldnote h2,#contact h2').forEach(h=>{
  const split=SplitText.create(h,{type:'words',wordsClass:'motionWord',aria:'auto'});
  splitters.push(split);
  split.words.forEach((word,i)=>(word as HTMLElement).style.setProperty('--delay',Math.min(i,8)*36+'ms'));
  gsap.fromTo(split.words,{yPercent:46,opacity:.17,rotationX:-20},
   {yPercent:0,opacity:1,rotationX:0,stagger:.054,duration:.46,ease:'power2.out',
    scrollTrigger:{trigger:h,start:'top 98%',end:'top 68%',scrub:true}});
 });
 return ()=>splitters.forEach(s=>s.revert());
}

motion.add({full:'(prefers-reduced-motion:no-preference)',wide:'(min-width:761px)',desk:'(min-width:901px) and (min-height:640px)',tall:'(min-height:630px)'},context=>{
 if(!context.conditions?.full)return;
 document.body.classList.add('directed');
 const holder=el('.openingSequence');
 const fits=hero.offsetHeight<=innerHeight+8&&!!context.conditions.tall;
 if(fits)holder.classList.add('iris');
 const resetHero=fits?opening():undefined;
 if(!fits){
  sequence('compact-horizon','.hero','top top','bottom top')
   .to('.hero video',{scale:1.2,yPercent:12,duration:1},0)
   .to('.heroInner',{opacity:.6,duration:.4},.6);
 }
 coast.classList.toggle('cinematic',!!context.conditions.tall);
 if(frames.some(f=>f.offsetHeight>landscape.offsetHeight*.82))coast.classList.remove('cinematic');
 if(coast.classList.contains('cinematic'))coastalStory();
 panorama();
 technology();
 closing();
 const resetWords=typography();
 const resetCurrents=currents();

 // Cross the waterline in the same direction in which the shutter opens.
 sequence('heat17','.journey','top top','bottom bottom')
  .fromTo('.stage',{'--warm17':0},{'--warm17':.9,duration:.19},.29)
  .to('.stage',{'--warm17':0,duration:.25},.5)
  .to('.stage',{'--warm17':.35,duration:.25},.75);
 sequence('glass17','.dropScene','top bottom','top top')
  .fromTo('.dropScene',{'--flash17':0},{'--flash17':.75,duration:.48},0)
  .to('.dropScene',{'--flash17':0,duration:.52},.48);
 return ()=>{
  resetCurrents();resetWords();resetHero?.();
  coast.classList.remove('cinematic');
  document.body.classList.remove('directed');
 };
});

