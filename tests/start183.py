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
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'] if not os.getenv('GL16') else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 errors=[]
 for w,h in [(390,844),(1366,768)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.65)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.add_init_script("""window.trace183=[];let end=0;
   addEventListener('basola-arrived',()=>{end=performance.now()});
   function trace(){
    const el=s=>document.querySelector(s),box=s=>el(s)?.getBoundingClientRect();
    let t=performance.now(), a=box('h1'),v=box('.hero'),f=box('.footline');
    if(a&&v&&f)trace183.push([Math.round(t),end?Math.round(t-end):null,scrollY,v.height,a.x,a.y,a.width,a.height,f.top,!!el('.directed'),!!el('.iris'),!!el('.hasFrame181'),!!el('#pacific'),getComputedStyle(el('h1')).opacity]);
    if(!end||t<end+4200)requestAnimationFrame(trace);
   }requestAnimationFrame(trace)""")
  p.goto(root)
  p.wait_for_function('trace183.at(-1)?.[1]>4000',timeout=45000)
  data=p.evaluate("trace183")
  reveal=next(row[0]-row[1] for row in data if row[1]!=None)
  samples=[row for row in data if row[0]>=reveal-200]
  drift=[max(a[i] for a in samples)-min(a[i] for a in samples) for i in range(2,9)]
  print('Layout drift (px)',w,drift,flush=True)
  assert max(drift)<1,drift
  assert p.evaluate("!!document.querySelector('.directed') && !document.documentElement.dataset.arrival")
  if os.getenv('GL16'):p.wait_for_selector('#pacific[data-view]',timeout=45000)
  if os.getenv('SNAPS'):p.screenshot(path='/tmp/shot183'+str(w)+'.jpg')
  prev=None
  for a in data:
   if not prev or a[2:]!=prev[2:] or a[0]-prev[0]>90: print(w,a,'dt',a[0]-prev[0] if prev else 0,flush=True)
   prev=a
  p.close()
 b.close()
 assert not errors,errors
server.shutdown()
