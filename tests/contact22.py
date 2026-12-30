"""Local checks. No external submissions."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-gpu','--disable-webgl'])
 for w in [390,1280]:
  for l in ['de','fr','es','en']:
   p=b.new_page(viewport=dict(width=w,height=844),is_mobile=w<901,has_touch=w<901)
   errors=[]
   p.on('pageerror',lambda e: errors.append(str(e)))
   p.set_default_timeout(5000)
   base=root+('/' if l=='de' else '/'+l+'/')
   p.goto(base+'#foerdern')
   p.wait_for_selector('.previewReady',state='attached')
   p.locator('[data-part21]').nth(1).click()
   p.locator('[data-funding]').click()
   p.wait_for_timeout(950)
   def fields():return p.evaluate('Object.fromEntries(new FormData(document.querySelector("form")))')
   print(l,w,errors,fields(),p.locator('#contact').bounding_box(),flush=True)
   p.screenshot(path='/tmp/'+l+str(w)+'.jpg')
   assert 'component' not in fields() and fields()['category']=='funding'
   assert p.locator('[data-part21]').nth(1).inner_text() not in fields()['_subject']
   assert p.locator('.donate22').is_visible()
   assert p.locator('a[href*="betterplace.org/de/projects/155763-"]').count()==3
   assert abs(p.locator('#contact').bounding_box()['y'])<95
   p.locator('textarea').fill('Test')
   for k in ['testing','joining','collaboration','question']:
    p.locator('button[data-key='+k+']').click()
    assert fields()['category']==k and 'component' not in fields() and fields()['message']=='Test'
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth') and not errors
   p.evaluate('scrollTo({top:0,behavior:"instant"})')
   p.wait_for_timeout(550)
   if w<901:p.locator('#toggle').click()
   assert p.locator('#menu a:visible').count()==(4 if w<901 else 3)
   p.locator('header a[href$="#contact"]:visible').click()
   p.wait_for_timeout(900)
   assert abs(p.locator('#contact').bounding_box()['y'])<95
   p.close()
