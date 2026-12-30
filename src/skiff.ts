import * as T from 'three';

// A low-profile coastal launch. All parts are in the same local coordinates
// as the hull, with its origin on the waterline.
export function skiff(){
 const craft=new T.Group();
 const enamel=0x143e40,ivory=0xfff0ce,honey=0xffbd4b;
 const part=(geometry:T.BufferGeometry,color:number,x=0,y=0,z=0)=>{
  const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({color,depthTest:false,depthWrite:false,transparent:true}));
  mesh.position.set(x,y,z);mesh.renderOrder=101+craft.children.length;
  craft.add(mesh);return mesh;
 };
 const shape=(path:number[][],color:number,depth:number)=>{
  const outline=new T.Shape(path.map(([x,y])=>new T.Vector2(x,y)));
  const hull=new T.ExtrudeGeometry(outline,{depth,bevelEnabled:false});
  return part(hull,color,0,0,-depth/2);
 };
 const box=(x:number,y:number,width:number,height:number,c:number,z=0)=>part(new T.BoxGeometry(width,height,.18),c,x,y,z);
 box(-.91,.105,.14,.27,enamel).rotation.z=.15;
 box(-.93,.215,.145,.045,honey);
 box(-.05,.32,.035,.43,enamel).rotation.z=-.1;
 box(.39,.3,.04,.37,enamel).rotation.z=.27;
 box(.11,.505,.76,.055,honey);
 box(.11,.465,.76,.026,enamel);
 box(.065,.61,.027,.265,enamel);
 shape([[.06,.74],[-.26,.68],[.06,.61]],0xb65322,.022);
 shape([[-.87,.17],[.4,.15],[1,.265],[.79,.02],[.48,-.09],[-.72,-.09]],enamel,.46);
 shape([[-.86,.165],[.38,.14],[.99,.26],[.91,.17],[.36,.055],[-.82,.094]],ivory,.475);
 shape([[-.83,.08],[.36,.04],[.89,.15],[.81,.06],[.35,-.042],[-.77,-.008]],honey,.48);
 const rig=new T.Group();rig.add(craft);craft.rotation.y=-.23;craft.rotation.x=.095;
 return rig;
}
