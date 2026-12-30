"""Run from the root after npm run build. No messages are sent."""
import os, threading
from functools import partial
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
ThreadingHTTPServer.request_queue_size=128
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
root='http://127.0.0.1:'+str(server.server_port)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 errors=[]
 p=b.new_page(viewport=dict(width=1024,height=768))
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
 p.set_default_timeout(45000)
 p.goto(root+'/fr/')
 p.wait_for_selector('#pacific')
 assert p.locator('canvas').count()==1
 def sample(view):
  p.wait_for_function("v=>document.querySelector('#pacific').dataset.view===v",arg=view)
  stats=p.evaluate("""async v=>{
   const cv=document.querySelector('#pacific'),gl=cv.getContext('webgl2');
   const dpr=cv.width/innerWidth;
   const node=document.querySelector(v==='coast'?'.voice':v==='planet'?'.planet':'.spatial');
   const r=node.getBoundingClientRect();
   const w=cv.width,h=cv.height;
   const buf=new Uint8Array(w*h*4);
   window.dispatchEvent(new Event('resize'));
   return new Promise(resolve=>requestAnimationFrame(()=>{
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,buf);
    let sea=0,inside=0;
    for(let i=3;i<buf.length;i+=4)if(buf[i]>12){
     const x=Math.floor(i/4)%w/dpr,y=innerHeight-Math.floor(i/4/w)/dpr;
     if(y>innerHeight*.87)sea++;
     else if(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)inside++;
    }
    resolve({sea,inside,err:gl.getError(),view:cv.dataset.view})
   }))
  }""",view)
  print(view,stats,flush=True)
  assert stats['sea']>500 and stats['err']==0
  if view!='sea':assert stats['inside']>1000
 p.mouse.move(240,742)
 sample('sea')
 p.evaluate("window.scrollTo({top:innerHeight*.71,behavior:'instant'})")
 sample('planet')
 def inlet(progress):
  p.evaluate("""f=>{const r=document.querySelector('.coastScene').getBoundingClientRect();
    scrollTo({top:scrollY+r.top+f*(r.height-document.querySelector('.voice').offsetHeight),behavior:'instant'})}""",progress)
  p.wait_for_function("document.querySelector('.coastScene.inlet') && getComputedStyle(document.querySelector('.shore')).opacity==='0'")
  sample('coast')
  assert p.evaluate("getComputedStyle(document.querySelector('.voice')).backgroundColor==='rgba(0, 0, 0, 0)'")
 inlet(.65)
 p.evaluate("document.querySelector('#idee').scrollIntoView({behavior:'instant'})")
 p.wait_for_selector('.spatial:visible')
 sample('plant')
 p.evaluate("document.querySelector('#team').scrollIntoView({behavior:'instant'})")
 sample('sea')
 assert p.locator('html').get_attribute('lang')=='fr'
 p.set_viewport_size(dict(width=390,height=844))
 p.wait_for_timeout(1200)
 inlet(.72)
 p.mouse.click(154,702)
 inlet(.6)
 p.evaluate("document.querySelector('#idee').scrollIntoView({behavior:'instant'})")
 sample('plant')
 assert not errors,errors
 b.close()
server.shutdown()
