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
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 errors=[]
 for w,h in [(390,844),(1280,800)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<800,has_touch=w<800,device_scale_factor=.6)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:280]) if m.type=='error' else None)
  p.set_default_timeout(100000)
  p.goto(root+'/')
  p.wait_for_selector('#pacific')
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate('document.fonts.ready')
  for scene,t in [('coast',.15),('coast',.36),('coast',.49),('coast',.67),('coast',.88),('lead',.55),('lead',.15),('belt',.084),('belt',.129),('belt',.162),('belt',.182),('belt',.244),('belt',.295),('belt',.13),('coast',.70)]:
   p.evaluate("""([scene,t])=>{
   const el=s=>document.querySelector(s),c=el('.coastScene'),j=el('.journey');
   const y=scene==='coast'?c.getBoundingClientRect().top+t*(c.offsetHeight-el('.voice').offsetHeight):j.getBoundingClientRect().top+(scene==='lead'?-t*innerHeight:t*(j.offsetHeight-el('.stage').offsetHeight));
   scrollTo({top:scrollY+y,behavior:'instant'})
   }""",[scene,t])
   if scene=='belt':p.wait_for_function("document.querySelector('#pacific').dataset.view==='plant'")
   # A fixed millisecond delay can capture the previous frame on software WebGL.
   if scene=='coast' and .446<t<.903:
    p.wait_for_function("document.querySelector('#pacific').dataset.view==='coast'")
   p.evaluate("()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))))")
   if scene=='belt':
    p.wait_for_function("hidden=>document.querySelector('#materialFlight').hidden===hidden",arg=t>.174)

   info=p.evaluate("""()=>{const chip=document.querySelector('#materialFlight'),r=chip.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
    return [document.querySelector('#pacific').dataset.view,Math.round(x),Math.round(y),Math.round(r.width),chip.hidden,document.documentElement.scrollWidth,document.elementFromPoint(x,y)?.tagName]}""")
   print(w,scene,t,info,flush=True)
   if os.getenv('SNAPS'):p.screenshot(path='/tmp/f15-'+str(w)+scene+str(t)+'.jpg')
   assert info[5]<=w
   if scene=='coast' or scene=='belt' and t<.16:
    assert not info[4] and 0<info[1]<w and 0<info[2]<h
   if scene=='belt' and t>.18: assert info[4]
  p.emulate_media(reduced_motion='reduce')
  p.wait_for_selector('#materialFlight',state='hidden')
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
