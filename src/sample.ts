import * as T from 'three';

// Match the accessible, non-WebGL illustration's actual SVG transform, including
// the stretch at impact. The glasslike amber colour is illustrative.
export function sample(){
 const art=document.querySelector<SVGSVGElement>('.dropArt')!;
 const fall=art.querySelector<SVGGElement>('.fall')!;
 const body=fall.querySelector('path')!;
 const scene=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,.1,2000);
 lens.position.z=1000;
 const profile=new T.SplineCurve([[0,-1],[.57,-.9],[.925,-.66],[1,-.43],[.84,-.16],[.4,.4],[.12,.8],[0,1]].map(([x,y])=>new T.Vector2(x,y)));
 const mat=new T.ShaderMaterial({transparent:true,uniforms:{amount:{value:0},phase:{value:0}},
 vertexShader:`varying vec3 n; varying vec3 v;
 void main(){n=normalMatrix*normal;v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 n;varying vec3 v;uniform float amount,phase;
 void main(){
  vec3 N=normalize(n);
  float rim=pow(1.-abs(N.z),2.);
  vec3 ray=reflect(vec3(0.,0.,-1.),N);
  float sun=pow(max(0.,dot(ray,normalize(vec3(-.72,.38+.24*phase,.53)))),18.);
  float edge=smoothstep(.72,.93,ray.x)*(1.-smoothstep(.16,.87,abs(ray.y)));
  float pool=exp(-5.*length(v.xy-vec2(.31,-.67)));
  vec3 amber=mix(vec3(.48,.16,.022),vec3(1.,.64,.09),clamp(.65-.47*v.y+.26*ray.x,0.,1.));
  amber+=vec3(1.,.91,.56)*(sun+pool+.45*edge+.66*rim);
  gl_FragColor=vec4(amber,amount);
 }`});
 const drop=new T.Mesh(new T.LatheGeometry(profile.getPoints(32),36),mat);
 scene.add(drop);
 // Rotate the wall profile about the vertical axis. All dimensions below
 // are relative to the 480 x 410 illustration, never physical measurements.
 const vial=art.querySelector<SVGGElement>('.vial')!;
 const glass=new T.Group();
 scene.add(glass);
 function lathe(profile:number[][],liquid:boolean){
  const geometry=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),64);
  const material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:liquid,
   uniforms:{fade:{value:0},oil:{value:liquid?1:0}},
   vertexShader:`varying vec3 N; varying vec3 local;
   void main(){local=position;N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 N;varying vec3 local;uniform float fade,oil;
   void main(){
    vec3 n=normalize(N);
    float edge=pow(1.-abs(n.z),2.);
    float x=local.x/95.;
    float light=exp(-430.*pow(abs(x+.63),2.))+.55*exp(-600.*pow(abs(x-.83),2.));
    float high=smoothstep(.15,.98,abs(n.y));
    vec3 c=mix(vec3(.33,.74,.72),vec3(.99,1.,.92),light+high);
    float a=.055+.47*edge+.37*light+.28*high;
    if(oil>.5){
     c=mix(vec3(.34,.10,.01),vec3(.98,.54,.06),clamp(.65-.4*x+.28*sin(x*6.)+.28*local.y/120.,0.,1.));
     c+=vec3(.29,.25,.13)*(high+light*.57+edge);
     a=.98;
    }
    gl_FragColor=vec4(c,fade*a);
   }`});
  const m=new T.Mesh(geometry,material);
  m.renderOrder=liquid?0:1;glass.add(m);return material;
 }
 const wall=lathe([[0,-134],[88,-134],[94,-132],[95,-124],[95,134],[96,136],[95,139],[91,139],[90,135],[90,-121],[86,-125],[0,-125]],false);
 const fluid=lathe([[0,-124],[87,-124],[89,-120],[89,-3],[88,0],[83,-4],[0,-4]],true);
 return (renderer:T.WebGLRenderer,w:number,h:number)=>{
  const box=art.getBoundingClientRect();
  if(box.bottom<0||box.top>h)return;
  const opacity=Number(getComputedStyle(fall).opacity);
  const fade=Number(getComputedStyle(vial).opacity);
  if(opacity<.004&&fade<.004)return;
  glass.visible=fade>=.004;drop.visible=opacity>=.004;
  const r=body.getBoundingClientRect();
  // Fixed canvas CSS pixels can differ from innerWidth by the scrollbar.
  const viewport=renderer.domElement.getBoundingClientRect();
  lens.right=viewport.width;lens.left=0;lens.top=viewport.height;lens.bottom=0;lens.updateProjectionMatrix();
  glass.position.set(box.left-viewport.left+box.width*.5,viewport.bottom-box.top-box.height*212/410,0);
  glass.rotation.x=.18+.035*(box.top/h);
  glass.scale.setScalar(box.width/480);
  wall.uniforms.fade.value=fluid.uniforms.fade.value=fade;
  drop.scale.set(r.width/2,r.height/2,r.width/2);
  drop.position.set(r.left-viewport.left+r.width/2,viewport.bottom-r.top-r.height/2,0);
  mat.uniforms.amount.value=opacity;mat.uniforms.phase.value=(r.top-box.top)/box.height;
  renderer.clearDepth();renderer.render(scene,lens);
 };
}
