"""Check camera continuity with the same local setup as tools/export.py."""
import os,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
source=subprocess.check_output(['node','--input-type=module','-e',"""
import {stripTypeScriptTypes} from 'node:module';
import {readFileSync} from 'node:fs';
const source=readFileSync('src/machine.ts','utf8').replace("import {world} from './world';","const world=()=>{throw Error('Use assemble')};");
console.log(stripTypeScriptTypes(source));
"""],text=True)
def route(r):
 name=r.request.url.split('http://localhost/')[1]
 if name=='':return r.fulfill(content_type='text/html',body='<script type="importmap">{"imports":{"three":"/build/three.module.js","three/":"/"}}</script>')
 if name in ['parts.bin','solid.bin']:return r.fulfill(path='public/models/'+name,content_type='application/octet-stream')
 if name=='plant.js':return r.fulfill(content_type='text/javascript',body=source)
 if name=='assets/basola_logo.png':return r.fulfill(path='public/'+name)
 path=Path('node_modules/three',name)
 if '..' in path.parts or not path.is_file():return r.abort()
 r.fulfill(path=str(path),content_type='text/javascript')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'])
 p=b.new_page()
 p.route('**/*',route)
 p.goto('http://localhost/')
 camera_samples=p.evaluate("""async()=>{
  const T=await import('three');
  const {assemble}=await import('/plant.js');
  const {GLTFExporter}=await import('/examples/jsm/exporters/GLTFExporter.js');
  const shared={plant:new T.Group(),pose:{},refresh(){},onFrame(){}};
  const m=assemble({clientWidth:960,clientHeight:480},shared,await (await fetch('/parts.bin')).arrayBuffer(),await (await fetch('/solid.bin')).arrayBuffer(),true);
  for(let i=0;!m.brand.image&&i<80;i++)await new Promise(r=>setTimeout(r,30));
  if(!m.brand.image)throw Error('Missing artwork');

  const point=new T.Vector3(2.326,1.36,.53);
  const lens=new T.OrthographicCamera(-1,1,1,-1,.01,150);
  const rows=[];
  for(const [w,h] of [[300,150],[372,187],[769,391],[620,230]]){
   const mock={plant:new T.Group(),pose:{},refresh(){},onFrame(){}};
   const rig=assemble({clientWidth:w,clientHeight:h},mock,await (await fetch('/parts.bin')).arrayBuffer(),await (await fetch('/solid.bin')).arrayBuffer(),false);
   const coords=[];
   let max=0,previous=0;
   for(let i=0;i<=1000;i++){
    const p=i/1000;
    rig.draw(p,Math.min(4,Math.floor(p*5)),0,10*p);
    const {x,y,z,angle,elev,width}=mock.pose;
    if(![x,y,z,angle,elev,width].every(Number.isFinite)||width<1)throw Error('Invalid pose');
    coords.push(JSON.stringify(mock.pose));
    if(i>0)max=Math.max(max,Math.abs(Math.log(width/previous)));
    previous=width;
    if(i>=164 && i<=330){
      lens.position.set(x+18*Math.sin(angle),y+18*Math.tan(elev),z+18*Math.cos(angle));
      lens.lookAt(x,y,z);
      lens.left=-width/2;lens.right=width/2;lens.top=width*h/(2*w);lens.bottom=-lens.top;
      lens.updateProjectionMatrix();lens.updateMatrixWorld();
      const tracked=mock.plant.getObjectByName('Tracked_flake');
      const marker=mock.plant.userData.materialPath.point;
      if(i>164 && tracked.position.distanceTo(marker)>1e-6)throw Error('Chip lost its path');
      const center=marker.clone().project(lens);
      if(Math.max(Math.abs(center.x),Math.abs(center.y))>.94)throw Error('Feed outside viewport at '+p+' '+center.toArray());
    }
    if(i===775){
      lens.position.set(x+18*Math.sin(angle),y+18*Math.tan(elev),z+18*Math.cos(angle));
      lens.lookAt(x,y,z);
      lens.left=-width/2;lens.right=width/2;lens.top=width*h/(2*w);lens.bottom=-lens.top;
      lens.updateProjectionMatrix();lens.updateMatrixWorld();
      const c=point.clone().project(lens);
      if(Math.abs(c.x)>.15||Math.abs(c.y)>.25)throw Error('Port outside frame');
    }
   }
   for(let i=1000;i>=0;i--){
    rig.draw(i/1000,Math.min(4,Math.floor(i/200)),0,0);
    if(JSON.stringify(mock.pose)!==coords[i])throw Error('Scroll hysteresis');
   }
   if(max>.03)throw Error('Abrupt zoom '+max);
   rows.push([w,h,max]);
  }
  return rows;
 }""")
 b.close()
print("Forward and reverse, maximum logarithmic zoom increment at 0.1% scroll",camera_samples)
