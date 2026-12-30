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
  p.goto(root+path+'#warum')
  p.wait_for_selector('.directed',state='attached',timeout=12000)
  p.evaluate('document.fonts.ready')
  print(w,p.evaluate("""()=>[document.documentElement.scrollHeight/innerHeight,...['.coastScene','.dropScene','#fortschritt'].map(s=>document.querySelector(s).offsetHeight/innerHeight)]"""),flush=True)
  def at(s,tag,progress=0):
   p.evaluate('''([s,k])=>{const el=document.querySelector(s);scrollTo({top:scrollY+el.getBoundingClientRect().top+k*(el.offsetHeight-innerHeight),behavior:'instant'})}''',[s,progress])
   p.wait_for_timeout(275)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,s)
   if os.getenv('SNAPS'):p.screenshot(path='/tmp/read19'+str(w)+tag+'.jpg')
  assert p.locator('.frame').count()==2
  if p.locator('.coastScene.cinematic').count():
   for k in [.2,.535,.76,.2]:
    at('.coastScene',str(k),k)
    assert p.evaluate("""()=>{let [a,b]=document.querySelectorAll('.coastFrames .frame');return (+getComputedStyle(a).opacity + +getComputedStyle(b).opacity)>.95 && (Math.min(+getComputedStyle(a).opacity,+getComputedStyle(b).opacity)<.05||a.getBoundingClientRect().bottom<=b.getBoundingClientRect().top)}"""),(w,k)
  for s in ['.openingSequence','.dropScene','.horizons','#fortschritt','#team','#mitmachen','#contact']:at(s,s[1:])
  p.close()
  print('OK',w,errors,flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
