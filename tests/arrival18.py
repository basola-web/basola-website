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
 for w,h,path in [(390,844,'/'),(1366,768,'/en/'),(320,568,'/fr/'),(844,390,'/es/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.6)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.add_init_script("""window.events18=[];
  const root=document.documentElement;
  new MutationObserver(list=>{for(let m of list)if(m.attributeName==='data-arrival')
    events18.push([document.documentElement.dataset.arrival||'done',performance.now()])}).observe(document,{attributes:true,subtree:true,attributeFilter:['data-arrival']});
  if(location.pathname==="/")Object.defineProperty(navigator,'connection',{value:{saveData:true}});""")
  p.goto(root+path,wait_until='domcontentloaded')
  p.wait_for_function('events18.length>=2')
  events=p.evaluate('events18')
  assert events[0][0]=='first' and events[-1][0]=='done',events
  assert p.locator('#arrival18').is_hidden()
  assert p.title()=='BASOLA'
  p.wait_for_selector('.directed',state='attached')
  if w==390:assert p.evaluate('document.querySelector("video").paused')
  print(w,events,flush=True)
  assert p.locator('.dusk16,.group16').count()==0
  assert p.locator('#team + #contact').count()==1
  p.goto('about:blank')
  p.goto(root+path+'#team')
  assert p.evaluate('events18.length===0')
  p.goto('about:blank')
  p.goto(root+path)
  p.wait_for_timeout(260)
  assert p.evaluate("events18.length===0 && !document.documentElement.dataset.arrival")
  p.emulate_media(reduced_motion='reduce')
  p.goto('about:blank')
  p.goto(root+path)
  assert p.evaluate('events18.length===0')
  p.close()
 p=b.new_page()
 p.add_init_script('''new MutationObserver((changes,obs)=>{
 if(document.documentElement?.dataset.arrival){
  obs.disconnect();window.dispatchEvent(new Event('wheel'));
  window.skipOK=!document.documentElement.dataset.arrival
 }}).observe(document,{subtree:true,attributes:true,attributeFilter:['data-arrival']})''')
 p.goto(root)
 assert p.evaluate('window.skipOK') and p.locator('#arrival18').is_hidden()
 p.close()
 p=b.new_page()
 p.route('**/*.js',lambda route:route.abort())
 p.route('**/*.webm',lambda route:route.abort())
 p.goto(root,wait_until='domcontentloaded')
 p.wait_for_selector('#arrival18',state='hidden',timeout=4000)
 assert p.locator('h1').is_visible()
 p.close()
 p=b.new_page(java_script_enabled=False)
 p.goto(root)
 assert p.locator('#arrival18').is_hidden() and p.locator('h1').is_visible()
 p.close()
 assert not errors,errors
 print('Arrival, return, anchors, reduced motion, fallback and direct contact transition OK')
 b.close()
server.shutdown()
