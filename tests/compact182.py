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
 for w,h,path in [(390,844,'/'),(1366,768,'/'),(320,568,'/fr/'),(844,390,'/es/'),(768,1024,'/en/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.65)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
  p.goto(root+path+'#fortschritt')
  p.wait_for_selector('.directed',state='attached',timeout=12000)
  p.evaluate('document.fonts.ready')
  def at(s,tag):
   p.evaluate('''s=>{const el=document.querySelector(s);scrollTo({top:scrollY+el.getBoundingClientRect().top-.11*innerHeight,behavior:'instant'})}''',s)
   p.wait_for_timeout(340)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,s)
   if os.getenv('SNAPS'):p.screenshot(path='/tmp/c182'+str(w)+tag+'.jpg')
  print(w,p.evaluate("""()=>[document.documentElement.scrollHeight/innerHeight,document.querySelector('.horizons').offsetHeight/innerHeight]"""),flush=True)
  assert p.locator('.dusk16,.group16').count()==0
  assert p.locator('#team + #mitmachen + #contact').count()==1
  assert p.locator('#fortschritt li:last-child details').count()==3
  at('#fortschritt li:last-child','next')
  for d in p.locator('#fragen details').all():
   d.locator('summary').click()
   assert d.locator('p').first.is_visible()
   d.locator('summary').click()
  for s,tag in [('.horizons','goals'),('#team','team'),('#contact','contact')]:at(s,tag)
  assert p.evaluate("getComputedStyle(document.querySelector('.exposure')).position!='sticky'")
  if p.locator('#surf17').is_visible():
   at('.openingSequence','start')
   p.click('#surf17',timeout=5000)
   at('#team','audio')
  p.close()
  print('OK',w,errors,flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
