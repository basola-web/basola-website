import * as T from 'three';
// Small linear HDR map. Sky, ground, warm key and broad cool opening.
// Three prefilters the map once so each surface can sample its roughness.
export function daylight(){
 const w=256,h=128,data=new Uint16Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const a=(x/w-.5)*Math.PI*2,b=(y/h-.5)*Math.PI;
  const up=Math.sin(b),east=Math.cos(a)*Math.cos(b),south=Math.sin(a)*Math.cos(b);
  const k=T.MathUtils.smoothstep(up,-.08,.38);
  const beam=Math.pow(Math.max(0,-.55*east+.58*up+.60*south),84)*11;
  const soft=Math.pow(Math.max(0,.91*east+.36*up-.20*south),16)*3;
  const band=3*Math.exp(-900*(east+.24)**2)*Math.max(0,1-up*up);
  const rgb=[.17+k*.44+beam+soft*.63+band,.16+k*.65+beam*.78+soft*.83+band,.13+k*.91+beam*.48+soft+band,1];
  for(let i=0;i<4;i++)data[(y*w+x)*4+i]=T.DataUtils.toHalfFloat(rgb[i]);
 }
 const env=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType);
 env.mapping=T.EquirectangularReflectionMapping;
 env.magFilter=env.minFilter=T.LinearFilter;
 env.needsUpdate=true;return env;
}
