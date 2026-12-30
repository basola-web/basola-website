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
 for w,h,path in [(390,844,'/'),(1440,900,'/en/'),(320,568,'/es/')]:
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=w<900)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
  p.set_default_timeout(45000)
  p.goto(root+path)
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate("""()=>{const r=document.querySelector('.planet').getBoundingClientRect();scrollTo({top:Math.max(innerHeight*.71,scrollY+r.top-innerHeight+Math.min(innerHeight*.91,r.height*1.34)*.68),behavior:'instant'})}""")
  p.wait_for_function("document.querySelector('#pacific')?.dataset.view==='planet'")
  assert p.evaluate("document.querySelector('#pacific').getContext('webgl2').getError()")==0
  for i in [1,2,0]:
   p.locator('.stops button').nth(i).click()
   assert p.locator('.atlas p').nth(i).is_visible()
  p.evaluate("document.querySelector('#idee').scrollIntoView({behavior:'instant'})")
  p.wait_for_selector('.spatial:visible')
  p.wait_for_function("document.querySelector('#pacific')?.dataset.view==='plant'")
  assert p.evaluate("document.body.scrollWidth")<=w
  assert p.evaluate('''()=>{const r=s=>document.querySelector(s).getBoundingClientRect();
   const a=r('.turntable'),b=r('.lens'),c=r('.spatial');
   return a.left>=b.right-1&&a.top>=c.bottom-1&&a.right<=innerWidth+1;}''')
  p.wait_for_timeout(2700)
  p.locator('[data-mode="1"]').click()
  p.wait_for_function("document.querySelector('#pacific').dataset.view!=='plant'")
  p.locator('[data-mode="3"]').click()
  p.wait_for_function("document.querySelector('#pacific').dataset.view==='plant'")
  for i in [0,2,4,3]:
   p.locator('.controls button').nth(i).click()
   p.wait_for_timeout(200)
   assert p.locator('.chapter').nth(i).is_visible()
   assert p.locator('.spatial').is_visible()
  p.locator('.turntable input').press('ArrowRight')
  assert p.locator('.turntable input').input_value()=='1'
  assert p.evaluate("document.querySelector('#pacific').getContext('webgl2').getError()")==0
  p.locator('[data-mode="1"]').click()
  assert p.locator('.chapter').nth(3).is_visible()
  p.locator('[data-mode="3"]').click()
  assert p.locator('.spatial').is_visible()
  p.emulate_media(reduced_motion='reduce')
  p.wait_for_selector('.points')
  print(w,'OK',errors,flush=True)
  p.close()
 b.close()
 assert not errors,errors
server.shutdown()
