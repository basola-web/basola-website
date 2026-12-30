"""Offline responsive smoke test, no submissions."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-gpu','--disable-webgl'])
 errors=[]
 for w,h in [(320,568),(390,844),(844,390),(1024,768),(1440,900)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<980,has_touch=w<980,reduced_motion="reduce",device_scale_factor=.5)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
  p.route('**/*',lambda r:r.abort() if r.request.resource_type in ['media','image'] else r.continue_())
  for path in sorted(Path('dist').rglob('index.html')):
   url=root+'/'+path.relative_to('dist').as_posix()[:-10]
   assert p.goto(url,wait_until='domcontentloaded').ok
   p.evaluate('document.fonts.ready')
   result=p.evaluate("""()=>{let all=s=>[...document.querySelectorAll(s)], ids=all('[id]').map(e=>e.id);return [document.documentElement.scrollWidth,all('h1').length,ids.filter((id,i)=>ids.indexOf(id)!=i),all('header a,header button').filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>e.innerText),all('main a[href^="#"]').filter(e=>!ids.includes(e.hash.slice(1))).map(e=>e.hash)]}""")
   if result!=[w,1,[],[],[]]:errors.append((w,url,result));print(errors[-1],flush=True)
  print(w,'checked',flush=True)
  p.close()
 assert not errors,errors
