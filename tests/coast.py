"""Touch view, reduced texture set, scroll response, reduced motion and GPU fallback."""
import os,threading
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
ThreadingHTTPServer.request_queue_size=128
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,device_scale_factor=3)
 p.set_default_timeout(90000)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
 p.goto('http://127.0.0.1:'+str(server.server_port)+'/')
 p.wait_for_selector('.coastScene.cinematic')
 p.wait_for_selector('#pacific')
 for t in [.6,.74,.65]:
  p.evaluate("""t=>{const box=document.querySelector('.coastScene').getBoundingClientRect();scrollTo({top:scrollY+box.top+t*(box.height-document.querySelector('.voice').offsetHeight),behavior:'instant'})}""",t)
  p.wait_for_function("document.querySelector('#pacific')?.dataset.view==='coast'")
  p.wait_for_function("performance.getEntriesByType('resource').filter(e=>e.name.includes('/bank-')&&e.name.endsWith('-sm.webp')).length===3")
  p.touchscreen.tap(155,700)
  p.wait_for_timeout(200)
  result=p.evaluate("""()=>{const c=document.querySelector('#pacific');return [c.width,c.height,c.getContext('webgl2').getError(),document.body.scrollWidth,getComputedStyle(document.querySelector('.shore')).opacity]}""")
  print(t,result,flush=True)
  assert result[0]*result[1]<=850000 and result[2:]==[0,390,'0']
 p.emulate_media(reduced_motion='reduce')
 p.wait_for_function("!document.querySelector('.coastScene.inlet')&&!document.querySelector('.coastScene.cinematic')")
 assert not errors,errors
 b.close()
server.shutdown()
