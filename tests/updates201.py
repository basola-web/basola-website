"""News and lab return behavior, including localized direct opens."""
exec(open('tests/browser.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'])
 errors=[]
 for w,h,loc in [(390,844,'/'),(1280,720,'/en/'),(360,740,'/fr/'),(844,390,'/es/')]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+loc+'news/')
  p.wait_for_selector('.history201',state='attached')
  p.evaluate('scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})')
  p.wait_for_function("document.querySelectorAll('.entry17.reached').length===4")
  p.locator('.entry17 summary').first.click()
  p.wait_for_function("location.hash.includes('sonnencent')")
  before=p.url
  p.locator('.update191 a').click()
  p.wait_for_url(root+loc+'lab/')
  assert p.locator('a.return svg').count()==2
  p.locator('.return').first.click()
  p.wait_for_url(before)
  p.wait_for_selector('.entry17[open]')
  print(w,'OK',flush=True)
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
