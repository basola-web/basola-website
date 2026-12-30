import {fishingBoat} from './launch';
import {headlands} from './headlands';
import * as T from 'three';

// Pacific inlet, composed for the camera. All static surfaces share a buffer.
// z increases towards the viewer. Sea level is y=0.
export function coastland(scene:T.Scene,compact:boolean,refresh:()=>void){
 const group=new T.Group();scene.add(group);group.position.x=72;group.visible=false;
 let seed=814;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const points:number[]=[],colors:number[]=[];
 type V=[number,number,number];
 const color=new T.Color();
 function tri(a:V,b:V,c:V,tint:number,gain=1){
  color.setHex(tint).multiplyScalar(gain);
  points.push(...a,...b,...c);
  for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b);
 }
 function face(a:V,b:V,c:V,d:V,tint:number,k=1){
  tri(a,b,c,tint,k);tri(a,c,d,tint,k);
 }
 function block(x:number,y:number,z:number,w:number,h:number,d:number,t:number){
  const l=x-w/2,r=x+w/2,f=z+d/2,b=z-d/2,u=y+h;
  face([l,y,f],[r,y,f],[r,u,f],[l,u,f],t,.81);
  face([l,u,b],[r,u,b],[r,u,f],[l,u,f],t,1.35);
  for(const a of [l,r])face([a,y,b],[a,y,f],[a,u,f],[a,u,b],t,a===r?1.12:.52);
 }
 const launch=fishingBoat();group.add(launch);
 // A low wet shingle beach at each side. The same edge equation controls foam.
 for(const side of [-1,1]){
  const shore=(t:number,d:number):V=>{
   const z=-2+9.3*t;
   const x=4.18+.072*(z-2.)**2+.15*Math.sin(z*1.84);
   return [side*(x+d),Math.max(0,d*.23)*(1-.55*t),z];
  };
  for(let i=0;i<60;i++){
   for(const [d,end,tint] of [[0,.23,0x645343],[.23,1.3,0x8c7655],[1.3,10,0x314337]]){
    face(shore(i/60,d),shore((i+1)/60,d),shore((i+1)/60,end),shore(i/60,end),tint,.94+.08*rand());
   }
  }
 }
 const wood=0x51352a;
 function hut(x:number,z:number,c:number,roof:number){
  for(const a of [-.86,0,.86])for(const b of [-.76,.81,1.3])block(x+a,-.1,z+b,.089,1.18,.09,wood);
  block(x,1,z+.26,2.22,.13,2.34,0x87623e);
  // Raised porch, rails and short landing steps.
  for(const a of [-.97,.01,.98])block(x+a,1.08,z+1.33,.047,.55,.049,wood);
  block(x+.5,1.61,z+1.33,1.05,.05,.058,0x94613c);
  for(let i=0;i<5;i++){
   block(x+.16+i*.166,1.09,z+1.33,.025,.5,.026,wood);
   block(x-.51,.94-i*.164,z+1.52+i*.15,.7,.07,.17,0x865938);
  }
  for(const a of [-.82,-.21]){
   const f=x+a;
   face([f,1.08,z+1.33],[f,.94,z+1.33],[f,.136,z+2.18],[f,.255,z+2.18],wood);
   block(f,0,z+2.12,.06,.33,.06,wood);
  }
  for(const a of [-.99,.99])block(x+a,1.115,z+1.02,.049,1.305,.047,wood);
  block(x,2.32,z+1.02,2.25,.069,.054,wood);
  block(x,1.12,z,1.95,1.29,1.65,c);
  for(let i=-8;i<=8;i++)block(x+i*.11,1.13,z+.832,.014,1.26,.014,0x31271e);
  for(const offset of [-.77,-.18,.72])block(x+offset,1.18,z+.855,.041,1.08,.04,wood);
  block(x-.47,1.13,z+.85,.44,1.08,.04,0x192f2c);
  block(x+.34,1.56,z+.852,.61,.49,.05,0x122b31);
  for(let i=0;i<3;i++)block(x+.14+i*.2,1.61,z+.883,.164,.39,.02,0xffc767);
  block(x+.34,1.52,z+.87,.73,.052,.11,wood);
  for(const side of [-1,1]){
   const b=z+side*.84;
   tri([x-1,2.4,b],[x+1,2.4,b],[x,2.96,b],c);
   const edge=x+1.23*side;
   face([x,3,z-1.11],[x,3,z+1.12],[edge,2.32,z+1.12],[edge,2.32,z-1.11],roof,side===1?1.28:.67);
   for(let i=0;i<18;i++){
    const t=z-1.11+i*.13;
    face([x,3.02,t],[x,3.02,t+.021],[edge,2.34,t+.021],[edge,2.34,t],roof,1.68);
   }
  }
 }
 hut(-7.3,6.1,0xb4986b,0x7d4631);hut(-4.93,5.27,0x407972,0x865039);
 hut(6.7,3.32,0xaa7344,0x53676a);hut(9,4.15,0x506e69,0x794634);
 for(let i=0;i<30;i++){
  const x=-5+i*.097;
  block(x,.77,6.98,.091,.092,.8,0x91603d);
  if(i%7===0)for(const d of [-.32,.32])block(x,-.15,6.98+d,.085,1.35,.085,wood);
 }
 const foliageStart=points.length/3;
 // Tapered segmented stems and individual pinnate leaflets. Deformation
 // increases with height, keeping trunk bases fixed to the bank.
 function palm(x:number,z:number,h:number,lean:number){
  const stem=(t:number,a:number):V=>[x+lean*t*t+.117*(1-.63*t)*Math.cos(a),h*t,z+.117*(1-.63*t)*Math.sin(a)];
  for(let i=0;i<21;i++)for(let j=0;j<6;j++){
   const a=j*Math.PI/3,b=(j+1)*Math.PI/3;
   face(stem(i/21,a),stem((i+1)/21,a),stem((i+1)/21,b),stem(i/21,b),0x554233,(.59+.47*Math.cos(a))*(.85+.22*rand()));
  }
  for(let n=0;n<14;n++){
   const a=n*2.39996,len=h*(.235+rand()*.235),lift=.32+rand()*.71;
   const drop=.13+rand()*.47;
   function frond(t:number,side:number,sag=0):V{
    return [x+lean+len*t*Math.cos(a)-side*Math.sin(a),h+len*t*(lift-(lift+drop)*t)-sag,z+len*t*Math.sin(a)+side*Math.cos(a)];
   }
   const count=compact?13:22;
   for(let j=0;j<count;j++){
    const t=j/count,v=(j+1)/count,w=.019*(1-.64*t);
    face(frond(t,-w),frond(t,w),frond(v,w),frond(v,-w),0x544529);
    if(!j)continue;
    for(const dir of [-1,1]){
     const m=(.25+rand()*.21)*Math.sin(.21+t*2.83);
     const tip=frond(t+.095,dir*m,m*(.68+rand()*.62));
     tri(frond(t,0),frond(v,0),tip,[0x173b30,0x204336,0x33452d][n%3],.48+rand()*.64);
    }
   }
  }
 }
 palm(-5.71,2.9,5.75,1.05);palm(-8.1,7,6.8,-1.12);palm(5.3,5,5.68,-1.07);palm(6.7,2,4.7,.83);
 palm(8.7,8,7.44,-1.56);palm(-10,6,6.9,1.82);
 // The base of a rock below water must never reflect above the horizon.
 for(let i=1;i<points.length;i+=3)points[i]=Math.max(0,points[i]);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const wind=new Float32Array(points.length/3);
 for(let i=foliageStart;i<wind.length;i++)wind[i]=Math.pow(points[i*3+1]/7,2);
 geo.setAttribute('wind',new T.BufferAttribute(wind,1));
 const windCode=`attribute float wind; uniform float time;
 vec3 sway(vec3 v){
  float phase=time*1.35+v.x*.84+v.z*.74;
  return v+wind*vec3(.116*sin(phase)+.043*sin(phase*2.76),.052*cos(phase*1.96),.061*sin(phase*.94));
 }`;
 const land=new T.Mesh(geo,new T.ShaderMaterial({vertexColors:true,side:T.DoubleSide,
  uniforms:{time:{value:0}},vertexShader:windCode+`
   varying vec3 tint; varying vec3 localPos;
   void main(){
    vec3 p=sway(position);localPos=p;tint=color;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`varying vec3 tint; varying vec3 localPos;
   void main(){
    vec3 n=normalize(cross(dFdx(localPos),dFdy(localPos)));
    float rim=max(0.,dot(n,normalize(vec3(.3,.52,-1.))));
    float grain=fract(sin(dot(floor(localPos*vec3(139.,51.,135.)),vec3(1.39,77.21,28.54)))*278.2);
    vec3 c=tint*(.42+.2*grain+.36*max(n.y,0.)) + vec3(.092,.039,.011)*rim;
    float lamp=step(.93,tint.r)*step(.45,tint.g);
    float wet=1.-smoothstep(.0,.18,localPos.y);
    float eaves=.19*smoothstep(1.81,2.37,localPos.y)*(1.-smoothstep(2.37,2.52,localPos.y));
    float occlusion=1.-.32*exp(-abs(localPos.y-1.11)*5.);
    c*=(1.-wet*.44-eaves)*occlusion;
    c+=vec3(.007,.012,.014)+lamp*vec3(.74,.31,.06);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 }));
 group.add(land);
 // Bello atardecer en las playas de Nuquí, Chocó — Bernardo David David.
 // The local texture uses display-referred RGB in our two custom shaders.
 const photo=new T.TextureLoader().load('/assets/nuqui-'+(compact?1024:2048)+'.webp',()=>{
  uniforms.ready.value=1;refresh();
 },undefined,()=>{uniforms.ready.value=0});
 const uniforms={stretch:{value:1},immersion:{value:0},photo:{value:photo},ready:{value:0},boat:{value:new T.Vector2()},time:{value:0},aspect:{value:1},sun:{value:.65},tap:{value:10},cursor:{value:new T.Vector2()}};
 const banks=headlands(group,uniforms.time,compact,refresh);
 land.material.uniforms.time=uniforms.time;
 // Render the mirror under the shoreline, sharing the vertex buffer. Distort
 // only its projected silhouette, leaving the feet of the piles anchored.
 const mirror=new T.Mesh(geo,new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexColors:true,
  vertexShader:windCode+`varying vec3 tint;
   void main(){
    vec3 p=sway(position);p.y=-p.y;
    p.x+=min(abs(p.y),1.)*(.09*sin(p.y*33.+time*2.)+.07*sin(p.z*18.+time));
    tint=color;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`varying vec3 tint;uniform float time;
   void main(){
    float line=sin(gl_FragCoord.y*.71+time+sin(gl_FragCoord.x*.07));
    gl_FragColor=vec4(tint*(.36+.085*line)+vec3(.008,.028,.034),1.);
    #include <colorspace_fragment>
   }`}));
 group.add(mirror);
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 v;uniform float sun,aspect,ready;uniform sampler2D photo;
   void main(){
    vec2 p=vec2((v.x-sun)*aspect,v.y-.756);
    float d=length(p);
    vec3 c=mix(vec3(1.,.62,.35),vec3(.17,.34,.46),smoothstep(.59,1.03,v.y));
    float q=p.y*36.+sin(p.x*7.)*.6+sin(p.x*15.)*.25;
    float haze=sin(q)+.45*sin(q*2.7+p.x*9.)+.24*sin(q*5.2+p.x*13.);
    c+=vec3(.095,.064,.05)*smoothstep(.42,1.6,haze)*(.5+.5*sin(p.x*11.+q*.35));
    c+=vec3(.49,.24,.09)*exp(-d*7.);
    c=mix(c,vec3(1.,.97,.78),1.-smoothstep(.034,.036,d));
    vec2 sampleUV=vec2(.481+(v.x-sun)*min(.725,aspect*.465),.519+(v.y-.756)*.68);
    vec3 realSky=texture2D(photo,sampleUV).rgb;
    c=mix(c,realSky+vec3(.11,.043,.004)*exp(-d*13.),ready);
    gl_FragColor=vec4(c,1.);
   }`}));
 sky.frustumCulled=false;sky.renderOrder=-10;group.add(sky);

 const water=new T.Mesh(new T.PlaneGeometry(100,60,compact?52:112,compact?48:96),new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,
  vertexShader:`varying vec4 screen;varying vec2 plane;uniform float time;
   void main(){
    plane=position.xy;
    vec3 p=position;
    p.z=.029*sin(p.y*1.9+time*1.14+.62*p.x)+.018*cos(p.x*1.8+p.y-time);
    screen=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_Position=screen;
   }`,
  fragmentShader:`varying vec4 screen;varying vec2 plane;
   uniform float aspect,time,sun,tap,ready,stretch,immersion;uniform sampler2D photo;uniform vec2 cursor,boat;
   void main(){
    vec2 uv=screen.xy*.5+.5;
    float t=time, y=plane.y,x=plane.x;
    float r=length((uv-cursor)*vec2(aspect,1.));
    float rip=sin(r*148.-tap*9.)*exp(-abs(r-tap*.09)*36.-tap);
    float a=sin(y*6.+t+x*.72+sin(2.6*x+t))+.56*sin(12.7*y-t*1.3-3.1*x)+rip;
    float b=sin(y*19.+x*3.3+t*1.7+a*2.);
    float d=abs((uv.x-sun)*aspect+.032*a);
    float glow=exp(-d*(7.+uv.y*13.));
    vec3 c=mix(vec3(.016,.16,.19),vec3(.74,.53,.42),smoothstep(.03,.65,uv.y));
    vec2 seaUV=vec2(.481+(uv.x-sun)*min(.725,aspect*.465)+a*.012, .075+uv.y*.51+b*.003);
    c=mix(c,texture2D(photo,seaUV).rgb,.67*ready);
    c+=.038*a+.022*b+vec3(.43,.26,.09)*glow;
    float sparkle=smoothstep(.72,1.55,a+.56*b);
    c+=vec3(1.,.77,.44)*sparkle*(.074+glow*1.05);
    vec2 boatUV=(uv-boat)*vec2(aspect,1.);
    float dWake=abs(abs(boatUV.y+.002*a)+.11*boatUV.x-.004);
    float foam=(1.-smoothstep(.001,.006,dWake))*smoothstep(-.25,-.06,boatUV.x)*(1.-smoothstep(-.057,-.027,boatUV.x));
    // Two tapering wave fronts spread away from the transom.
    float aft=max(0.,-boatUV.x-.032);
    float ridge=abs(boatUV.y+.002*a+.04*aft)-.20*aft;
    float fan=(1.-smoothstep(.0,.012,abs(ridge)))*smoothstep(.0,.06,aft)*(1.-smoothstep(.09,.33,aft));
    foam+=fan*(.42+.18*b+.12*a);
    float z=12.-y;
    float shore=4.18+.072*(z-2.)*(z-2.)+.15*sin(z*1.84)-abs(x)/stretch;
    float edge=shore+.11*a;
    float wavelet=.5+.5*sin(shore*12.+t*1.91+.64*b);
    float surf=(1.-smoothstep(.0,1.1,abs(edge)))*smoothstep(-2.,-.75,z)*(1.-smoothstep(6.8,7.3,z));
    float bubbles=smoothstep(.27,1.1,b*.65+wavelet+.2*a);
    c+=vec3(.72,.74,.68)*surf*(.24+.68*bubbles);
    c+=vec3(.66,.68,.67)*(1.-smoothstep(.0,.068,abs(edge-.26-.09*sin(t*1.7))))*surf;
    c+=vec3(.24,.23,.197)*smoothstep(.85,1.27,a+.17*b)*exp(-abs(z-4.8+.18*sin(2.*x)+.54*cos(t)) * 3.8);
    c+=foam*vec3(.46,.51,.45);
    float wakeTrail=max(0.,-boatUV.x);
    float trail=(1.-smoothstep(.0,.32,wakeTrail))*step(boatUV.x,-.032);
    c+=vec3(.49,.57,.53)*trail*smoothstep(-.2,.95,b+a*.5)*exp(-45.*abs(boatUV.y+.11*wakeTrail+.007*a));
    float sails=(1.-smoothstep(.0,.044,abs(boatUV.x+.023+.018*b)))*(1.-smoothstep(.0,.07,abs(boatUV.y+.035)));
    c=mix(c,vec3(.015,.068,.103),sails*.62);
    float line=immersion*(.32+.023*sin(uv.x*9.+t)+.017*sin(uv.x*21.-t*1.4));
    float under=(1.-smoothstep(line-.012,line+.002,uv.y))*smoothstep(.0,.16,immersion);
    c=mix(c,vec3(.012,.14,.17)+vec3(.06,.17,.13)*exp(-9.*abs(uv.y-line))*(.64+.16*b),under);
    c+=vec3(.42,.54,.42)*exp(-222.*abs(uv.y-line))*immersion;
    c*=1.-.75*exp(-abs(boatUV.x)*21.-abs(boatUV.y+.015+.004*a)*62.);
    gl_FragColor=vec4(c,clamp(.65+.25*glow+.095*b,0.,1.)*(1.-smoothstep(.59,.65,uv.y)));
   }`
 }));
 water.rotation.x=-Math.PI/2;water.position.z=12;group.add(water);
 const aim=new T.Vector3(),projected=new T.Vector3(),drifter=new T.Vector3();
 return (renderer:T.WebGLRenderer,camera:T.OrthographicCamera,aspect:number,p:number,time:number,cursor:T.Vector2,tap:number)=>{
  const tall=aspect<.9;
  const flight=T.MathUtils.smoothstep(p,.04,.97);
  // Follow a single arcing camera move: skim the inlet, then lift toward the horizon.
  // No elapsed-time damping here: reverse travel follows the same arc.
  const arc=Math.sin(Math.PI*flight);
  const rise=T.MathUtils.smoothstep(p,.52,.96);
  const half=(tall?7.64:6.48)*(1.235-.35*flight+.075*rise-.091*arc);
  const sx=T.MathUtils.clamp(aspect*(tall?1.10:.76),.35,2.6);
  land.scale.x=mirror.scale.x=banks.scale.x=sx;
  uniforms.stretch.value=sx;
  uniforms.immersion.value=1-T.MathUtils.smoothstep(p,.09,.38);
  uniforms.time.value=time;uniforms.aspect.value=aspect;uniforms.sun.value=.531+.052*flight-.089*rise;
  uniforms.cursor.value.copy(cursor);uniforms.tap.value=tap;
  const yaw=(flight-.48)*Math.min(.275,.235*aspect);
  aim.set(72+((flight-.5)*2.3-.64*arc)*sx,1.4+.69*flight-.48*arc,1.65-3.3*flight);
  camera.position.set(aim.x+34*Math.sin(yaw),aim.y+6.6+1.15*flight-1.86*arc+.72*rise,aim.z+34*Math.cos(yaw));
  camera.lookAt(aim);camera.left=-half*aspect;camera.right=half*aspect;
  camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();
  // The launch leaves the screen edge and crosses the inlet in world space.
  const beam=Math.min(1.64,half*aspect*.286);
  const route=13.5-4.1*flight;
  // Cross while the inlet is fully visible. Compensate for camera yaw and
  // the projected length of the motor and bow at each end of the crossing.
  const progress=T.MathUtils.smoothstep(p,.265,.715);
  const heading=.26+flight*.41;
  const relative=heading-yaw;
  const stern=beam*(1.065*Math.cos(relative)+.08*Math.sin(relative));
  const prow=beam*1.07*Math.cos(relative);
  const edge=half*aspect*.994;
  const across=T.MathUtils.lerp(-edge+stern,edge-prow,progress);
  const worldX=(across+route*Math.sin(yaw))/Math.cos(yaw);
  launch.position.set(aim.x-group.position.x+worldX,.024+.028*Math.sin(time*1.7),route+aim.z);
  launch.rotation.set(.024*Math.cos(time*1.25),heading,0);
  launch.rotateZ(.029*Math.sin(time*1.36));
  launch.scale.setScalar(beam);
  // Drift in the foreground on the same water plane as the launch.
  const drift=half*aspect*(-.47+1.10*flight);
  const channel=route+1.84;
  drifter.set(aim.x+(drift+channel*Math.sin(yaw))/Math.cos(yaw),.043+.025*Math.sin(time*1.72),channel+aim.z);
  camera.updateMatrixWorld();
  projected.copy(launch.position).add(group.position).project(camera);
  uniforms.boat.value.set(.5+.5*projected.x,.5+.5*projected.y);
  group.visible=true;
  renderer.render(scene,camera);
  group.visible=false;
  return drifter.project(camera);
 };
}
