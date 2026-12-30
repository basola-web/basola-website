import * as T from 'three';

// Open-sided Pacific launch based on IMG_3499. One draw call for hull and fittings.
export function fishingBoat(){
 const pos:number[]=[],col:number[]=[];
 type V=[number,number,number];
 const c=new T.Color();
 function tri(a:V,b:V,d:V,tint:number,gain=1){
  pos.push(...a,...b,...d);c.setHex(tint).multiplyScalar(gain);
  for(let i=0;i<3;i++)col.push(c.r,c.g,c.b);
 }
 function quad(a:V,b:V,d:V,e:V,tint:number,gain=1){
  tri(a,b,d,tint,gain);tri(a,d,e,tint,gain*.94);
 }
 function box(x:number,y:number,z:number,w:number,h:number,d:number,tint:number){
  const l=x-w/2,r=x+w/2,f=z+d/2,b=z-d/2,u=y+h;
  quad([l,y,f],[r,y,f],[r,u,f],[l,u,f],tint,.72);
  quad([l,y,b],[r,y,b],[r,u,b],[l,u,b],tint,.68);
  quad([l,u,b],[r,u,b],[r,u,f],[l,u,f],tint,1.3);
  for(const a of [l,r])quad([a,y,b],[a,y,f],[a,u,f],[a,u,b],tint,a===r?1:.6);
 }
 const blue=0x1870a4,red=0xb44b29,cream=0xffecc9,dark=0x122431;
 function hull(t:number,s:number,h:number):V{
  const w=(.192+.03*Math.sin(t*3.1))*(1-Math.pow(t,4.7));
  return [-.92+t*1.94+(h-.5)*.084*Math.pow(t,3),-.068+.211*h+.128*t**5,s*w*(.56+.44*h)];
 }
 for(let i=0;i<24;i++){
  const t=i/24,u=(i+1)/24;
  for(const s of [-1,1]){
   let bottom=0;
   for(const [h,tint] of [[.28,dark],[.62,blue],[.76,cream],[.95,blue],[1,red]]){
    quad(hull(t,s,bottom),hull(t,s,h),hull(u,s,h),hull(u,s,bottom),tint,.6+.5*t);
    bottom=h;
   }
  }
  quad(hull(t,1,.46),hull(t,-1,.46),hull(u,-1,.46),hull(u,1,.46),0x22688b);
  if(i>=17)quad(hull(t,1,.96),hull(t,-1,.96),hull(u,-1,.96),hull(u,1,.96),blue);
 }
 box(-.91,.013,0,.03,.13,.376,blue);
 for(let i=0;i<5;i++)box(-.75+i*.264,.104,0,.091,.022,.359,0x4c9aba);
 for(const x of [-.67,-.22,.215])for(const s of [-1,1])box(x,.12,s*.176,.013,.355,.013,0x93a2a3);
 for(let i=0;i<16;i++){
  const a=-.75+i*.065,b=a+.065;
  const edge=(x:number,s:number):V=>[x,.469+.006*Math.cos((x+.67)*14),s*.206];
  for(const s of [-1,1]){
   quad(edge(a,s),[a,.519,0],[b,.519,0],edge(b,s),0x1851ab,1+.12*Math.sin(i));
   quad(edge(a,s),edge(b,s),[b,.44,s*.207],[a,.44,s*.207],cream);
  }
 }
 box(-.984,-.06,0,.077,.24,.084,dark);
 box(-.986,.12,0,.143,.117,.13,0x223342);
 box(-.986,.171,0,.145,.024,.135,red);
 box(.408,.183,0,.08,.056,.21,0xc99454);
 for(const x of [-.59,.05])box(x,.068,.207,.062,.105,.038,0x162028);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
 const boat=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
 boat.name='Lancha'; return boat;
}
