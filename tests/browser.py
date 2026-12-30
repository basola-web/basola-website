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
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'))
 errors=[]
 for w,h in [(320,568),(390,844),(844,390),(1024,768),(1440,900)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<980,has_touch=w<980,reduced_motion="reduce")
  p.set_default_timeout(20000)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.route('https://**',lambda route:route.abort())
  for path in Path('dist').rglob('index.html'):
   url=root+'/'+path.relative_to('dist').as_posix()[:-10]
   assert p.goto(url).ok
   p.evaluate('document.fonts.ready')
   assert p.evaluate('document.documentElement.scrollWidth')<=w,(w,url)
   assert p.locator('h1').count()==1
  for loc in ['/','/en/','/es/','/fr/']:
   p.goto(root+loc)
   p.wait_for_selector('.journey.ready',state='attached')
   assert p.locator('.logos img').count()==7
   p.locator('#partner').scroll_into_view_if_needed()
   p.wait_for_function("[...document.querySelectorAll('.logos img')].every(e=>e.naturalWidth)")
   p.evaluate('window.scrollTo(0,0)')
   if w<=980:
    p.tap('#toggle')
    assert p.evaluate('document.activeElement.closest("nav")!==null')
    p.keyboard.press('Escape')
    p.tap('#toggle')
    p.tap('nav a[href$="/news/"]')
   else:
    p.locator('.status191').click()
   p.wait_for_url(root+loc+'news/')
   for faq in p.locator('.questions details').all():
    faq.locator('summary').click()
    assert faq.locator('p').first.is_visible()
   p.locator('.entry17 summary').last.click()
   p.wait_for_selector('.entry17[open] .endLinks')
   p.wait_for_function("location.hash.includes('sonnencent')")
   assert 'sonnencent' in p.url
   assert all('sonnencent' in e for e in p.locator('.languages a').evaluate_all('els=>els.map(e=>e.href)'))
   p.locator('.entry17[open] .endLinks a').first.click()
   p.wait_for_url(root+loc+'#fortschritt')
   p.wait_for_function("Math.abs(document.getElementById('fortschritt').getBoundingClientRect().top)<80")
   if w<=760:
    assert p.locator('.people figure:visible').count()==6
    p.click('.allPeople')
    assert p.locator('.people figure:visible').count()==15
    p.click('.allPeople')
   for i in (1,2,0):
    p.locator('.stops button').nth(i).click()
    assert p.locator('.atlas p').nth(i).is_visible()
   assert p.locator('.lens button').all_inner_texts()==['2D','3D']
   p.locator('[data-mode="1"]').click()
   assert p.locator('.points').is_visible()
   p.locator('.points button').last.click()
   assert p.locator('.chapter').last.is_visible()
   for faq in p.locator('.questions details').all():
    faq.locator('summary').click()
    assert faq.locator('p').first.is_visible()
   for i in range(5):
    p.locator('.controls button').nth(i).click()
    assert p.locator('.chapter').nth(i).is_visible()
   p.locator('.controls button').nth(3).click()
   assert p.locator('.returnHeat.active').count()==1
   assert p.locator('.showcase figcaption span').is_visible() and not p.locator('.showcase figcaption b').count()
   p.click('.labEntry')
   p.wait_for_url(root+loc+'lab/')
   assert p.locator('.row').count()==3
   expected='BASOLA-'+(loc.strip('/') or 'de').upper()+'.pdf'
   with p.expect_download() as save:
    p.locator('.pdfDownload').click()
   downloaded=save.value
   assert downloaded.suggested_filename==expected
   assert downloaded.path().read_bytes()==(Path('dist/downloads')/expected).read_bytes()
   assert p.url==root+loc+'lab/'
   assert all(x.endswith('/lab/') for x in p.locator('.languages a').evaluate_all('els=>els.map(e=>e.href)'))
   for el in p.locator('.methods details').all():
    el.locator('summary').click()
    assert el.locator('p').is_visible()
   p.locator('.return').last.click()
   p.wait_for_function("path=>location.pathname===path",arg=loc)
   p.wait_for_selector('.journey.ready',state='attached')
   p.click('.labEntry')
   p.locator('.labContact').first.click()
   p.wait_for_url(root+loc+'?topic=lab#contact')
   p.wait_for_function('document.querySelector("form select").value==="testing"')
   assert p.locator('.status191').count()==1
   for a in p.locator('.option').all():
    a.click()
    assert p.input_value('form select')==a.get_attribute('data-key')
    assert p.locator('#prompt').inner_text()==a.get_attribute('data-prompt')
    p.wait_for_function("matchMedia('(pointer:fine)').matches ? document.activeElement.name==='name' : !document.activeElement.matches('input,textarea')")
   assert p.get_attribute('.notice','target')=='_blank'
   assert not p.evaluate('document.querySelector("form").checkValidity()')
   p.fill('[name=name]','Test');p.fill('textarea','Test');p.fill('[type=email]','test@example.org')
   assert p.evaluate('document.querySelector("form").checkValidity()')
   p.goto(root+loc+'?sent=1#contact')
   p.wait_for_selector('.thanks')
  p.close()
  print(w,'OK',flush=True)
 for w,h in [(390,844),(1440,900)]:
  p=b.new_page(viewport=dict(width=w,height=h))
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/#idee')
  p.wait_for_selector('.journey.ready')
  for i in range(5):
   p.locator('.controls button').nth(i).click()
   p.wait_for_timeout(100)
   assert p.locator('.chapter').nth(i).is_visible()
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
