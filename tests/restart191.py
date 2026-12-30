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
 for w,h,path in [(390,844,'/'),(1366,768,'/en/'),(320,568,'/fr/'),(844,390,'/es/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.7)
  p.set_default_timeout(12000)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.add_init_script("""window.arrivals=[];new MutationObserver(()=>arrivals.push(document.documentElement.dataset.arrival||'done')).observe(document,{subtree:true,attributes:true,attributeFilter:['data-arrival']})""")
  def opening():
   p.wait_for_function("arrivals.includes('first')&&arrivals.includes('done')")
   assert p.url==root+path and p.evaluate('scrollY')==0,(p.url,p.evaluate('scrollY'))
  p.goto(root+path+'?step=4#idee')
  opening()
  p.goto(root+path+'lab/')
  p.locator('.return').last.click()
  p.wait_for_url(root+path)
  p.wait_for_selector('.journey.ready',state='attached')
  assert p.evaluate("!arrivals.length")
  p.reload()
  opening()
  p.click('#watch21')
  p.wait_for_function("document.querySelector('#interview21 video').currentTime>.1")
  p.keyboard.press('Escape')
  p.wait_for_function("document.querySelector('#interview21 video').paused")
  p.close()
  print(w,'OK',errors,flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
