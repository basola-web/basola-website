"""Review headings with loaded fonts, no external traffic."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-gpu','--disable-webgl'])
 for lang in ['fr','es','de','en']:
  p=b.new_page(viewport=dict(width=390,height=844),device_scale_factor=.6,reduced_motion='reduce')
  p.route('https://**',lambda route:route.abort())
  p.goto(root+('/' if lang=='de' else '/'+lang+'/'),wait_until='domcontentloaded')
  p.evaluate('document.fonts.ready')
  for w,h in [(390,844),(320,568),(1440,900),(844,390)]:
   p.set_viewport_size(dict(width=w,height=h))
   p.evaluate('document.fonts.ready')
   result=p.evaluate("""()=>{let q=s=>document.querySelector(s),count=s=>Math.round(q(s).offsetHeight/parseFloat(getComputedStyle(q(s)).lineHeight));return [document.documentElement.scrollWidth,count('h1 .lineA'),count('h1 em'),Math.round(q('.heroInner .actions').getBoundingClientRect().bottom),[...document.querySelectorAll('h1,h2,h3,.picks21 button,.controls b,.label,.statement,.pill')].filter(e=>e.clientWidth>10&&e.scrollWidth>e.clientWidth+3).map(e=>e.textContent.slice(0,20))]}""")
   print(lang,w,result,flush=True)
   if w in [390,1440]:p.screenshot(path='/tmp/top'+lang+str(w)+'.jpg')
  p.close()
 b.close()
server.shutdown()
