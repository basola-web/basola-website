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
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.65)
  p.set_default_timeout(12000)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
  p.goto(root+path+'#fortschritt')
  p.wait_for_selector('.directed',state='attached')
  p.wait_for_timeout(600)
  print(w,p.evaluate('[document.documentElement.scrollHeight/innerHeight,document.documentElement.scrollWidth]'),flush=True)
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  if os.getenv('SNAPS'):p.screenshot(path='/tmp/status'+str(w)+'.jpg')
  p.locator('.status191').click()
  p.wait_for_url(root+path+'news/')
  p.wait_for_timeout(500)
  if os.getenv('SNAPS'):p.screenshot(path='/tmp/updates'+str(w)+'.jpg')
  assert p.locator('.entry17[open]').count()==0
  for d in p.locator('#fragen details').all():
   d.locator('summary').click()
   assert d.locator('p').first.is_visible()
  for d in p.locator('.entry17').all():
   d.locator('summary').click()
   p.wait_for_function("key=>location.hash==='#'+key",arg=d.get_attribute('id'))
   assert d.locator('.endLinks').is_visible()
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  p.locator('.entry17[open] .endLinks a').click()
  p.wait_for_url(root+path+'#fortschritt')
  p.evaluate("scrollTo({top:0,behavior:'instant'})")
  p.wait_for_timeout(450)
  if w<=980:p.click('#toggle')
  p.click('nav a[href$="/news/"]')
  p.wait_for_url(root+path+'news/')
  p.close()
  print('OK',w,errors,flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
