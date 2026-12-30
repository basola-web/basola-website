"""Rebuild the GLB with Node 24, Python Playwright and a local Chromium."""
import os,base64,json,struct,subprocess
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
 binary=p.evaluate("""async()=>{
  const T=await import('three');
  const {assemble}=await import('/plant.js');
  const {GLTFExporter}=await import('/examples/jsm/exporters/GLTFExporter.js');
  const shared={plant:new T.Group(),pose:{},refresh(){},onFrame(){}};
  const m=assemble({clientWidth:960,clientHeight:480},shared,await (await fetch('/parts.bin')).arrayBuffer(),await (await fetch('/solid.bin')).arrayBuffer(),true);
  for(let i=0;!m.brand.image&&i<80;i++)await new Promise(r=>setTimeout(r,30));
  if(!m.brand.image)throw Error('Missing artwork');
  const tracks=[];
  const names=['SolarRoof','Shutter','DoorNear','DoorFar','Gauge','Condensate','Rotor_0','Rotor_1','Fan','Level',...Array.from({length:14},(_,i)=>'Chip_'+i)];
  const items=names.map(n=>m.root.getObjectByName(n));
  const times=[],poses=items.map(()=>({position:[],quaternion:[],scale:[]}));
  for(let i=0;i<=300;i++){
   let t=i/25; times.push(t);
   const v=t/12;
   m.draw(v,Math.min(4,Math.floor(v*5)),0,t);
   m.lid.position.y=2.5+(m.lid.position.y-2.5)*.283;
   items.forEach((o,j)=>{for(const key of Object.keys(poses[j]))poses[j][key].push(...o[key].toArray())});
  }
  poses.forEach((pose,i)=>{
   for(const [key,values] of Object.entries(pose)){
    const size=key==='quaternion'?4:3;
    if(!values.some((v,j)=>Math.abs(values[j%size]-v)>1e-6))continue;
    const Type=size===4?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
    tracks.push(new Type(names[i]+'.'+key,times,values));
   }
  });
  m.draw(.52,2,0,6);m.lid.position.y=3.38;m.lid.visible=m.front.visible=true;
  m.front.scale.y=.001;m.root.getObjectByName('Brand').material.opacity=1;
  for(let i=0;i<4;i++)m.root.getObjectByName('Stream_'+i).removeFromParent();
  m.root.userData={description:'BASOLA | Concept illustration. Proportions are illustrative.'};
  const clip=new T.AnimationClip('BASOLA',12,tracks);
  const buffer=await new GLTFExporter().parseAsync(m.root,{binary:true,animations:[clip],onlyVisible:false,maxTextureSize:1024});
  return await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(new Blob([buffer]))});
 }""")
 b.close()
data=base64.b64decode(binary)
assert data[:4]==b'glTF' and struct.unpack_from('<I',data,8)[0]==len(data)
j=json.loads(data[20:20+struct.unpack_from('<I',data,12)[0]])
assert len(j['animations']) and len(j['meshes'])>50
print(len(data),'bytes',len(j['meshes']),'meshes',len(j['animations'][0]['channels']),'tracks')
Path('public/models').mkdir(exist_ok=True)
Path('public/models/BASOLA-Anlage.glb').write_bytes(data)
