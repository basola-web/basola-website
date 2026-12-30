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
 for w,h,lang in [(1280,720,''),(1024,768,'en/'),(390,844,'fr/'),(360,740,'es/'),(390,844,'')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<800,has_touch=w<800)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/'+lang+'lab/')
  p.evaluate('document.fonts.ready')
  result=p.evaluate("""async()=>{
    const el=document.querySelector('.experiments'), heading=el.querySelector('h2');
    const start=scrollY+el.getBoundingClientRect().top;
    const frame=()=>new Promise(r=>requestAnimationFrame(r));
    let min=Infinity;
    for(let i=-2;i<=10;i++){
     scrollTo({top:start+el.offsetHeight*i/10,behavior:'instant'});await frame();await frame();
     const boxes=[...el.children].filter(e=>e.offsetHeight).map(e=>e.getBoundingClientRect());
     for(let j=1;j<boxes.length;j++)min=Math.min(min,boxes[j].top-boxes[j-1].bottom);
    }
    return [getComputedStyle(heading).position,min,document.body.scrollWidth]
  }""")
  print(w,lang,result)
  assert result[0]!='sticky' and result[1]>=-.1 and result[2]<=w
  if w>=800:
   p.goto(root+'/'+lang)
   p.wait_for_selector('.journey.ready',state='attached')
   p.evaluate('document.fonts.ready')
   target=p.locator('.option').nth(2)
   target.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
   p.wait_for_timeout(650)
   def measure():
    return target.evaluate("""el=>[el,el.querySelector('span'),el.querySelector('strong'),el.nextElementSibling].map(e=>{let b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(Math.round)})""")
   before=measure()
   target.hover()
   for ms in [80,180,300]:
    p.wait_for_timeout(ms)
    assert measure()==before,(before,measure())
   print('Stable on hover')
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
