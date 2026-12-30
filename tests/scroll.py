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
 for w,h,path in [(1440,900,'/'),(390,844,'/es/'),(1024,768,'/en/'),(390,844,'/fr/'),(320,568,'/')]:
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=w<900)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.set_default_timeout(35000)
  p.goto(root+path)
  p.wait_for_selector('.journey.ready',state='attached')
  p.evaluate('document.fonts.ready')
  print(w,p.evaluate("[document.documentElement.className,document.body.scrollWidth,document.querySelector('.coastScene').className]"),flush=True)
  if w>900:
   p.mouse.wheel(0,480)
   p.wait_for_timeout(1200)
   print('wheel',p.evaluate('scrollY'))
   assert 420<p.evaluate('scrollY')<530
  assert p.locator('.stops [aria-pressed=true]').inner_text()=='Nuquí'
  assert p.locator('#pin text').text_content()=='Nuquí'
  assert p.locator('.frame').count()==4
  if p.locator('.coastScene.cinematic').count():
   for i,fraction in enumerate([.06,.36,.66,.95]):
    p.evaluate("""f=>{const r=document.querySelector('.coastScene').getBoundingClientRect();scrollTo({top:scrollY+r.top+f*(r.height-document.querySelector('.voice').offsetHeight),behavior:'instant'})}""",fraction)
    p.wait_for_timeout(350)
    frame=p.locator('.frame').nth(i)
    assert frame.evaluate("el=>Number(getComputedStyle(el).opacity)>.98 && el.getBoundingClientRect().top>=0 && el.getBoundingClientRect().bottom<=innerHeight"),i
    assert p.locator('.coastFrames').evaluate("el=>Number(getComputedStyle(el).opacity)>.98")
    print(i,frame.inner_text()[:20],flush=True)
  assert p.evaluate('document.body.scrollWidth')<=w
  p.evaluate("window.scrollTo({top:0,behavior:'instant'})")
  p.wait_for_function("!document.querySelector('.hero').inert && Number(getComputedStyle(document.querySelector('.hero')).opacity)>.99")
  assert p.locator('.lens button').all_inner_texts()==['2D','3D']
  p.locator('[data-mode="1"]').click()
  assert p.locator('.points').is_visible()
  p.locator('.option').last.click()
  p.wait_for_timeout(220)
  assert p.locator('form select').input_value()=='testing'
  p.emulate_media(reduced_motion='reduce')
  p.wait_for_function("!document.documentElement.classList.contains('lenis')&&!document.querySelector('.coastScene').classList.contains('cinematic')")
  p.close()
 print(errors)
 assert not errors
 b.close()
