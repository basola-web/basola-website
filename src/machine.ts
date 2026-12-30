import {world} from './world';
// Explanatory scale model. Dimensions and material flow are illustrative.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function machine(canvas: HTMLElement, parts:ArrayBuffer,solid:ArrayBuffer) {
 return assemble(canvas,world(),parts,solid);
}

export function assemble(canvas: HTMLElement,shared:ReturnType<typeof world>,parts:ArrayBuffer,solid:ArrayBuffer,portable=false){
 const scene=shared.plant;
 const compact=!portable&&(innerWidth<800||matchMedia('(pointer:coarse)').matches);
 const root=new T.Group();root.name='BASOLA';scene.add(root);
 const group=(parent:T.Object3D,x=0,y=0,z=0)=>{
   const obj=new T.Group();obj.position.set(x,y,z);parent.add(obj);return obj;
 };
 const sun=new T.DirectionalLight(0xffe6bc,2.65);sun.position.set(-5,9,5);
 const rim=new T.DirectionalLight(0xc4e5ff,1.12);rim.position.set(6,4,-5);
 sun.target=root;rim.target=root;scene.add(sun,rim,new T.HemisphereLight(0xfffdf3,0x809998,1.08));
 if(!portable){
  sun.castShadow=true;
  const size=compact?384:1024;
  sun.shadow.mapSize.set(size,size);
  Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-5,near:.1,far:24});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias=-.00032;sun.shadow.normalBias=.018;
 }
 const steel=0xc9d2d7;
 const ink=0x113c3a, pale=0xe6e6ce, teal=0x32776b, copper=0xd56a26, gold=0xffbf42, blue=0x226480, silver=0xb9c7ce;
 const materials=new Map<number,T.MeshStandardMaterial>();
 function material(c:number){
  if(!materials.has(c)){
   const [roughness,metalness]=c===steel?[.28,.86]:c===silver?[.39,.72]:
    c===copper?[.23,.8]:c===0x15344a?[.15,.42]:c===gold?[.35,.46]:[.51,.09];
   const mat=new T.MeshStandardMaterial({color:c,roughness,metalness,envMapIntensity:c===0x15344a?.36:.92});
   if(!portable&&!compact&&(c===steel||c===silver)){
    mat.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float grain=sin(vViewPosition.y*129.+.35*sin(17.*vViewPosition.x));
      roughnessFactor+=.071*grain*exp(-65.*fwidth(vViewPosition.y));`);
    };
   }
   materials.set(c,mat);
  }
  return materials.get(c)!;
 }
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,32);
 function mesh(parent:T.Object3D,geom:T.BufferGeometry,c:number,x:number,y:number,z:number){
  const m=new T.Mesh(geom,material(c));m.position.set(x,y,z);parent.add(m);return m;
 }
 function box(p:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number,r=0){
  const o=mesh(p,r?new RoundedBoxGeometry(w,h,d,2,r):cube,c,x,y,z);
  if(!r)o.scale.set(w,h,d);return o;
 }
 function cyl(p:T.Object3D,c:number,x:number,y:number,z:number,r:number,h:number){
  const o=mesh(p,tube,c,x,y,z);o.scale.set(r,h,r);return o;
 }
 function label(p:T.Object3D,text:string,x:number,y:number,z:number,w:number,h:number,color='#ffcf67'){
  const el=document.createElement('canvas');el.width=768;el.height=192;
  const ctx=el.getContext('2d')!;ctx.font='bold 158px Arial';ctx.fillStyle=color;
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,384,100,745);
  const t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
  sign.position.set(x,y,z);p.add(sign);
 }
 const shade=document.createElement('canvas');shade.width=shade.height=256;
 const cx=shade.getContext('2d')!, grad=cx.createRadialGradient(128,128,0,128,128,128);
 grad.addColorStop(0,'rgba(9,43,37,.55)');grad.addColorStop(.6,'rgba(9,43,37,.25)');grad.addColorStop(1,'rgba(9,43,37,0)');
 cx.fillStyle=grad;cx.fillRect(0,0,256,256);
 function shadow(x:number,y:number,z:number,w:number,d:number){
  if(portable)return;
  const plane=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}));
  plane.position.set(x,y,z);plane.rotation.x=-Math.PI/2;root.add(plane);
 }
 // One scene unit is one metre. Origin at the middle of the container floor.
 shadow(0,-.126,0,9.3,4.4);
 const ivory=0xeee4cc,clay=0x883b19;
 const lid=group(root,0,2.50),front=group(root,0,2.395,1.22);
 lid.name='SolarRoof';front.name='Shutter';
 const doors=[-1,1].map((side,i)=>{
  const hinge=group(root,-2.974,0,side*1.196);
  hinge.name=i?'DoorNear':'DoorFar';return hinge;
 });
 const stations=[-1.733,-1.96,.448,1.65,2.54];
 const groups=stations.map(x=>group(root,x,0,0));
 const [sort,mill,reactor,cool,oil]=groups;
 groups.forEach((g,i)=>g.name=['01_Conveyor','02_Shredder','03_Reactor','04_Condenser','05_Receiver'][i]);
 reactor.position.z=.52043;
 const tankTop=group(reactor);tankTop.name='VesselTop';
 const cadParts=['SW_Container','SW_Sidewall','SW_Roof','SW_DoorFar','SW_DoorNear','SW_LockFar','SW_LockNear','SW_Vessel','SW_Drive','SW_Cover','SW_Fittings','SW_Adapters','SW_Flanges','SW_SightGlass','SW_TieRods','SW_Port','SW_Seal'];
 const parents=[root,front,lid,doors[0],doors[1],doors[0],doors[1],reactor,tankTop,tankTop,reactor,root,root,root,root,root,root];
 const coatings=[teal,ivory,teal,ivory,ivory,silver,silver,steel,blue,steel,silver,steel,teal,0x89dece,silver,steel,ink];
 const housing:T.Mesh[]=[];
 function frame(part:T.Mesh){
  if(portable)return;
  part.material=(part.material as T.Material).clone();
  (part.material as T.Material).transparent=true;housing.push(part);
 }
 const src=new DataView(solid);
 let offset=0;
 for(const [i,name] of cadParts.entries()){
  const n=src.getUint32(offset,true),f=src.getUint32(offset+4,true);offset+=8;
  if(!n||!f||n>65535||offset+6*(n+f)>solid.byteLength)throw Error('CAD data incomplete');
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(solid,offset,n*3),v=>v*.0001),3));
  offset+=6*n;
  geo.setIndex(new T.BufferAttribute(new Uint16Array(solid,offset,3*f),1));offset+=6*f;
  const pivot=i>=7&&i<=10?reactor.position:parents[i].position;
  geo.translate(-pivot.x,-pivot.y,-pivot.z);geo.computeVertexNormals();
  const part=mesh(parents[i],geo,coatings[i],0,0,0);part.name=name;
  part.material=material(coatings[i]).clone();
  if(!portable && (coatings[i]===steel||coatings[i]===silver)){
   const finish=material(coatings[i]);
   part.material.onBeforeCompile=finish.onBeforeCompile;
   part.material.roughness+=.022*((i%3)-1);
  }part.material.side=T.DoubleSide;
  if(i===0||i>=3&&i<=6)frame(part);
  if(name==='SW_SightGlass'){
   Object.assign(part.material,{transparent:true,opacity:.32,depthWrite:false,roughness:.16});
  }
 }
 if(offset!==solid.byteLength)throw Error('Unexpected assembly revision');
 // Additional concept equipment, separate from the SolidWorks hull.
 const rear=box(root,0xb6c9bc,0,1.197,-1.099,5.86,2.392,.032);rear.name='RearLiner';frame(rear);
 box(front,ivory,0,-1.198,-.124,5.85,2.39,.025).name='FrontLiner';
 const canopy=group(lid);canopy.scale.set(.63,.67,.91);
 box(canopy,teal,0,.03,0,9.58,.1,2.64);
 for(const z of [-.95,.95])box(canopy,ink,0,.12,z,9.12,.08,.08);
 const stack=group(canopy,4.4,0,-.96);stack.name='Vent';
 cyl(stack,ink,0,.12,0,.172,.12);
 cyl(stack,silver,0,.506,0,.102,.727);
 cyl(stack,ink,0,.86,0,.135,.075);
 mesh(stack,new T.ConeGeometry(.22,.15,24),teal,0,.99,0);
 for(let j=0;j<3;j++)cyl(stack,teal,0,.21+j*.26,0,.12,.038);
 // A single reflection travels across all five panels in world coordinates.
 const lightX={value:-6};
 const cells=material(0x15344a);
 if(!portable)cells.onBeforeCompile=shader=>{
  shader.uniforms.lightX=lightX;
  shader.vertexShader='varying float panelX;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec3 panelPoint=(modelMatrix*vec4(transformed,1.)).xyz;
   panelX=panelPoint.x+.45*panelPoint.z;`);
  shader.fragmentShader='varying float panelX; uniform float lightX;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   float distanceX=abs(panelX-lightX);
   outgoingLight+=vec3(1.,.84,.58)*(.44*exp(-distanceX*6.)+.14*exp(-distanceX*1.6));
   #include <opaque_fragment>`);
 };
 for(let i=-2;i<=2;i++){
  const panel=group(canopy,i*1.71,.416,.03);panel.rotation.x=.213;
  for(const z of [-.95,.95])box(canopy,silver,i*1.71,.274-z*.1,z,.085,.25-z*.21,.085);
  panel.scale.x=.918;
  box(panel,silver,0,0,0,1.82,.095,2.44).name='PanelFrame'+i;
  const surface:T.Mesh=box(panel,0x15344a,0,.05,0,1.75,.02,2.38);
  if(!portable)surface.material=cells;
  for(let n=-2;n<=2;n++)box(panel,0x71959d,n*.35,.063,0,.012,.008,2.35);
  for(let n=-3;n<=3;n++)box(panel,0x71959d,0,.065,n*.3,1.74,.008,.013);
 }
 box(front,ivory,0,-1.18,.024,3.01,.92,.032);
 box(front,clay,0,-1.617,.042,3.01,.037,.008);
 const brand=new T.TextureLoader().load('/assets/basola_logo.png',()=>shared.refresh());
 brand.colorSpace=T.SRGBColorSpace;
 const nameplate=new T.Mesh(new T.PlaneGeometry(4.05,.984),new T.MeshBasicMaterial({map:brand,transparent:true,depthWrite:false}));
 nameplate.name='Brand';nameplate.scale.setScalar(.68);nameplate.position.set(0,-1.17,.045);front.add(nameplate);
 // The measured STEP pose puts the hopper at the front. Feed across the depth.
 sort.position.set(-1.733,0,-.58);sort.rotation.y=-Math.PI/2;sort.scale.setScalar(.55);
 mill.position.z=.899;
 cool.scale.setScalar(.643);cool.position.z=.405;
 oil.scale.setScalar(.63);oil.position.z=.53;
 for(const g of groups)shadow(g.position.x,.006,g.position.z,1.62,1.48);
 for(const y of [.22,.32,1.94])frame(box(root,silver,0,y,-.983,5.75,.028,.041));
 for(const x of [-2.57,-1.05,.14,1.19,2.55])frame(box(root,ink,x,1.13,-1.024,.062,2.26,.078));
 for(let i=0;i<25;i++){
  const stripe=box(root,0xe9aa36,-2.7+i*.22,.009,1.061,.074,.012,.054);
  stripe.rotation.y=-.44;frame(stripe);
 }
 for(const x of [-.65,.65])box(sort,teal,x,.19,0,.1,.08,1.08);
 for(let i=0;i<6;i++)cyl(sort,silver,-.74+i*.286,.78,.681,.043,.039).rotation.x=Math.PI/2;
 // Belt with individual rollers and sorted fragments.
 for(const x of [-.65,.65])for(const z of [-.5,.5])box(sort,ink,x,.4,z,.09,.8,.09);
 for(let i=0;i<10;i++)cyl(sort,silver,-.81+i*.18,.82,0,.085,1.18).rotation.x=Math.PI/2;
 for(const z of [-.62,.62])box(sort,teal,0,.8,z,1.83,.24,.1);
 // The belt, riser and drop share one continuous world-space trajectory.
 const chips=Array.from({length:14},(_,i)=>box(root,[gold,pale,0x7dc7af][i%3],0,0,0,.063,.047,.061,.009));
 chips.forEach((chip,i)=>chip.name='Chip_'+i);
 const feed=new T.CurvePath<T.Vector3>();
 const v=(z:number,y:number)=>new T.Vector3(-1.733,y,z);
 feed.add(new T.QuadraticBezierCurve3(v(-.38,.522),v(-.20,.522),v(-.20,.702)));
 feed.add(new T.LineCurve3(v(-.20,.702),v(-.20,1.36)));
 feed.add(new T.QuadraticBezierCurve3(v(-.20,1.36),v(-.20,1.58),v(.02,1.58)));
 feed.add(new T.LineCurve3(v(.02,1.58),v(.689,1.58)));
 feed.add(new T.QuadraticBezierCurve3(v(.689,1.58),v(.899,1.58),v(.899,1.37)));
 feed.add(new T.LineCurve3(v(.899,1.37),v(.899,1.17)));
 const shell=mesh(root,new T.TubeGeometry(feed,92,.074,16,false),teal,0,0,0);
 shell.material=material(teal).clone();shell.material.transparent=true;
 shell.material.opacity=.29;shell.material.depthWrite=false;shell.material.side=T.DoubleSide;
 for(const u of [0,.23,.49,.79,1]){
  const ring=mesh(root,new T.TorusGeometry(.077,.01,8,20),ink,0,0,0);
  ring.position.copy(feed.getPointAt(u));ring.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),feed.getTangentAt(u));
 }
 const feedLength=feed.getLength(), beltLength=.646, drop=.34;
 const travel=beltLength+feedLength+drop;
 // The highlighted piece is part of the actual plant, with depth testing.
 // The belt starts at z=-1.026 and connects to the tube at z=-.38.
 const materialPath={point:new T.Vector3(-1.733,.535,-.96),progress:0};
 scene.userData.materialPath=materialPath;
 const shardProfile=new T.Shape();
 [[-46,-17],[-19,-35],[10,-30],[34,-17],[29,-2],[46,17],[6,31],[-7,20],[-35,24]].forEach(([x,y],i)=>{
  if(i)shardProfile.lineTo(x/100,-y/100);else shardProfile.moveTo(x/100,-y/100);
 });
 shardProfile.closePath();
 const shardGeometry=new T.ExtrudeGeometry(shardProfile,{depth:.19,bevelEnabled:false});
 shardGeometry.center();
 const focusChip=new T.Mesh(shardGeometry,new T.MeshStandardMaterial({color:0xffac20,emissive:0xd66a05,emissiveIntensity:.65,roughness:.36,transparent:true}));
 focusChip.name='Tracked_flake';
 if(!portable)root.add(focusChip);
 const chipAxis=new T.Vector3(1,0,0);
 const axis=new T.Vector3(0,0,1);
 // The two STEP assemblies retain their internal dimensions in mm.
 // Position and scale are illustrative within the common cutaway.
 const crusher=group(mill,0,.80793,0);
 crusher.name='STEP_Shredder';crusher.rotation.y=Math.PI/2;crusher.scale.setScalar(.001);
 const radiator=group(cool,0,.608,.39);
 radiator.name='STEP_Condenser';radiator.scale.setScalar(.00598);
 const names=['Copper tubing','Fan','Fan housing','Brackets','Cutting chamber','Hopper','Rotor_0','Rotor_1','Drive','Frame','Housing','Feet','Collector'];
 const shades=[copper,0x263e48,0x52646a,silver,steel,0xd99029,steel,silver,blue,teal,0xc3d0c9,ink,0x789794];
 const imported:T.Mesh[]=[];
 const data=new DataView(parts);
 for(let o=0;o<parts.byteLength;){
  const id=data.getUint32(o,true),n=data.getUint32(o+4,true),count=data.getUint32(o+8,true)*3;o+=12;
  if(id>=names.length||n>65535||o+6*n+count*2>parts.byteLength)throw Error('Invalid CAD mesh');
  const raw=new Int16Array(parts,o,n*3);o+=n*6;
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(Float32Array.from(raw,v=>v/32),3));
  geometry.setIndex(new T.BufferAttribute(new Uint16Array(parts,o,count),1));o+=count*2;
  geometry.computeVertexNormals();
  const m=mesh(id<4?radiator:crusher,geometry,shades[id],0,0,0);
  m.name=names[id];imported[id]=m;
 }
 if(imported.filter(Boolean).length!==names.length)throw Error('Incomplete CAD mesh');
 const fan=imported[1],gears=[imported[6],imported[7]];
 fan.position.set(0,90,30);
 gears[0].position.set(55,-5,0);gears[1].position.set(-55,-5,0);
 // Thin fins and inspection door are simplified for distant views.
 for(let i=0;i<37;i++)box(radiator,silver,-81+i*4.5,90,6.6,.55,200,25);
 // Control box on the accessible side of the STEP cabinet.
 box(mill,teal,-.472,.44,.199,.35,.47,.03,.01);
 for(let i=0;i<6;i++)box(mill,ink,-.47,.53+i*.022,.216,.23,.012,.02);
 for(let i=0;i<3;i++)cyl(mill,[teal,gold,copper][i],-.55+i*.079,.35,.219,.022,.03).rotation.x=Math.PI/2;
 function tank(g:T.Group,r:number,h:number,c:number){
  cyl(g,c,0,h/2+.24,0,r,h);
  for(const y of [.26,h+.22]){
   cyl(g,ink,0,y,0,r+.065,.12);
   for(let i=0;i<12;i++)cyl(g,silver,Math.cos(i*.524)*(r+.03),y+.066,Math.sin(i*.524)*(r+.03),.033,.036);
  }
  for(const x of [-.65,.65])box(g,teal,x*r,.12,0,.15,.24,r);
 }
 // Reference vessel from Pyroplast01. Heating jacket and dial are illustrative.
 const vessel=root.getObjectByName('SW_Vessel') as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>;
 const count=portable?0:(canvas.clientWidth<500?54:108);
 const motes=new Float32Array(count*3);
 const specks=new T.BufferGeometry();
 specks.setAttribute('position',new T.BufferAttribute(motes,3).setUsage(T.DynamicDrawUsage));
 const cloud=new T.Points(specks,new T.PointsMaterial({color:0xffb239,size:canvas.clientWidth<500?2.45:3.3,sizeAttenuation:false,transparent:true,opacity:.85,depthWrite:false}));
 if(!portable){reactor.add(cloud);cloud.frustumCulled=false}
 // Schematic chains. The gaps open as the reactor reaches the cutaway.
 const bonds=new Float32Array(3*9*6);
 const chainGeo=new T.BufferGeometry();
 chainGeo.setAttribute('position',new T.BufferAttribute(bonds,3).setUsage(T.DynamicDrawUsage));
 const chains=new T.LineSegments(chainGeo,new T.LineBasicMaterial({color:0xffe6a3,transparent:true,opacity:0,depthWrite:false}));
 if(!portable){reactor.add(chains);chains.frustumCulled=false}
 const bands:T.MeshStandardMaterial[]=[];
 for(let i=0;i<5;i++){
  const band=mesh(reactor,new T.TorusGeometry(.391,.027,8,48),copper,0,.439+i*.092,0);
  band.rotation.x=Math.PI/2;band.material=material(copper).clone();bands.push(band.material as T.MeshStandardMaterial);
 }
 cyl(reactor,ink,0,.942,.388,.133,.105).rotation.x=Math.PI/2;
 cyl(reactor,pale,0,.942,.444,.111,.016).rotation.x=Math.PI/2;
 for(let i=0;i<11;i++){
  const a=-2.2+i*.44;
  box(reactor,ink,Math.sin(a)*.088,.942+Math.cos(a)*.088,.455,.008,.024,.004).rotation.z=-a;
 }
 const needle=group(reactor,0,.942,.458);needle.name='Gauge';
 box(needle,copper,0,.034,0,.014,.078,.01);
 cyl(reactor,ink,0,.942,.466,.014,.017).rotation.x=Math.PI/2;
 // Back box and supports tie the CAD unit to the illustrative process.
 box(cool,0x355d64,0,1.138,-.047,1.194,1.204,.797,.048);
 for(const side of [-1,1]){
  box(cool,silver,.526*side,.945,-.119,.09,1.84,.646);
  box(cool,ink,.526*side,.069,-.11,.212,.109,.91);
  box(cool,teal,.526*side,1.797,-.064,.108,.103,.778);
 }
 cyl(cool,steel,0,1.848,0,.15,.25);
 cyl(cool,ink,0,1.972,0,.187,.055);
 for(const h of [.608,1.684]){
  const loop=new T.CatmullRomCurve3([new T.Vector3(-1.196,h,.39),new T.Vector3(-1.243,h,.34),new T.Vector3(-1.22,h,.025),new T.Vector3(-.564,h,0)]);
  mesh(cool,new T.TubeGeometry(loop,32,.026,10,false),copper,0,0,0);
 }
 // The example assembly has no mating gaskets or tank. Add schematic seats.
 for(const x of [2.196,2.456])cyl(root,ink,x,1.36,.53,.031,.011).rotation.z=Math.PI/2;
 cyl(root,teal,2.419,.566,.778,.071,.058).rotation.x=Math.PI/2;
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3;
  cyl(root,ink,2.419+.053*Math.cos(a),.566+.053*Math.sin(a),.858,.005,.01).rotation.x=Math.PI/2;
 }
 tank(oil,.46,1.16,pale);cyl(oil,teal,0,1.54,0,.22,.28);
 for(const y of [.5,1.13])cyl(oil,silver,0,y,0,.472,.035);
 cyl(oil,steel,0,1.68,0,.222,.037);
 for(const y of [.41,1.29])box(oil,teal,0,y,.477,.264,.05,.106);
 for(const side of [-1,1])cyl(oil,silver,.113*side,.85,.51,.015,.88);
 box(oil,ink,0,.85,.46,.29,1,.06);
 const level=box(oil,gold,0,.72,.516,.158,.72,.025);
 for(let i=0;i<6;i++)box(oil,silver,.102,.48+i*.14,.525,.1,.016,.02);
 // Sample outlet with a handwheel and inspection window.
 const valve=group(oil,.32,.387,.58);
 cyl(valve,silver,0,0,-.24,.058,.47).rotation.x=Math.PI/2;
 mesh(valve,new T.TorusGeometry(.124,.021,8,24),copper,0,0,0);
 for(const a of [0,Math.PI/3,Math.PI*2/3])box(valve,copper,0,0,0,.23,.022,.022).rotation.z=a;
 // Sampling spout, downstream of the handwheel.
 cyl(valve,silver,0,0,.145,.052,.29).rotation.x=Math.PI/2;
 cyl(valve,silver,0,-.097,.29,.052,.24);
 cyl(valve,copper,0,-.205,.29,.067,.042);
 const spout=cyl(valve,ink,0,-.23,.29,.042,.012);
 const tap=new T.Object3D();tap.position.y=-.5;spout.add(tap);
 scene.userData.tap=tap;
 box(cool,teal,0,.424,.29,1.12,.166,.099,.02);
 label(cool,'04',0,.424,.346,.225,.124);
 label(oil,'05',0,.19,.56,.27,.14,'#153f39');
 const tracks:{path:T.CatmullRomCurve3,bead:T.Mesh,index:number}[]=[];
 function pipe(index:number,c:number,coords:number[][],radius=.09){
  const path=new T.CatmullRomCurve3(coords.map(([x,y,z])=>new T.Vector3(x,y,z)));
  const pipeWall=mesh(root,new T.TubeGeometry(path,88,radius,16,false),c,0,0,0);
  pipeWall.material=material(c).clone();pipeWall.material.transparent=true;pipeWall.material.opacity=.62;pipeWall.material.depthWrite=false;
  const bead=mesh(root,new T.SphereGeometry(radius*.68,14,10),gold,0,0,0);
  for(const f of [.08,.92]){
   const collar=mesh(root,new T.TorusGeometry(radius+.006,.014,8,20),ink,0,0,0);
   collar.position.copy(path.getPointAt(f));
   collar.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),path.getTangentAt(f));
  }
  bead.name='Stream_'+tracks.length;
  tracks.push({path,bead,index});
 }
 pipe(1,silver,[[-1.28,.462,.866],[-1.11,.47,.86],[-.918,.78,.765],[-.63,1.27,.57],[-.28,1.43,.52],[.081,1.39,.52],[.186,1.09,.52]],.071);
 pipe(2,copper,[[.68,1.085,.52],[.68,1.606,.52],[.856,1.79,.52],[1.468,1.79,.405],[1.65,1.61,.405],[1.65,1.264,.405]],.056);
 pipe(3,teal,[[1.98,.504,.405],[2.085,.54,.42],[2.098,1.242,.526],[2.11,1.325,.53],[2.16,1.36,.53],[2.191,1.36,.53],[2.326,1.36,.53],[2.453,1.36,.53],[2.49,1.36,.53],[2.534,1.331,.53],[2.54,1.24,.53],[2.54,1.044,.53]],.014);
 for(const [x,y] of [[2.097,1.18],[2.54,1.14]])cyl(root,silver,x,y,.53,.028,.052);
 cyl(root,teal,2.096,.92,.491,.024,.044);
 const levelTube=cyl(root,gold,2.326,1.36,.53,.009,.118);
 levelTube.rotation.z=-Math.PI/2;levelTube.name='Condensate';
 pipe(3,copper,[[1.95,.97,.586],[2.085,.897,.922],[2.08,.245,.986],[1.879,.158,1.01],[.611,.158,1.01],[.46,.234,.925],[.45,.366,.809]],.031);
 gears.forEach((g,i)=>g.name='Rotor_'+i);
 level.name='Level';
 // Draw repeated fasteners, ribs and slats in batches. The portable
 // exchange file retains separately editable meshes and station groups.
 if(!portable){
  const moving=new Set<T.Object3D>([...chips,levelTube,level,fan,...gears,...tracks.map(t=>t.bead)]);
  const batch=(parent:T.Object3D)=>{
   const buckets=new Map<string,T.Mesh[]>();
   for(const obj of parent.children){
    if(obj instanceof T.Group)batch(obj);
    if(!(obj instanceof T.Mesh)||moving.has(obj)||obj.material.transparent)continue;
    const id=obj.geometry.uuid+obj.material.uuid;
    if(!buckets.has(id))buckets.set(id,[]);
    buckets.get(id)!.push(obj);
   }
   for(const list of buckets.values()){
    if(list.length<3)continue;
    const inst=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);
    list.forEach((o,i)=>{o.updateMatrix();inst.setMatrixAt(i,o.matrix);parent.remove(o)});
    inst.computeBoundingSphere();parent.add(inst);
   }
  };
  batch(root);
  root.traverse(m=>{
   if(m instanceof T.Mesh&&!m.material.transparent&&!moving.has(m)){
    m.receiveShadow=true;m.castShadow=true;
   }
  });
 }
 let ratio=2;
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  ratio=w/h;shared.refresh();
 }
 resize();
 if(!portable){
  // Generate only large construction edges. Keep local parent transforms and
  // put lines on a separate layer so the production meshes need no new shaders.
  const pen=new T.LineBasicMaterial({color:0x1e5d58,transparent:true,opacity:.77,depthWrite:false});
  for(const name of ['SW_Container','SW_Sidewall','SW_Roof','SW_DoorFar','SW_DoorNear','SW_Vessel',...[-2,-1,0,1,2].map(n=>'PanelFrame'+n)]){
   const part=root.getObjectByName(name) as T.Mesh;
   if(!part)continue;
   const line=new T.LineSegments(new T.EdgesGeometry(part.geometry,32),pen);
   line.layers.set(1);part.add(line);
  }
  scene.userData.drawing=true;
 }
 const smooth=(x:number)=>T.MathUtils.smoothstep(x,0,1);
 const frames=[
  // progress, target x, target y, width, yaw, elevation
  [0,0,1.34,8.35,-.53,.39],[.084,-.87,1.16,7.9,-.94,.18],[.121,-1.34,.99,6.62,-1.05,.22],
  [.164,-1.72,.64,3.55,-.565,.99],[.206,-1.73,.63,2.81,-.43,.88],
  [.262,-1.71,1.05,2.65,-.32,.52],[.322,-1.62,.95,3.12,-.19,.47],
  [.41,-.49,1.03,4.9,.27,.39],[.5,.25,.79,3.22,.38,.285],
  [.6,1.08,1.17,3.48,.055,.34],[.69,1.56,.81,2.74,-.21,.257],
  [.775,2.31,1.32,1.19,-.12,.14],
  [.855,2.39,.86,2.67,-.22,.2],[.93,1.54,.9,4.52,-.19,.21],
  [1,.06,1.12,8.12,-.21,.23]
 ];
 // Monotone cubic motion. Adjacent keyframes share velocity, including
 // when the user reverses direction. Keep the end poses stationary.
 const slopes=frames.map((row,j)=>row.map((v,i)=>{
  if(!j||j===frames.length-1)return 0;
  const prev=frames[j-1],next=frames[j+1];
  const l=(v-prev[i])/(row[0]-prev[0]),r=(next[i]-v)/(next[0]-row[0]);
  return l*r>0?2*l*r/(l+r):0;
 }));
 const pose=new Float64Array(6);
 function draw(p:number,step:number,turn:number,time:number){
  const j=Math.max(1,frames.findIndex(f=>f[0]>=p));
  const a=frames[j-1],b=frames[j],h=b[0]-a[0],t=(p-a[0])/h;
  for(let i=1;i<6;i++)pose[i]=a[i]+(b[i]-a[i])*smooth(t)+h*t*(1-t)*((1-t)*slopes[j-1][i]-t*slopes[j][i]);
  const [,x,y,w,angle,elev]=pose;
  const detail=smooth((p-.685)/.09)*(1-smooth((p-.775)/.091));
  const liquid=smooth((p-.695)/.089);
  levelTube.scale.y=.118*Math.max(.001,liquid);levelTube.position.x=2.267+.059*liquid;
  // Keep the sample valve visible until the camera leaves the plant.
  const close=0;
  const opacity=1-smooth((p-.137)/.065)*(1-smooth((p-.874)/.116));
  for(const part of housing){
   part.visible=opacity>.001;
   (part.material as T.Material).opacity=opacity;
  }
  lightX.value=scene.position.x-3.8+7.6*(smooth(p/.13)-close);
  const opening=smooth(p/.08);
  const reveal=smooth((p-.119)/.062);
  for(let i=0;i<2;i++)doors[i].rotation.y=(i?1:-1)*opening*1.47;
  front.scale.y=Math.max(.001,1-opening);front.visible=opening<.999;
  nameplate.material.opacity=1-smooth(opening/.22);
  needle.rotation.z=.87-1.6*smooth((p-.33)/.23)+.59*smooth((p-.64)/.2);
  const heat=smooth((p-.32)/.17)*(1-smooth((p-.55)/.2));
  if(!portable){
   const cutaway=heat*(1-smooth((p-.52)/.12));
   const active=cutaway>.005;
   const split=smooth((p-.432)/.10);
   const lift=smooth((p-.342)/.12)*(1-smooth((p-.505)/.09));
   tankTop.position.y=.225*lift;
   const lifted=Math.round(12*lift);
   if(scene.userData.lift!==lifted){scene.userData.lift=lifted;scene.userData.relight=true}
   sun.color.setRGB(1,.795+.06*(scene.userData.sun17||0)-.1*heat,.56-.12*heat);
   rim.color.setRGB(.55+.35*heat,.79-.17*heat,1-.48*heat);
   cloud.visible=chains.visible=active;
   if(vessel.material.transparent!==active){
    vessel.material.transparent=active;vessel.material.depthWrite=!active;
    vessel.material.needsUpdate=true;
    vessel.castShadow=!active;scene.userData.relight=true;
   }
   vessel.material.opacity=1-.86*cutaway;
   sun.intensity=2.65-.67*cutaway;
   rim.intensity=1.12+.78*smooth((p-.54)/.15)*(1-smooth((p-.8)/.12));
   if(active){
    cloud.material.opacity=cutaway*(.28+.64*split);
    chains.material.opacity=cutaway*(1-.75*split);
    for(let i=0;i<27;i++){
     const row=Math.floor(i/9),j=i%9;
     for(let q=0;q<2;q++){
      const n=j+q,o=i*6+q*3,branch=Math.floor(j/3)-1;
      bonds[o]=(n-4.5)*.043+branch*.034*split;
      bonds[o+1]=.47+row*.16+.055*(n%2)+.04*Math.sin(time+n*.47+row)+.045*branch*split;
      bonds[o+2]=.168+.038*Math.cos(n*.5+time);
     }
    }
    chainGeo.attributes.position.needsUpdate=true;
    for(let i=0;i<count;i++){
     const v=(i*.618034+time*.21+p*1.68)%1;
     const r=.084+.216*(.5+.5*Math.sin(i*28.3+v*1.8));
     const angle=i*2.39996+time*.55+v*3.1;
     motes[3*i]=Math.cos(angle)*r;
     motes[3*i+1]=.367+v*.641;
     motes[3*i+2]=Math.sin(angle)*r;
    }
    specks.attributes.position.needsUpdate=true;
   }
  }
  bands.forEach((b,i)=>{b.emissive.setHex(0xf8560c);b.emissiveIntensity=heat*(.56+.12*Math.cos(time*2-i))});
  lid.position.y=2.5+reveal*3.1;
  lid.visible=reveal<.999;
  const phase=Math.round(opening*(compact?10:24))+Math.round(reveal*(compact?12:28));
  if(scene.userData.phase!==phase){scene.userData.phase=phase;scene.userData.relight=true}
  const width=Math.max(w,ratio*(4.42-1.95*smooth((p-.06)/.19)*(1-close)-1.79*detail));
  const track=smooth((p-.079)/.091)*(1-smooth((p-.32)/.09));
  const feedTime=smooth((p-.167)/.164);
  const dFeed=feedTime*(.58+feedLength+drop)-.58;
  const point=materialPath.point;
  materialPath.progress=p;
  if(p<.167&&!portable){
   // The end doors hinge at x=-2.974. Cross the opening only once both are clear.
   const entry=smooth((p-.076)/.091);
   point.set(-3.68+1.947*entry,1.24-.705*entry,-.24-.72*entry);
   focusChip.rotation.set(-Math.PI/2+.63*(1-entry),0,.87*(1-entry));
  }else if(dFeed<0){
   point.set(-1.733,.535-.013*smooth(feedTime*7),-.38+dFeed);
   focusChip.rotation.set(-Math.PI/2,0,0);
  }else if(dFeed<=feedLength){
   const u=dFeed/feedLength;
   point.copy(feed.getPointAt(u));
   focusChip.quaternion.setFromUnitVectors(axis,feed.getTangentAt(u));
   focusChip.rotateX(-Math.PI/2);
  }else{
   point.set(-1.733,1.17-(dFeed-feedLength),.899);
   focusChip.rotation.set(0,0,0);
  }
  focusChip.visible=!portable&&p>.089&&p<.331;
  if(focusChip.visible){
   focusChip.position.copy(point);
   focusChip.material.opacity=smooth((p-.089)/.019)*(1-smooth((p-.314)/.017));
   const inside=smooth((dFeed+.28)/.25);
   focusChip.scale.setScalar(.158-.045*inside);
   focusChip.scale.z*=1+1.15*inside;
  }
  // Let the warm fragment show through the tube without drawing through walls.
  shell.material.opacity=.29-.16*smooth((p-.185)/.032)*(1-smooth((p-.30)/.04));
  const framing=width*(1-.23*track);
  Object.assign(shared.pose,{x,y:y+track*.36*(point.y-y),z:.53*detail+track*.64*point.z,width:framing,angle:angle+turn,elev});
  chips.forEach((chip,i)=>{
   const distance=(i*travel/chips.length+time*.83)%travel;
   const d=distance-beltLength;
   chip.visible=!focusChip.visible||Math.abs(d-dFeed)>.135;
   if(d<0){
    chip.position.set(-1.733+.147*Math.sin(i*12)*T.MathUtils.smoothstep(-d,0,.48),.522,-1.026+distance);
    chip.quaternion.identity();
   }else if(d<=feedLength){
    const u=d/feedLength;
    chip.position.copy(feed.getPointAt(u));
    chip.quaternion.setFromUnitVectors(axis,feed.getTangentAt(u));
   }else{
    chip.position.set(-1.733,1.17-(d-feedLength),.899);
    chip.quaternion.setFromAxisAngle(chipAxis,Math.PI/2);
   }
   chip.scale.setScalar(Math.min(T.MathUtils.smoothstep(distance,0,.12),T.MathUtils.smoothstep(travel-distance,0,.15)));
  });
  fan.rotation.z=-time*2.85;
  gears.forEach((g,i)=>g.rotation.z=(i?-1:1)*time*1.22);
  tracks.forEach(({path,bead,index})=>{bead.visible=step===index && (bead.name!=='Stream_2'||detail<.05);bead.position.copy(path.getPointAt((time*.53)%1))});
  level.scale.y=.25+.75*smooth((p-.68)/.25);level.position.y=.39+.36*level.scale.y;
 }
 return {resize,draw,refresh:shared.refresh,onFrame:shared.onFrame,root,lid,front,brand};
}
