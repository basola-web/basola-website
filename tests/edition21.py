"""Visit every locale. Check optional interview, funding, deep links, no external messages."""
exec(open('tests/browser.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'])
 errors=[]
 for w,h,loc in [(390,844,'/'),(1280,720,'/'),(320,568,'/fr/'),(844,390,'/es/'),(1024,768,'/en/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.8)
  p.set_default_timeout(12000)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+loc+'#warum')
  p.wait_for_selector('.directed',state='attached')
  p.evaluate('document.fonts.ready')
  def snap(k):
   if os.getenv('SNAPS'):p.screenshot(path='/tmp/q'+str(w)+k+'.jpg')
  def go(s):
   p.evaluate('s=>document.querySelector(s).scrollIntoView({behavior:"instant",block:"center"})',s)
   p.wait_for_timeout(650)
  go('#warum');snap('why')
  assert p.evaluate("document.querySelector('#interview21 video').paused")
  p.click('#watch21')
  p.wait_for_function("""()=>{let v=document.querySelector('#interview21 video');return v.currentTime>.4 && !v.paused && v.videoWidth>0}""")
  assert p.evaluate("""()=>[...document.querySelector('#interview21 video').textTracks].some(t=>t.mode!=='disabled'&&t.language===document.documentElement.lang&&t.cues?.length===6)""")
  snap('clip')
  p.click('#interview21 button')
  p.wait_for_function("document.querySelector('#interview21 video').paused")
  go('#foerdern');snap('aid')
  for i in [1,2,3,0]:
   p.locator('[data-part21]').nth(i).click()
   p.wait_for_timeout(400)
   assert p.get_attribute('#foerdern','data-choice')==str(i)
   assert p.locator('.uses21 [aria-hidden=false]').count()==1
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
   if i==1:snap('part')
  p.locator('.eco21 summary').click()
  assert p.locator('.eco21 p').is_visible()
  p.click('[data-funding]')
  assert p.input_value('form select')=='funding'
  go('footer');snap('finish')
  go('.proof21');snap('proof')
  p.locator('.proof21 a').nth(1).click()
  p.wait_for_selector('.entry17[open]')
  assert 'itwin' in p.get_attribute('.entry17[open]','id')
  p.close()
  print(w,'OK',flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
