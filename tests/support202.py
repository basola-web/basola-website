exec(open('tests/browser.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'])
 errors=[]
 for w,h in [(390,844),(1280,720),(320,568)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/#fortschritt')
  p.wait_for_selector('.directed',state='attached')
  p.evaluate('document.fonts.ready')
  print(w,p.evaluate("""()=>{let q=s=>document.querySelector(s),c=q('.coastScene');return [(c.offsetHeight-q('.voice').offsetHeight)/innerHeight,(q('.journey').getBoundingClientRect().top-c.getBoundingClientRect().bottom)/innerHeight]}"""),flush=True)
  p.locator('[data-funding]').click()
  assert p.input_value('form select')=='funding'
  assert 'subject=' in p.get_attribute('.direct202','href')
  if w<901:assert not p.evaluate('document.activeElement.matches("input")')
  p.evaluate("document.querySelector('#team').scrollIntoView({behavior:'instant'})")
  p.wait_for_function("Number(getComputedStyle(document.querySelector('#crew201')).opacity)>.6")
  if w>901:
   p.locator('.option').nth(2).hover()
   p.wait_for_selector('.drawing202[data-active]')
   p.wait_for_timeout(900)
   assert p.evaluate("getComputedStyle(document.querySelector('.drawing202 img')).transform==='none'")
  p.goto(root+'/?topic=funding#contact')
  p.wait_for_function("document.querySelector('form select').value==='funding'")
  p.goto(root+'/news/')
  dates=p.locator('.entry17 time').evaluate_all("ds=>ds.map(d=>d.dateTime)")
  assert dates==sorted(dates) and len(dates)==4
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
