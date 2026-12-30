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
 for w,h,path in [(390,844,'/'),(1366,768,'/'),(360,740,'/fr/'),(768,1024,'/es/'),(320,568,'/en/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<900,has_touch=w<900)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+path)
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate('document.fonts.ready')
  p.wait_for_timeout(410)
  report=p.evaluate("""async()=>{
    const el=s=>document.querySelector(s),box=s=>el(s).getBoundingClientRect(),op=s=>Number(getComputedStyle(el(s)).opacity),frame=()=>new Promise(r=>requestAnimationFrame(r));
    const scenes=el('.coastScene'), travel=scenes.offsetHeight-el('.voice').offsetHeight;
    let out={iris:el('.openingSequence').className,hero:box('.hero').height,headGap:box('.footline').top-box('.resultLink').bottom,story:scenes.className,stage:el('.journey').className,wide:document.body.scrollWidth,over:[]};
    for(let n of document.querySelectorAll('header .bar,main h1,main h2,main button,main p,main summary,.frame,.chapter')){
      if(!n.closest('.points')&&n.clientWidth&&n.scrollWidth>n.clientWidth+5)out.over.push(n.innerText.slice(0,22))
    }
    const jump=async y=>{scrollTo({top:y,behavior:'instant'});await frame();await frame()};
    await jump(h*.28);out.cta=op('.resultLink')*op('.heroInner');
    if(scenes.classList.contains('cinematic')){
     const top=scrollY+box('.coastScene').top;
     let samples=[];
     for(let v of [.18,.204,.212,.215,.225,.3,.525,.532,.535,.55,.8,.807,.81,.82,.95,.535,.215,.06]){
      await jump(top+v*travel);
      samples.push(+([...document.querySelectorAll('.frame')].reduce((sum,n)=>sum+Number(getComputedStyle(n).opacity),0)*op('.coastFrames')).toFixed(2))
     }
     out.low=Math.min(...samples);out.peak=Math.max(...samples)
    }
    const start=scrollY+box('.journey').top,d=box('.journey').height-box('.stage').height;
    if(d>10){
     let top=[],steps=[];
     for(const i of [.08,.32,.49,.69,.88,.51,.11]){
      await jump(start+i*d);top.push(Math.round(box('.model').top));steps.push(el('output').innerText.slice(0,2))
     }
     out.drift=Math.max(...top)-Math.min(...top);out.steps=steps.join(' ')
    }
    await jump(0);out.back=op('.hero');
    return out;
   }""".replace('h*.28','innerHeight*.28'))
  print(w,report,flush=True)
  assert report['wide']<=w and report['headGap']>=0
  if 'iris' in report['iris']:assert report['cta']<.1
  if 'low' in report:assert report['low']>.95 and report['peak']<1.05
  if 'drift' in report:assert report['drift']<=2 and report['steps']=='01 02 03 04 05 03 01'
  assert report['back']>.99
  p.close()
 print(errors)
 assert not errors
 b.close()
server.shutdown()
