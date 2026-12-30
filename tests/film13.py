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
 for w,h,path in [(390,844,'/'),(1366,768,'/'),(360,740,'/fr/'),(768,1024,'/es/'),(320,568,'/en/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<900,has_touch=w<900)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+path)
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate('document.fonts.ready')
  p.wait_for_timeout(410)
  assert p.locator('.intentions span').count()==3
  for phase in ['first','middle','last','back','sun','prize','coast']:
   p.evaluate("""phase=>{
    const el=s=>document.querySelector(s),top=s=>scrollY+el(s).getBoundingClientRect().top,h=innerHeight;
    const start=top('.horizons'),distance=Math.max(0,el('.horizons').offsetHeight-el('.exposure').offsetHeight);
    const pos={first:start,middle:start+.46*distance,last:start+.94*distance,back:start+.46*distance,sun:top('.lastLight')-.08*h,prize:top('.award')-.16*h,coast:top('.coastScene')+.20*(el('.coastScene').offsetHeight-el('.voice').offsetHeight)};
    scrollTo({top:pos[phase],behavior:'instant'})
   }""",phase)
   p.wait_for_timeout(330)
   state=p.evaluate("""()=>{const el=s=>document.querySelector(s),b=el('.intentions').getBoundingClientRect();return [document.documentElement.scrollWidth,b.top,b.bottom,el('.horizons').classList.contains('tracking'),...Array.from(document.querySelectorAll('.reel img'),e=>+getComputedStyle(e).opacity)]}""")
   print(w,phase,state,flush=True)
   assert state[0]<=w
   if state[3] and phase in ['first','middle','last','back']:
    assert state[1]>-3 and state[2]<h+4
    if phase in ['middle','back']:assert state[5]>.97 and state[6]<.04
    if phase=='last':assert state[6]>.97
   if os.getenv('SNAPS'):p.screenshot(path='/tmp/film13'+str(w)+phase+'.jpg',quality=73)
  p.emulate_media(reduced_motion='reduce')
  p.wait_for_function("!document.body.classList.contains('directed')&&!document.querySelector('.tracking')")
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
