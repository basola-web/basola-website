"""Offline interaction checks. No forms sent."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl','--disable-gpu'])
 errors=[]
 for w,h,lang in [(390,844,'fr'),(1280,790,'de'),(320,568,'es'),(844,390,'en')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<900,has_touch=w<900,device_scale_factor=.6)
  p.set_default_timeout(12000)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('https://**',lambda r:r.abort())
  p.goto(root+('/' if lang=='de' else '/'+lang+'/'),wait_until='domcontentloaded')
  p.wait_for_selector('.journey.ready',state='attached')
  p.wait_for_function('document.querySelector("video").currentTime>0.1')
  p.evaluate("document.querySelector('#watch21').scrollIntoView({behavior:'instant',block:'center'})")
  p.click('#watch21')
  p.wait_for_function("document.querySelector('#interview21 video').currentTime>.25")
  p.wait_for_function("""lang=>{
   const v=document.querySelector('#interview21 video'),t=Array.from(v.textTracks).find(t=>t.language===lang),el=document.querySelector('#captions21');
   return t.activeCues?.length && (t.mode==='showing' || (t.mode==='hidden' && !el.hidden && el.textContent===t.activeCues[0].text))
  }""",arg=lang)
  p.keyboard.press('Escape')
  p.wait_for_function("document.querySelector('#interview21 video').paused")
  print(lang,'video OK',flush=True)
  for i in range(5):
   p.locator('.controls button').nth(i).click()
   p.locator('.inspect').nth(i).click()
   panel=p.locator('dialog[open]')
   assert panel.count()==1 and panel.get_attribute('id')=='inspect-'+str(i)
   assert panel.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
   p.keyboard.press('Escape')
  for i in [1,2,3,0]:
   el=p.locator('[data-part21]').nth(i)
   el.click()
   assert el.get_attribute('aria-pressed')=='true'
  p.click('.eco21 summary')
  assert p.locator('.eco21 p').is_visible()
  print(lang,'dialogs, tabs and details OK',flush=True)
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
