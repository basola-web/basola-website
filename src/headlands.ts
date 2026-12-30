import * as T from 'three';

// Three depth planes cut out in the fragment shader. Each plane also extends
// below sea level, so its reflection follows the same camera as the tree line.
export function headlands(parent:T.Group,clock:{value:number},compact:boolean,refresh:()=>void){
 const loader=new T.TextureLoader();
 const layer=new T.Group();parent.add(layer);
 function bank(id:number,x:number,z:number,w:number,h:number,first:number,last:number,base:number,top:number,fog:number){
  const tex=loader.load('/assets/bank-'+id+(compact?'-sm':'')+'.webp',()=>{photo.visible=true;refresh()},undefined,()=>{photo.visible=false});
  const photo=new T.Mesh(new T.PlaneGeometry(w,2*h,compact?12:28,4),new T.ShaderMaterial({
   uniforms:{clock,bankMap:{value:tex},region:{value:new T.Vector4(first,last,base,top)},fogMix:{value:fog},mode:{value:id}},
   vertexShader:`varying vec2 v;uniform float clock;
    void main(){
     v=uv;
     vec3 p=position;
     p.z+=.38*sin(uv.x*8.);
     p.x+=.018*sin(p.x*3.+clock)*abs(uv.y-.5);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
   fragmentShader:`varying vec2 v;uniform float clock,fogMix,mode;
    uniform sampler2D bankMap;uniform vec4 region;
    void main(){
     float y=abs(2.*v.y-1.),x=v.x;
     float mirror=1.-step(.5,v.y);
     float wave=sin(y*103.+clock*1.58+x*12.)+.56*sin(y*191.-clock+x*27.);
     x+=mirror*.011*wave*smoothstep(.0,.11,y);
     vec2 st=vec2(mix(region.x,region.y,x),1.-mix(region.z,region.w,y));
     vec3 c=texture2D(bankMap,st).rgb;
     float blue=c.b-max(c.r,c.g);
     float l=dot(c,vec3(.27,.58,.15));
     // Key out the daylight sky while retaining darker coastal shade.
     if(mode!=30. && ((blue>.017&&c.b>.39) || (l>.57&&c.b>c.r-.055&&c.b>c.g-.055)))discard;
     if(mode==25. && st.x>.43 && y>.27 && l>.42)discard;
     if(mode==34. && st.x<.132-.031*cos(y*5.)+.006*sin(83.*y)+.012*sin(16.*y)+.015*(l-.21))discard;
     if(mode==30.){
      // A sloping headland rather than a stretched tree line across the bay.
      float slope=1.-smoothstep(.59,1.,x);
      float ridge=.60+.075*sin(x*24.)+.024*sin(x*83.)+.015*sin(x*273.);
      if(y>slope*ridge || x>.994)discard;
      l=clamp(l,.065,.285);
      c=min(c,vec3(.31));
     }
     float rim=pow(max(0.,c.g-c.b),.76);
     vec3 tint=mix(vec3(.018,.064,.071),vec3(.41,.44,.28),l);
     tint+=vec3(.32,.23,.09)*rim+vec3(.29,.13,.06)*l*l;
     tint=mix(tint,vec3(.37,.438,.484),fogMix);
     tint*=1.-mirror*(.32+.1*wave);
     gl_FragColor=vec4(tint,1.);
    }`
  }));
  photo.position.set(x,0,z);photo.visible=false;layer.add(photo);
 }
 bank(30,-5.95,-13.,13.45,2.64,.005,.998,.636,.342,.57);
 bank(25,-8.56,-6.8,13.4,6.45,.002,.593,.666,.085,.094);
 bank(34,9.12,-2.36,13.24,5.32,.082,.996,.659,.16,.038);
 return layer;
}
