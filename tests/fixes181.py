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
 for w,h in [(390,844),(1366,768),(320,568),(844,390)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.72)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.add_init_script('''window.frames181=[]; function record(){
   const cover=document.querySelector('#arrival18');
   if(cover&&document.documentElement.dataset.arrival){
    const val=sel=>Number(getComputedStyle(cover.querySelector(sel)).opacity);
    frames181.push([performance.now(),val('.flake18'),val('.bead18'),val('.sealRing18')])
   }
   if(!frames181.length||document.documentElement.dataset.arrival)requestAnimationFrame(record)
  }requestAnimationFrame(record)''')
  p.goto(root)
  p.wait_for_selector('.directed',state='attached')
  p.wait_for_selector('#arrival18',state='hidden')
  p.evaluate('document.fonts.ready')
  frames=p.evaluate('frames181')
  print(w,len(frames),[sum(f[i]>.4 for f in frames) for i in [1,2,3]],flush=True)
  assert all(any(f[i]>.4 for f in frames) for i in [1,2,3]),'Missing phase'
  def go(selector,y):
   p.evaluate('''([s,y])=>{let r=document.querySelector(s).getBoundingClientRect();scrollTo({top:scrollY+r.top-innerHeight*y,behavior:'instant'})}''',[selector,y])
   p.wait_for_timeout(450)
  go('.dropScene',.03)
  print(w,p.evaluate("""()=>[document.querySelector('.dropScene').className,getComputedStyle(document.querySelector('.vial')).opacity,document.querySelector('.dropArt').getBoundingClientRect().top]"""),flush=True)
  if os.getenv('SNAPS'):p.screenshot(path='/tmp/oil181'+str(w)+'.jpg')
  assert p.evaluate("Number(getComputedStyle(document.querySelector('.vial')).opacity)>.95")
  go('#members',.11)
  if p.locator('.allPeople').is_visible():p.locator('.allPeople').click()
  p.evaluate("Promise.all(Array.from(document.querySelectorAll('#members img'),i=>{i.loading='eager';return i.decode()}))")
  p.wait_for_timeout(650)
  if os.getenv('SNAPS'):p.locator('#members').screenshot(path='/tmp/team181'+str(w)+'.jpg')
  assert p.locator('#members .framed181').count()==7
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  p.evaluate("scrollTo({top:0,behavior:'instant'})")
  p.wait_for_timeout(240)
  p.reload()
  p.wait_for_selector('.directed',state='attached')
  assert p.evaluate("frames181.length>0")
  p.close()
 b.close()
 assert not errors,errors
server.shutdown()
