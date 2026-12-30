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
 for w,h in [(390,844),(1366,768),(320,568),(844,390),(768,1024)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.6)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('response',lambda res:errors.append(str(res.status)+' '+res.url) if res.status>=400 else None)
  for f in Path('dist').rglob('index.html'):
   path='/'+f.relative_to('dist').as_posix()[:-10]
   p.goto(root+path)
   p.evaluate('document.fonts.ready')
   result=p.evaluate("""async()=>{let issues=[];
   const frame=()=>new Promise(r=>requestAnimationFrame(r));
   if(document.querySelector('.hero'))window.dispatchEvent(new Event('wheel'));
   await frame();await frame();
   if(document.documentElement.scrollWidth>innerWidth)issues.push('body');
   for(const e of document.querySelectorAll('h1,h2,h3,summary,.chapter p,.option strong,.tools a,.row p,.label,.people figcaption, .actions a,.identity,.story strong,.teamIntro,.need19,.assay')){
    if(!e.offsetHeight||e.closest('.paper'))continue;
    const r=e.getBoundingClientRect();
    if(e.clientWidth>0&&e.scrollWidth>e.clientWidth+6&&getComputedStyle(e).overflowX==='hidden')issues.push(['clipped',e.innerText.slice(0,40)]);
    if((r.left< -6||r.right>innerWidth+6)&&getComputedStyle(e).visibility==='visible')issues.push(['edge',e.innerText.slice(0,40)]);
   }
   for(const parent of document.querySelectorAll('.experiments,.dates19,.teamLead,.actions,.logos,.methods')){
    let rects=Array.from(parent.children).filter(e=>e.offsetHeight).map(e=>e.getBoundingClientRect());
    for(let i=1;i<rects.length;i++){let a=rects[i-1],b=rects[i];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>3&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>3)issues.push(['overlap',parent.className,i])}
   }
   return issues}""")
   if result:print(w,path,result,flush=True)
  print('checked',w,errors,flush=True)
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
