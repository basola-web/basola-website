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
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'])
 errors=[]
 for w,h in [(390,844),(1366,768)]:
  mobile=w<800
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=mobile,has_touch=mobile)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root)
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate("document.fonts.ready")
  p.wait_for_timeout(500)
  p.evaluate("""()=>{window.samples=[];window.addEventListener('scroll',()=>samples.push([scrollY,performance.now()]),{passive:true})}""")
  client=p.context.new_cdp_session(p)
  for delta in [150,510,-375,510]:
   before=p.evaluate("scrollY")
   if mobile:
    y=685 if delta>0 else 126
    def touch(kind,y):
     client.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[dict(x=160,y=y)] if kind!='touchEnd' else []))
    touch('touchStart',y)
    for k in range(1,11):
     touch('touchMove',y-delta*k/10)
     p.wait_for_timeout(17 if abs(delta)<300 else 5)
    p.wait_for_timeout(145)
    touch('touchEnd',0)
   else:p.mouse.wheel(0,delta)
   p.wait_for_timeout(650)
   after=p.evaluate('scrollY')
   print(w,delta,before,after,flush=True)
   assert (after-before)*delta>0
  print('scroll events',p.evaluate('samples.length'))
  if mobile:
   p.set_viewport_size(dict(width=h,height=w))
   p.wait_for_timeout(600)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth&&!document.querySelector('.coastScene.cinematic')")
   p.set_viewport_size(dict(width=w,height=h))
   p.wait_for_timeout(600)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth&&!!document.querySelector('.coastScene.cinematic')")
  p.emulate_media(reduced_motion='reduce')
  p.wait_for_timeout(300)
  assert p.locator('.spoken,.motionWord').count()==0
  p.close()
 print(errors)
 assert not errors
 b.close()
server.shutdown()
