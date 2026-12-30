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
 for w,h,path in [(390,844,'/'),(1366,768,'/en/'),(360,740,'/fr/'),(768,1024,'/es/'),(320,568,'/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<900,has_touch=w<900)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+path)
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate('document.fonts.ready')
  p.wait_for_function("document.documentElement.scrollWidth <= screen.width || innerWidth===document.documentElement.clientWidth")
  assert p.evaluate("document.documentElement.scrollWidth")<=w
  p.evaluate("document.querySelector('.journey').scrollIntoView({behavior:'instant'})")
  p.wait_for_timeout(450)
  assert p.locator('form').count()==1
  for i in [0,1,2,3,4]:
   p.locator('.controls button').nth(i).click()
   p.wait_for_timeout(320)
   p.locator('.inspect').nth(i).click()
   panel=p.locator('dialog[open]')
   assert panel.get_attribute('id')=='inspect-'+str(i)
   assert panel.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
   if i%2:p.keyboard.press('Escape')
   else:panel.locator('.dismiss').click()
   assert not panel.count()
   assert p.locator('.chapter').nth(i).is_visible()
  print(w,'5 station dialogs OK')
  p.evaluate("document.querySelector('.dropScene').scrollIntoView({behavior:'instant'})")
  p.wait_for_timeout(480)
  print(w,p.evaluate("""()=>[document.documentElement.scrollWidth,getComputedStyle(document.querySelector('.crest')).opacity]"""))
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  p.emulate_media(reduced_motion="reduce")
  p.wait_for_function("!document.body.classList.contains('directed')")
  assert p.evaluate("getComputedStyle(document.querySelector('.crest')).opacity==='1'")
  p.locator('.dropCopy a').click()
  p.wait_for_url(root+path+'lab/#tests')
  assert p.locator('#tests .row').count()==3
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
