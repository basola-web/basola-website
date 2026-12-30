import {world} from './world';
import * as T from 'three';
export function globe(map:SVGSVGElement){
 const shared=world(),scene=shared.earth;
 const paper=document.createElement('canvas');paper.width=2048;paper.height=1024;
 const c=paper.getContext('2d')!;
 c.fillStyle='#0d4041';c.fillRect(0,0,2048,1024);
 c.translate(1024,512);c.scale(1024/180,1024/180);
 c.strokeStyle='rgba(236,245,225,.23)';c.lineWidth=.11;
 for(let n=-180;n<=180;n+=10){
  c.beginPath();c.moveTo(n,-90);c.lineTo(n,90);c.moveTo(-180,n);c.lineTo(180,n);c.stroke();
 }
 map.querySelectorAll('#camera path').forEach((land,i)=>{
  const area=new Path2D(land.getAttribute('d')!);
  c.fillStyle=i?'#ffcd61':'#89b39a';c.fill(area,'evenodd');
  c.strokeStyle='#346e66';c.lineWidth=.18;c.stroke(area);
 });
 const tex=new T.CanvasTexture(paper);tex.colorSpace=T.SRGBColorSpace;
 const globe=new T.Group();scene.add(globe);
 const earth=new T.Mesh(new T.SphereGeometry(1,96,60),new T.MeshStandardMaterial({map:tex,roughness:.82}));
 earth.rotation.y=-Math.PI/2;globe.add(earth);
 const sun=new T.DirectionalLight(0xfff7db,2.4);sun.position.set(-4,5,4);
 scene.add(sun,new T.HemisphereLight(0xe4ffff,0xc0dfce,1.38));
 const rad=Math.PI/180;
 function xyz(lon:number,lat:number){
  return new T.Vector3(Math.sin(lon*rad)*Math.cos(lat*rad),Math.sin(lat*rad),Math.cos(lon*rad)*Math.cos(lat*rad));
 }
 const origin=xyz(8.4,49),dest=xyz(-77.27,5.71);
 const route=new T.CatmullRomCurve3(Array.from({length:61},(_,i)=>origin.clone().lerp(dest,i/60).normalize().multiplyScalar(1.015+.15*Math.sin(i*Math.PI/60))));
 const path=new T.Mesh(new T.TubeGeometry(route,80,.005,6,false),new T.MeshBasicMaterial({color:0xffcb60}));
 globe.add(path);
 const pin=new T.Mesh(new T.SphereGeometry(.024,18,14),new T.MeshBasicMaterial({color:0xfff7cd}));
 globe.add(pin);
 for(const pos of [origin,dest]){
  const marker=new T.Mesh(new T.SphereGeometry(.018,16,12),new T.MeshBasicMaterial({color:0xffb438}));
  marker.position.copy(pos);globe.add(marker);
 }
 globe.traverse(obj=>{
  if(!(obj instanceof T.Mesh))return;
  const mat=obj.material;
  const circle=mat.userData.circle=new T.Vector3();
  const reveal=mat.userData.reveal={value:0};
  mat.onBeforeCompile=(shader:T.WebGLProgramParametersWithUniforms)=>{
   shader.uniforms.crop={value:circle};
   shader.uniforms.reveal=reveal;
   shader.fragmentShader='uniform float reveal; uniform vec3 crop;\n'+shader.fragmentShader.replace('void main() {','void main() { float radius=distance(gl_FragCoord.xy,crop.xy)/max(crop.z,1.); if(radius>1. || radius<reveal-.055) discard;')
    .replace('#include <opaque_fragment>', 'diffuseColor.a *= smoothstep(reveal-.055,reveal+.055,radius);\n#include <opaque_fragment>');
  };
 });
 return (t:number)=>{
  const travel=T.MathUtils.smoothstep(t,.12,.8);
  globe.rotation.set((44-38.29*travel)*rad,(-23+100*travel)*rad,0,'XYZ');
  const end=T.MathUtils.smoothstep(t,.66,1);
  globe.scale.setScalar(.78+.22*T.MathUtils.smoothstep(t,0,.4)+end*1.35);
  pin.position.copy(route.getPoint(travel));
  path.geometry.setDrawRange(0,36*Math.ceil(travel*80));
  shared.fly(t);
 };
}
