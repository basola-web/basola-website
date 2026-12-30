exec(open('tests/browser.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'])
 errors=[]
 for w,h,loc in [(390,844,'/'),(1280,720,'/en/'),(320,568,'/fr/'),(844,390,'/es/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.7)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+loc+'#warum')
  p.wait_for_selector('.directed',state='attached')
  assert p.locator('.coastFrames .frame').count()==1 and p.locator('blockquote').count()==0
  assert p.locator('#watch21').count()==p.locator('#interview21 video').count()==1
  for k,s in [('watch','#watch21'),('coast','.voice')]:
   p.evaluate('s=>document.querySelector(s).scrollIntoView({behavior:"instant",block:"center"})',s)
   p.wait_for_timeout(480)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && document.querySelector('#interview21 video').paused")
   if w==390:p.screenshot(path='/tmp/q211'+k+'.jpg')
  assert p.evaluate("document.querySelector('.statement').innerText.includes('Nuquí')")
  print(w,'OK',flush=True)
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
