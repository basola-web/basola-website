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
 for w,h,path in [(390,844,'/'),(1366,768,'/'),(320,568,'/fr/'),(844,390,'/en/'),(768,1024,'/es/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.6)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
  p.goto(root+path)
  p.wait_for_selector('.directed',state='attached')
  p.evaluate('document.fonts.ready')
  p.wait_for_timeout(350)
  print(w,p.evaluate("""()=>[document.documentElement.scrollHeight/innerHeight,...['.coastScene','.journey','.dropScene','#fortschritt','#mitmachen','#team','#contact'].map(s=>[s,Math.round(document.querySelector(s).getBoundingClientRect().top/innerHeight*10)/10])]"""),flush=True)
  def at(sel,f):
   p.evaluate('''([s,f])=>{const el=document.querySelector(s);scrollTo({top:scrollY+el.getBoundingClientRect().top+innerHeight*f,behavior:"instant"})}''',[sel,f])
   p.wait_for_timeout(210)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,sel)
   if os.getenv('SNAPS'):p.screenshot(path=f'/tmp/r17{w}{sel[1:]}.jpg')
  at('.hero',0)
  assert p.title()=='BASOLA'
  if p.locator('#surf17').is_visible():
   p.click('#surf17')
   p.wait_for_selector('#surf17[aria-pressed=true]',state="attached")
   at('.journey',1.0)
   p.evaluate('scrollBy({top:-88,behavior:"instant"})')
   p.wait_for_timeout(480)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
   p.click('#mute17',timeout=4000)
   assert p.get_attribute('#surf17','aria-pressed')=='false'
  for sel,f in [('.dropScene',.43),('#fortschritt',-.07),('#news',-.1),('#fragen',-.12),('.partners17',-.18),('#mitmachen',-.55),('.teamLead',-.18),('.horizons',.54)]:at(sel,f)
  p.locator('#news .story').first.click()
  p.wait_for_selector('.entry17[open] .paper17')
  assert 'sonnencent' in p.url
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  assert p.title()=='BASOLA'
  if os.getenv('SNAPS'):p.screenshot(path=f'/tmp/r17{w}journal.jpg')
  for item in p.locator('.entry17').all():
   if not item.get_attribute('id') in p.url:item.locator('summary').click()
   p.wait_for_function('key=>location.hash==="#"+key',arg=item.get_attribute('id'))
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
   assert p.locator('.entry17[open]').count()==1
  p.close()
  print(w,'OK',errors,flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
