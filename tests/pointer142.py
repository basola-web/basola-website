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
 for w,h in [(1280,800),(390,844),(320,568),(768,1024)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<900,has_touch=w<900,device_scale_factor=.75)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/')
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate('document.fonts.ready')
  p.wait_for_timeout(450)
  def center(selector):
   p.locator(selector).first.evaluate("n=>scrollTo({top:scrollY+n.getBoundingClientRect().top-innerHeight*.18,behavior:'instant'})")
   p.wait_for_timeout(430)
  center('#warum h2')
  title=p.locator('#warum h2')
  assert '?' in title.inner_text()
  assert p.evaluate("getComputedStyle(document.querySelector('#warum em .motionWord')).backgroundClip!='text'")
  p.screenshot(path='/tmp/q142'+str(w)+'.jpg')
  if w>900:
   title.hover()
   p.wait_for_timeout(550)
   print(w,title.locator('.motionWord').last.evaluate('e=>[getComputedStyle(e).translate,e.style.cssText,e.matches("h2:hover *")]'))
   assert title.locator('.motionWord').last.evaluate('e=>getComputedStyle(e).translate')!='none'
   assert 'compass.svg' in title.evaluate('e=>getComputedStyle(e).cursor')
   for selector in ['.option','.story','.questions summary']:
    center(selector)
    item=p.locator(selector).first
    before=item.bounding_box()
    item.hover()
    p.wait_for_timeout(580)
    after=item.bounding_box()
    assert abs(before['height']-after['height'])<.2
    assert 'follow.svg' in item.evaluate('n=>getComputedStyle(n).cursor')
   p.mouse.move(1,1)
  center('.planet')
  for i in [2,1,0]:
   p.locator('.stops button').nth(i).click()
   assert p.locator('.stops button').nth(i).get_attribute('aria-pressed')=='true'
  assert not p.locator('.porthole').count()
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  print(w,'OK')
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
