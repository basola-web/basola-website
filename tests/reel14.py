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
  assert p.locator('.opportunity img,.opportunity svg').count()==4
  assert p.evaluate("innerWidth===document.documentElement.clientWidth")
  for i in [0,1,2,3]:
   link=p.locator('#mitmachen .option').nth(i)
   link.evaluate("""n=>{const r=n.getBoundingClientRect();scrollTo({top:scrollY+r.top+r.height/2-.59*innerHeight,behavior:'instant'})}""")
   p.wait_for_timeout(450)
   if w>900:link.hover()
   hit=link.evaluate("""n=>{const r=n.getBoundingClientRect();return n.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))}""")
   selected=p.evaluate("""()=>Array.from(document.querySelectorAll('.opportunity img,.opportunity svg')).findIndex(n=>n.hasAttribute('data-active'))""")
   print(w,i,hit,selected,flush=True)
   assert hit and selected==i
  p.locator('.option').last.click()
  p.wait_for_function("document.querySelector('#contact select').value==='testing'")
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
