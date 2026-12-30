import * as T from 'three';

// Screen-space positions in the existing WebGL renderer. The same geometry
// breaks apart, wraps around the globe, and dissolves before the coast.
export function fragments(compact:boolean){
 const scene=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,.1,3000);
 lens.position.z=1300;
 let seed=812;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const shape=new T.Shape();
 const rim=[[-.62,.26],[-.25,.49],[.14,.42],[.46,.25],[.38,.04],[.61,-.22],[.08,-.41],[-.09,-.26],[-.46,-.31]];
 rim.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
 const geo=new T.ExtrudeGeometry(shape,{depth:.087,bevelSegments:1,bevelSize:.02,bevelThickness:.018});geo.center();
 const shard=new T.Mesh(geo,new T.MeshPhongMaterial({color:0xf0a134,shininess:64,specular:0xffe6bc,transparent:true,depthWrite:false,side:T.DoubleSide}));
 const key=new T.DirectionalLight(0xffefd2,2.1);key.position.set(-1,2,3);
 scene.add(shard,key,new T.HemisphereLight(0xe4ffff,0x345756,1.66));
 const n=compact?194:540;
 const dust=new T.InstancedMesh(new T.TetrahedronGeometry(1),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),n);
 dust.frustumCulled=false;dust.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(dust);
 const seeds=Array.from({length:n},(_,i)=>{
  const y=1-2*(i+.5)/n;
  const r=Math.sqrt(1-y*y),a=i*2.39996323;
  dust.setColorAt(i,new T.Color([0xffbc41,0xe29b38,0xffedb2,0x51b9ae,0x207c79][i%5]));
  return {x:r*Math.cos(a),y,z:r*Math.sin(a),phase:random()*6.28,spread:.42+random()*.78,size:.52+random()*.77};
 });
 const obj=new T.Object3D();
 const ease=T.MathUtils.smoothstep,mix=T.MathUtils.lerp;
 let mx=0,my=0,px=0,py=0;
 const move=(e:PointerEvent)=>{
  if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
 };
 if(!compact)window.addEventListener('pointermove',move,{passive:true});
 return (renderer:T.WebGLRenderer,w:number,h:number,t:number,a:DOMRect,time:number)=>{
  const intro=t>.105&&t<.79;
  const orbit=t>.56&&t<.98;
  if(!intro&&!orbit)return;
  lens.left=0;lens.right=w;lens.bottom=0;lens.top=h;lens.updateProjectionMatrix();
  px+=(mx-px)*.14;py+=(my-py)*.14;
  const short=Math.min(w,h);
  const unfold=ease(t,.27,.54),round=ease(t,.425,.65);
  const x=mix(w*(compact?.52:.65)+px*25,a.left+a.width/2,unfold);
  const y=mix(h*.49+py*20,a.top+a.height/2,unfold);
  const amount=orbit?ease(t,.56,.67)*(1-ease(t,.83,.97)):ease(t,.105,.23)*(1-ease(t,.285,.405));
  shard.visible=amount>.001;
  if(shard.visible){
   const land=ease(t,.57,.97);
   const cx=orbit?a.left+a.width*(.84-.5*land):x;
   const cy=orbit?a.top+a.height*(.26+.2*land):y;
   shard.position.set(cx,h-cy+Math.sin(time*1.6)*2,0);
   shard.scale.setScalar(orbit?short*.035:short*(.056+.104*ease(t,.12,.33)));
   shard.rotation.set(.33+px*.33,.22+py*.35+(t-.24)*6,-.9+t*4);
   shard.material.opacity=amount;
  }
  dust.visible=intro&&t>.265;
  if(dust.visible){
   dust.material.opacity=ease(t,.265,.345)*(1-ease(t,.57,.79));
   const burst=Math.sin(Math.PI*ease(t,.28,.65)),rad=mix(short*.077,a.width*.385,round);
   const angle=round*1.85+time*.033,cs=Math.cos(angle),sn=Math.sin(angle);
   for(let i=0;i<n;i++){
    const q=seeds[i],z=q.x*sn+q.z*cs,dx=q.x*cs-q.z*sn;
    const spread=burst*short*.29*q.spread;
    obj.position.set(x+dx*rad+spread*Math.sin(q.phase+unfold*2),h-y+q.y*rad+spread*Math.cos(q.phase+unfold*2.6),z*rad);
    obj.rotation.set(q.phase+unfold*5,q.phase*3+round*4,i*.1);
    obj.scale.setScalar((compact?3.3:4.6)*q.size*(1+z*.43)*(1-.36*round));
    obj.updateMatrix();dust.setMatrixAt(i,obj.matrix);
   }
   dust.instanceMatrix.needsUpdate=true;
  }
  renderer.clearDepth();renderer.render(scene,lens);
 };
}
