"""Measure the start, impact and reverse scroll. Set GL16=1 for WebGL."""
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
gl=os.getenv('GL16')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'] if not gl else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 errors=[]
 for w,h in [(390,844),(1280,720)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.5)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/#idee')
  p.wait_for_selector('.directed',state='attached')
  p.evaluate('document.fonts.ready')
  p.evaluate("window.scrollTo({top:scrollY+document.querySelector('.journey').getBoundingClientRect().bottom-innerHeight,behavior:'instant'})")
  if gl:p.wait_for_selector('.model[data-view="3"] .spatial[data-tap-x]',timeout=60000)
  for tag,k in [('source',.12),('mid',.48),('rim',.73),('hit',.78),('back',.57),('reverse',.12)]:
   p.evaluate("""k=>{let r=document.querySelector('.flatGlass ellipse').getBoundingClientRect(),b=document.querySelector('.journey').getBoundingClientRect().bottom;
    scrollTo({top:scrollY+b-innerHeight*1.02+k*(r.top+r.height/2-b+innerHeight*.27)/.78,behavior:'instant'})}""",k)
   p.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))")
   p.wait_for_timeout(250)
   result=p.evaluate("""()=>{let d=document.querySelector('#bead20'),r=d.getBoundingClientRect(),s=document.querySelector('.flatGlass ellipse').getBoundingClientRect(),a=document.querySelector('.spatial'),b=a.getBoundingClientRect(),f=document.querySelector('#tap20').getBoundingClientRect(),three=document.querySelector('.model').dataset.view==='3';
    return [r.left+r.width/2,r.bottom,r.top,three?b.left+Number(a.dataset.tapX):f.left+f.width/2,three?b.top+Number(a.dataset.tapY):f.top+f.height/2,s.left+s.width/2,s.top+s.height/2,Number(d.style.opacity)]}""")
   x,y,t,sx,sy,tx,ty,op=result
   print(w,tag,result,flush=True)
   if os.getenv('SNAPS'):p.screenshot(path='/tmp/pass'+str(w)+tag+'.jpg')
   assert op>.7 and 0<x<w and 0<y<h
   assert abs(x-tx)<.5 and abs(x-sx)<.5,(tag,x,tx,sx)
   if tag=='hit':assert abs(x-tx)<2 and abs(y-ty)<6
   elif tag in ('source','reverse'):assert abs(x-sx)<2 and abs(t-sy)<4
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
