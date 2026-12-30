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
 for w,h,path in [(390,844,'/'),(1366,768,'/'),(320,568,'/fr/'),(844,390,'/es/'),(1024,768,'/en/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.67)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.add_init_script("""window.frameAtReveal=null;
  addEventListener('basola-arrived',()=>{let v=document.querySelector('.hero video');window.frameAtReveal=[v.currentTime,v.paused,v.readyState,v.className]})""")
  p.goto(root+path)
  p.wait_for_function('!!frameAtReveal')
  print(w,p.evaluate('frameAtReveal'),flush=True)
  p.wait_for_function("document.querySelector('.hero video').currentTime>0")
  p.evaluate("""()=>{let d=document.querySelector('.dropScene');scrollTo({top:scrollY+d.getBoundingClientRect().top-innerHeight*.14,behavior:'instant'})}""")
  p.wait_for_timeout(650)
  print('height',p.evaluate("document.querySelector('.dropScene').offsetHeight"),flush=True)
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth&&!document.querySelector('.held16')")
  if os.getenv('SNAPS'):p.screenshot(path='/tmp/oil192'+str(w)+'.jpg')
  p.locator('.dropCopy a').click()
  p.wait_for_url(root+path+'lab/#tests')
  p.locator('.methods details summary').last.click()
  p.evaluate("""()=>{let d=document.querySelector('.methods');scrollTo({top:scrollY+d.getBoundingClientRect().top-innerHeight*.1,behavior:'instant'})}""")
  p.wait_for_timeout(690)
  if os.getenv('SNAPS'):p.screenshot(path='/tmp/lab192'+str(w)+'.jpg')
  assert p.evaluate("""()=>{let list=[...document.querySelectorAll('.methods details')].map(e=>e.getBoundingClientRect());return list.length===6&&list.every((r,i)=>r.x===list[0].x&&r.width===list[0].width&&(!i||Math.abs(r.top-list[i-1].bottom)<1))&&document.documentElement.scrollWidth<=innerWidth}""")
  print(w,'OK',errors,flush=True)
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
