import * as T from 'three';

import {samplePose} from './pour20';

export function sample(){
 const art=document.querySelector<SVGSVGElement>('.dropArt')!;
 const scene=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,.1,2000);
 lens.position.z=1000;
 const vial=art.querySelector<SVGGElement>('.vial')!;
 const glass=new T.Group();
 scene.add(glass);
 function lathe(profile:number[][],liquid:boolean){
  const geometry=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),64);
  const material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:liquid,
   uniforms:{slope:{value:0},fillLine:{value:5},fade:{value:0},oil:{value:liquid?1:0}},
   vertexShader:`varying vec3 N; varying vec3 local;
   void main(){local=position;N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 N;varying vec3 local;uniform float fade,oil,slope,fillLine;
   void main(){
    vec3 n=normalize(N);
    float edge=pow(1.-abs(n.z),2.);
    float x=local.x/95.;
    float light=exp(-430.*pow(abs(x+.63),2.))+.55*exp(-600.*pow(abs(x-.83),2.));
    float high=smoothstep(.15,.98,abs(n.y));
    vec3 c=mix(vec3(.33,.74,.72),vec3(.99,1.,.92),light+high);
    float a=.055+.47*edge+.37*light+.28*high;
    if(oil>.5){
     float depth=local.x*sin(slope)-local.y*cos(slope)-fillLine;
     if(depth<0.) discard;
     high=max(high,1.-smoothstep(0.,8.,depth));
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
 const fluid=lathe([[0,-124],[87,-124],[89,-120],[89,135],[0,135]],true);
 return (renderer:T.WebGLRenderer,w:number,h:number)=>{
  const box=art.getBoundingClientRect();
  if(box.bottom<0||box.top>h)return;
  const fade=Number(getComputedStyle(vial).opacity);
  if(fade<.004)return;
  // Fixed canvas CSS pixels can differ from innerWidth by the scrollbar.
  const viewport=renderer.domElement.getBoundingClientRect();
  lens.right=viewport.width;lens.left=0;lens.top=viewport.height;lens.bottom=0;lens.updateProjectionMatrix();
  glass.position.set(box.left-viewport.left+box.width*.5,viewport.bottom-box.top-box.height*212/410,0);
  glass.rotation.set(.18+.035*(box.top/h),0,-samplePose.angle,'ZXY');
  fluid.uniforms.slope.value=samplePose.angle;
  fluid.uniforms.fillLine.value=samplePose.level;
  glass.scale.setScalar(box.width/480);
  wall.uniforms.fade.value=fluid.uniforms.fade.value=fade;
  renderer.clearDepth();renderer.render(scene,lens);
 };
}
