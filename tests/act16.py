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
 for w,h,path in ([(1280,800,'/')] if os.getenv('GL16') else [(1366,768,'/'),(390,844,'/'),(320,568,'/fr/'),(768,1024,'/es/'),(920,680,'/en/'),(844,390,'/')]):
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.6)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
  p.goto(root+path)
  p.wait_for_selector('.directed',state='attached')
  p.evaluate('document.fonts.ready')
  p.wait_for_timeout(600)
  def at(sel,f):
   p.evaluate('''([s,f])=>{const el=document.querySelector(s);scrollTo({top:scrollY+el.getBoundingClientRect().top+innerHeight*f,behavior:"instant"})}''',[sel,f])
   p.wait_for_timeout(260 if w>1000 else 145)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,sel)
   if os.getenv('SNAPS'):p.screenshot(path=f'/tmp/a{w}{sel[1:]}{f}.jpg')
  print(w,p.evaluate("""()=>[!!document.querySelector('#pacific'),...['.dropScene','.horizons','.horizons'].map(s=>document.querySelector(s).className)]"""),flush=True)
  for s,f in [('.dropScene',.51),('#news',-.15),('.plan',-.2),('#fragen',-.11),('#mitmachen',-.55),('#mitmachen',-.18),('.teamLead',-.13),('#members',-.2)]:at(s,f)
  if w<761:
   p.locator('.allPeople').click()
   p.wait_for_timeout(240)
  assert p.locator('#members figure:visible').count()==15
  if w>900:
   for fig in p.locator('#members figure').all():
    fig.hover()
    assert fig.evaluate("""f=>{let a=f.querySelector('.portrait'),b=a.querySelector('img');return getComputedStyle(a).clipPath==='none'&&getComputedStyle(a).overflow==='visible'&&getComputedStyle(b).transform==='none'&&getComputedStyle(b).borderRadius==='3px'}""")
   p.wait_for_timeout(510)
   if os.getenv('SNAPS'):p.screenshot(path=f'/tmp/a{w}hover.jpg')
  for s,f in [('#news',-.1),('.horizons',.76),('#contact',-.18),('.horizons',.35),('.dropScene',.49)]:at(s,f)
  print(w,'errors',errors,flush=True)
  p.close()
 b.close()
 assert not errors,errors
server.shutdown()
