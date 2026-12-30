exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-gpu','--disable-webgl'])
 errors=[]
 for path in sorted(Path('dist').rglob('index.html')):
  url=root+'/'+path.relative_to('dist').as_posix()[:-10]
  p=b.new_page(viewport=dict(width=390,height=844),reduced_motion='reduce',device_scale_factor=.5)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.route('**/*',lambda r:r.abort() if r.request.resource_type in ['media','image'] else r.continue_())
  assert p.goto(url,wait_until='domcontentloaded').ok
  p.evaluate("document.querySelectorAll('details').forEach(e=>{e.removeAttribute('name');e.open=true})")
  p.evaluate('document.fonts.ready')
  for w,h in [(320,568),(390,844),(844,390),(1024,768),(1440,900)]:
   p.set_viewport_size(dict(width=w,height=h))
   issues=p.evaluate("""()=>[document.documentElement.scrollWidth,...[...document.querySelectorAll('h1,h2,h3,p,.pill,.picks21 button,summary,.label,figcaption')].filter(e=>e.clientWidth>10&&e.scrollWidth>e.clientWidth+3).map(e=>[e.textContent.slice(0,30),e.scrollWidth-e.clientWidth])]""")
   if issues!=[w]:print(w,url,issues,flush=True)
  p.close()
 print('20 pages',errors,flush=True)
 b.close()
server.shutdown()
