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
 b=pw.chromium.launch(executable_path=os.environ.get('BASOLA_BROWSER'),args=['--disable-webgl'])
 errors=[]
 for w,h in [(390,844),(1366,768),(360,740)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<800,has_touch=w<800,device_scale_factor=.7)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/')
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate('document.fonts.ready')
  p.wait_for_timeout(600)
  for phase in [0,.45,.5,.65,1,.45]:
   p.evaluate("""phase=>{
    const a=document.querySelector('.dropArt').getBoundingClientRect(),h=innerHeight;
    scrollTo({top:scrollY+a.top-.98*h+phase*(.75*h+a.height/2),behavior:'instant'})
   }""",phase)
   p.wait_for_timeout(260)
   data=p.evaluate("""()=>{
    const rect=s=>document.querySelector(s).getBoundingClientRect(),a=rect('.dropArt'),d=rect('.fall path'),c=rect('.crest circle'),e=rect('.echo'),x=a.x+a.width/2,y=a.y+a.height*212/410;
    return [d.left+d.width/2-x,d.bottom-y,c.x+c.width/2-x,c.y+c.height/2-y,e.left+e.width/2-x,e.top+e.height/2-y].map(n=>Math.round(n*10)/10)
   }""")
   print(w,phase,data)
   assert max(abs(v) for i,v in enumerate(data) if i!=1)<1.5
   if phase==.45:assert abs(data[1])<4
   if w==390 and phase in [.45,.5,.65,1]:p.screenshot(path='/tmp/impact141'+str(phase)+'.jpg')
  for f in [0,.5,1]:
   p.evaluate("f=>scrollTo({top:f*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'})",f)
   p.wait_for_timeout(320)
   boat=p.locator('.seaFallback svg').bounding_box()
   assert boat and abs(boat['x']-f*(w-boat['width']))<2,boat
  p.evaluate("""()=>{let a=document.querySelector('.coastScene').getBoundingClientRect(); scrollTo({top:scrollY+a.top+.35*(a.height-document.querySelector('.voice').offsetHeight),behavior:'instant'})}""")
  p.wait_for_timeout(1100)
  print('portrait',p.evaluate("()=>{let v=document.querySelector('.olberPortrait video');return [v.currentTime,v.error?.message,v.className]}"))
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
