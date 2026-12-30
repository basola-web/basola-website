import {followMaterial} from './voyage';
import {lightAt,shot,travelOf} from './direction';
import {hull,boarding} from './pour20';
import {sample} from './sample';
import {fragments} from './fragments';
import {coastland} from './coastland';
import {daylight} from './daylight';
import {skiff} from './skiff';
import * as T from 'three';

// The planet, the sea and the plant occupy the same scene. DOM rectangles
// define framing only. One orthographic lens travels between world positions.
const clamp=T.MathUtils.clamp, mix=T.MathUtils.lerp, ease=T.MathUtils.smoothstep;
const get=(s:string)=>document.querySelector<HTMLElement>(s)!;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let instance: ReturnType<typeof createWorld>|undefined;
export function world(){
 if(!instance)instance=createWorld();
 return instance;
}
function createWorld(){
 const canvas=document.createElement('canvas');
 canvas.id='pacific';canvas.setAttribute('aria-hidden','true');
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 if(!context)throw new Error('WebGL2 unavailable');
 const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.autoClear=false;
 const compact=innerWidth<800||matchMedia('(pointer:coarse)').matches;
 renderer.shadowMap.type=T.PCFShadowMap;
 renderer.shadowMap.autoUpdate=false;
 let env:ReturnType<typeof daylight>|undefined;
 let inlet:ReturnType<typeof coastland>|undefined;
 document.body.append(canvas);
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,150);
 const launch=skiff();scene.add(launch);
 const earth=new T.Group(),plant=new T.Group();
 plant.position.x=36;scene.add(earth,plant);
 // The near strip is a tilted grid in camera space. Its displacement
 // is sampled along the camera route, so the swell follows the journey.
 const ocean=new T.PlaneGeometry(2.2,2,compact?96:144,compact?16:26);
 const u={sunset:{value:0},gleam:{value:0},bow:{value:0},clock:{value:0},travel:{value:0},height:{value:.16},aspect:{value:1},
  pointer:{value:new T.Vector2(-2,0)},pulse:{value:10},focus:{value:0}};
 const sea=new T.Mesh(ocean,new T.ShaderMaterial({
  uniforms:u,transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,
  vertexShader:`
   uniform float clock, travel, height, aspect, pulse, focus, bow;
   uniform vec2 pointer;
   varying vec3 info; varying vec2 waterUV;
   float wave(vec2 p){
    vec2 d=(p-pointer)*vec2(aspect,1.);
    float r=length(d);
    float v=p.x*aspect*6.+travel;
    float z=p.y*3.;
    float aft=(bow-p.x)*aspect;
    float wake=smoothstep(.0,.018,aft)*exp(-17.*max(0.,aft))*cos(aft*220.-clock*4.)*.23;
    return wake+.28*sin(v+clock*.69+z)+.18*sin(1.63*v-.67*clock+z*.5)
     +.09*sin(3.2*v+clock+z*2.)+.045*cos(6.*v-z*4.+clock)
     +.46*sin(47.*r-pulse*9.)*exp(-7.*abs(r-pulse*.24)-pulse*1.35)
     +focus*.16*exp(-16.*r);
   }
   void main(){
    vec2 p=vec2(uv.x*1.1-.05,uv.y*height);
    float w=wave(p);
    float slope=(wave(p+vec2(.004,0.))-w)*12.;
    info=vec3(uv.y,slope,w);waterUV=uv;
    vec3 surface=vec3(position.x,position.y+.48*w*uv.y,-position.y+.16*w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(surface,1.);
   }`,
  fragmentShader:`
   uniform float sunset, gleam, clock;
   varying vec3 info; varying vec2 waterUV;
   void main(){
    float t=info.x;
    float x=waterUV.x;
    float wrinkle=sin(39.*x+clock*1.6+info.z*4.+t*9.);
    float caustic=pow(.5+.5*cos(t*43.+wrinkle*1.8+info.z*5.-clock*1.4),7.);
    float band=exp(-abs(x-mix(.72,.465,sunset)+info.z*.032)*13.);
    float spark=band*(.3+caustic+abs(info.y)*.65);
    float glint=smoothstep(.15,.55,info.y+.23*info.z);
    float thread=1.-smoothstep(.0,.075,abs(fract(t*5.+info.z*.43)-.5));
    vec3 c=mix(vec3(.016,.195,.211),vec3(.11,.51,.51),t*.72+info.z*.22);
    c=mix(c,vec3(.99,.78,.39),glint*.65+smoothstep(.957,1.,t));
    c+=vec3(.22,.31,.26)*thread*(.42+glint);
    c=mix(c,vec3(.044,.144,.161),sunset*.36);
    c+=vec3(1.,.61,.17)*spark*(.14+.55*sunset+.3*gleam);
    float crest=smoothstep(.935,1.,t);
    gl_FragColor=vec4(c,.62-.43*t+.23*thread+.2*glint+.52*crest);
   }`
 }));
 sea.frustumCulled=false;sea.renderOrder=99;scene.add(sea);
 // Feather only the technical close-ups, before drawing the water.
 const fadeScene=new T.Scene(),fadeLens=new T.Camera();
 const bounds=new T.Vector4();
 const feather=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  transparent:true,depthTest:false,depthWrite:false,uniforms:{bounds:{value:bounds}},
  blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform vec4 bounds;
   void main(){
    vec2 st=(gl_FragCoord.xy-bounds.xy)/bounds.zw;
    vec2 edge=min(st,1.-st);
    float keep=smoothstep(.0,.095,edge.x)*smoothstep(.0,.15,edge.y);
    gl_FragColor=vec4(0.,0.,0.,1.-keep);
   }`
 }));
 feather.frustumCulled=false;fadeScene.add(feather);
 const tip20=new T.Vector3(),tapFrame=new Event('tapframe');
 const planet=get('.planet'),model=get('.spatial'),coast=get('.coastScene'),journey=get('.journey'),contact=get('#contact');
 const hero=get('.hero');
 const voice=get('.voice'), stage=get('.journey .stage');
 const drawFragments=fragments(compact);
 const drawSample=compact?null:sample();
 const sampleMode=matchMedia('(min-width:850px) and (pointer:fine)');
 if(drawSample)document.body.classList.add('sampleReady');
 const follower=followMaterial(),landing=new T.Vector3();
 const introBlock=get(".openingSequence");
 const pose={x:0,y:1.57,z:0,width:12.6,angle:.57,elev:.46};
 let updatePlant:((ms:number)=>void)|undefined;
 // Reduce fragment load after sustained missed frames during active input.
 let slowFrames=0,budget=compact?680000:1850000;
 let waterTime=0,w=0,h=0,raf=0,off=false,last=-1,flight=0;
 const schedule=()=>{if(!raf&&!off&&!document.hidden)raf=requestAnimationFrame(paint)};
 const target=new T.Vector3(),offset=new T.Vector3();
 function paint(ms:number){
  raf=0;if(off||document.hidden)return;
  const now=ms*.001;
  if(now-last<.030&&!dirty&&now<awake){schedule();return}
  const delta=now-last;
  if(dirty&&delta<.25){
   slowFrames=delta>.041?slowFrames+1:Math.max(0,slowFrames-1);
   if(slowFrames>9&&renderer.getPixelRatio()>.86){
    budget=Math.max(.72*w*h,.7*canvas.width*canvas.height);
    slowFrames=0;w=0;
   }
  }else if(delta>=.25)slowFrames=0;
  last=now;dirty=false;
  if(w!==document.documentElement.clientWidth||h!==innerHeight){
   if(w&&w!==document.documentElement.clientWidth)budget=compact?680000:1850000;
   w=document.documentElement.clientWidth;h=innerHeight;
   renderer.setPixelRatio(Math.min(devicePixelRatio,compact?1.15:1.35,Math.sqrt(budget/(w*h))));
   renderer.setSize(w,h,false);
  }
  const a=planet.getBoundingClientRect(),b=model.getBoundingClientRect(),r=coast.getBoundingClientRect();
  const travel=ease(h-r.top,0,r.height);
  const rect=journey.getBoundingClientRect();
  const past=-rect.bottom;
  const leaving=ease(past,0,Math.max(h,document.documentElement.scrollHeight-h-scrollY+past));
  const contactTop=contact.getBoundingClientRect().top;
  const end=ease(h-contactTop,0,h);
  const evening=1-contact.getBoundingClientRect().top/h;
  const tide=ease(evening,0,1.16)*(1-end);
  const opening=ease(scrollY,0,hero.offsetHeight*.69);
  const visible=(box:DOMRect)=>box.width>0&&box.bottom>0&&box.top<h;
  const showGlobe=visible(a)&&flight<.99&&!reduce.matches&&earth.children.length>0&&opening>.68;
  const showPlant=visible(b)&&plant.children.length>0;
  const story=!reduce.matches&&coast.classList.contains('cinematic')?-r.top/travelOf(coast,voice):-1;
  const light=lightAt(story,1-rect.top/h,-rect.top/Math.max(1,rect.height-h),evening);
  plant.userData.sun17=light.sun;u.sunset.value=light.dusk;u.gleam.value=light.sun+light.heat;
  if(showPlant)updatePlant?.(ms);
  plant.visible=showPlant;earth.visible=showGlobe;
  const k=showGlobe?0:showPlant?1:travel;
  const angle=k*pose.angle+leaving*.8,tilt=k*pose.elev;
  target.set(k*(36+pose.x)+leaving*14+end*4,k*pose.y,k*pose.z);
  camera.position.copy(target).add(offset.set(18*Math.sin(angle),18*Math.tan(tilt),18*Math.cos(angle)));
  camera.lookAt(target);
  const box=showPlant?b:a;
  const scale=mix(2.38/Math.max(1,a.width),pose.width/Math.max(1,b.width||w*.5),k);
  const x=mix(a.left+a.width/2,b.left+b.width/2,k),y=mix(a.top+a.height/2,b.top+b.height/2,k);
  camera.left=-x*scale;camera.right=(w-x)*scale;
  camera.top=y*scale;camera.bottom=(y-h)*scale;
  camera.updateProjectionMatrix();
  const {blend,offshore,flight:bayFlight}=shot(story);
  if(story>.12&&story<1&&!inlet)inlet=coastland(scene,compact,refresh);
  coast.classList.toggle('inlet',blend>0);
  if(blend>0)coast.style.setProperty('--inlet',blend.toFixed(4));
  // Match the CSS sea strip at the top. Do not lift the boat into the controls.
  const initialDepth=clamp(h*.018,9,18)/h;
  const depth=mix(initialDepth,w<720?.014:.021,opening)+.056*Math.sin(Math.PI*travel)+end*.024+tide*(compact?.042:.077);
  sea.quaternion.copy(camera.quaternion);
  sea.position.set((w/2-x)*scale,(y-h+h*depth/2)*scale,-13).applyQuaternion(camera.quaternion).add(camera.position);
  sea.scale.set(w*scale/2,h*scale*depth/2,Math.min(5,h*scale*depth*1.6));
  u.height.value=depth;u.aspect.value=w/h;
  // Freeze phase during idle periods instead of jumping to wall time on wake.
  u.clock.value+=Math.min(.06,Math.max(0,now-waterTime));waterTime=now;
  u.travel.value=scrollY/h*.63+camera.position.x*.17;
  u.pulse.value=now-tap;
  if(blend>0&&inlet){
   sea.visible=launch.visible=earth.visible=plant.visible=false;
   renderer.clear();
   const anchor=inlet(renderer,camera,w/h,bayFlight,u.clock.value,u.pointer.value,u.pulse.value);
   follower.paint(w,h,story,rect.top/h,u.clock.value,anchor,blend,null,0,0);
   canvas.dataset.view='coast';
   if(now<awake)schedule();
   return;
  }
  // Sample the same wave terms as the grid for heave and pitch.
  const fraction=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-h),0,1);
  const beam=mix(clamp(w*.024,10,31),clamp(w*.139,52,65),.68*boarding()+.32*ease(fraction,.91,.982));
  // Keep the entire hull in view even as the boat pitches.
  const inset=(beam*1.07+1)/w;
  const bow=u.bow.value=mix(inset,1-inset,fraction>.93?.93+.07*(1-Math.pow((1-fraction)/.07,1.25)):fraction);
  const clock=u.clock.value;
  const level=(f:number)=>{
   const v=f*w/h*6+u.travel.value,z=depth*3;
   const d=Math.hypot((f-u.pointer.value.x)*w/h,depth-u.pointer.value.y);
   const p=u.pulse.value;
   return .28*Math.sin(v+clock*.69+z)+.18*Math.sin(1.63*v-.67*clock+z*.5)
    +.09*Math.sin(3.2*v+clock+z*2)+.045*Math.cos(6*v-z*4+clock)
    +.46*Math.sin(47*d-p*9)*Math.exp(-7*Math.abs(d-p*.24)-p*1.35)
    +u.focus.value*.16*Math.exp(-16*d);
  };
  const lift=h*depth*(1+.24*level(bow))-offshore*(h*depth*1.65+beam*2);
  sea.translateY(-offshore*h*depth*1.65*scale);
  launch.position.set((bow*w-x)*scale,(y-h+lift)*scale,-8).applyQuaternion(camera.quaternion).add(camera.position);
  launch.quaternion.copy(camera.quaternion);
  const pitch=clamp(Math.atan2(.24*h*depth*(level(bow+beam/w)-level(bow-beam/w)),2*beam),-.19,.19);
  launch.rotateZ(pitch);
  launch.scale.setScalar(beam*scale);
  // The SVG uses screen axes. Camera rotation is already cancelled by projection.
  hull(bow*w,h-lift,beam,-pitch);
  launch.visible=false;
  sea.visible=!reduce.matches;
  renderer.clear();
  // Clip only the technical object. The surface continues past the framing.

  if(showGlobe||showPlant){
   sea.visible=false;
   const alpha=showGlobe?Math.min(1,(opening-.68)*3.125)*Number(getComputedStyle(get('.atlas')).opacity):1;
   if(showGlobe){
    earth.traverse(obj=>{
     if(obj instanceof T.Mesh){
      const mat=obj.material;
      mat.transparent=true;mat.opacity=alpha;
      if(mat.userData.reveal)mat.userData.reveal.value=mix(-.06,1.06,ease(flight,.73,.975));
      mat.userData.circle?.set(x*renderer.getPixelRatio(),(h-y)*renderer.getPixelRatio(),box.width*.495*renderer.getPixelRatio());
     }
    });
   }

   renderer.setScissor(box.left,h-box.bottom,box.width,box.height);
   renderer.setScissorTest(true);
   if(showPlant){
    if(!env)env=daylight();
    scene.environment=env;
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.needsUpdate=!!plant.userData.relight;
    plant.userData.relight=false;
   }
   const solid=showPlant&&plant.userData.drawing&&!reduce.matches&&!journey.classList.contains('short')?ease(1-rect.top/h,.57,.97):1;
   if(solid<1){
    const seam=box.width*solid;
    renderer.setScissor(box.left+seam,h-box.bottom,box.width-seam,box.height);
    camera.layers.set(1);
    renderer.render(scene,camera);
    camera.layers.set(0);
    renderer.setScissor(box.left,h-box.bottom,seam,box.height);
   }
   if(solid>0)renderer.render(scene,camera);
   if(showPlant&&plant.userData.tap){
    const ratio=renderer.getPixelRatio();
    bounds.set(box.left*ratio,(h-box.bottom)*ratio,box.width*ratio,box.height*ratio);
    renderer.render(fadeScene,fadeLens);
    const p=plant.userData.tap.getWorldPosition(tip20).project(camera);
    const surface=canvas.getBoundingClientRect();
    model.dataset.tapX=String(surface.left+(p.x+1)*surface.width/2-b.left);
    model.dataset.tapY=String(surface.top+(1-p.y)*surface.height/2-b.top);
    model.dispatchEvent(tapFrame);
   }
   scene.environment=null;
   renderer.shadowMap.enabled=false;
   renderer.setScissorTest(false);
   sea.visible=!reduce.matches;
  }
  if(sea.visible){
   launch.visible=true;
   earth.visible=plant.visible=false;
   renderer.render(scene,camera);
  }
  if(drawSample&&sampleMode.matches&&!reduce.matches&&rect.bottom<h)drawSample(renderer,w,h);
  if(!reduce.matches&&scrollY<hero.offsetHeight&&introBlock.classList.contains('iris')){
   drawFragments(renderer,w,h,scrollY/hero.offsetHeight,a,u.clock.value);
  }
  // The coast duration can change independently of the conveyor handoff.
  // A disappearing canvas must not reset the flake to the start of its flight.
  const passedBelt=rect.top<=-.108*Math.max(1,rect.height-stage.offsetHeight);
  if(story>-.08&&!passedBelt&&!reduce.matches){
   const path=plant.userData.materialPath;
   const follow=path&&showPlant&&!journey.classList.contains('short');
   const p=follow?path.progress:0;
   if(follow){
    camera.updateMatrixWorld();
    landing.copy(path.point).add(plant.position).project(camera);
   }
   follower.paint(w,h,story,rect.top/h,u.clock.value,null,0,follow?landing:null,p,1/scale);
  }else follower.hide();
  canvas.dataset.view=showPlant?'plant':showGlobe?'planet':'sea';
  if(!reduce.matches&&now<awake)schedule();
 }
 let dirty=true,tap=-10,awake=performance.now()/1000+5;
 function refresh(){
  dirty=true;
  // No need to keep redrawing a full-screen buffer over the playing video at rest.
  awake=performance.now()/1000+(scrollY<=1?.48:2.6);
  schedule();
 }
 function interact(e:PointerEvent){
  if(reduce.matches)return;
  const at=1-e.clientY/innerHeight;
  if(follower.react(e,innerWidth,innerHeight)){awake=performance.now()/1000+1.5;schedule()}
  const inBay=canvas.dataset.view==='coast';
  if(scrollY>1&&scrollY<innerHeight*.8&&e.pointerType==='mouse'){awake=performance.now()/1000+.6;schedule()}
  if(!inBay&&at>u.height.value*1.7+.05&&e.type!=='pointerdown')return;
  u.pointer.value.set(e.clientX/innerWidth,inBay?at:Math.min(at,u.height.value));
  u.focus.value=1;
  if(e.type==='pointerdown'||performance.now()/1000-tap>.5)tap=performance.now()/1000;
  awake=performance.now()/1000+3;schedule();
 }
 for(const evt of ['scroll','resize','pageshow'])window.addEventListener(evt,refresh,{passive:true});
 window.addEventListener('pointermove',interact,{passive:true});
 window.addEventListener('pointerdown',interact,{passive:true});
 document.addEventListener('visibilitychange',refresh);reduce.addEventListener('change',refresh);
 new ResizeObserver(refresh).observe(get('main'));
 canvas.addEventListener('webglcontextlost',()=>{
  follower.hide();
  follower.hide();
  coast.classList.remove('inlet');
  document.body.classList.remove('sampleReady');off=true;canvas.remove();
  window.dispatchEvent(new Event('pacific-lost'));
 });
 refresh();
 return {earth,plant,pose,refresh,onFrame(fn:(ms:number)=>void){updatePlant=fn},fly(t:number){flight=t;refresh()}};
}
