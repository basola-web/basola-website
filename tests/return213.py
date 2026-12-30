exec(open('tests/browser.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'])
 p=b.new_page(viewport=dict(width=1366,height=768))
 p.goto(root+'/#contact')
 p.wait_for_selector('.directed',state='attached')
 p.evaluate('document.fonts.ready')
 for target in ['textarea','footer']:
  p.evaluate("scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
  p.wait_for_timeout(370)
  box=p.locator(target).bounding_box()
  p.mouse.move(box['x']+16,max(20,box['y']+30))
  start=p.evaluate('scrollY')
  p.mouse.wheel(0,-210)
  p.wait_for_timeout(450)
  print(target,start-p.evaluate('scrollY'),flush=True)
  assert start-p.evaluate('scrollY')>120
 for i in range(10):
  p.mouse.wheel(0,-360);p.wait_for_timeout(130)
 p.wait_for_timeout(750)
 print('Total',start-p.evaluate('scrollY'),flush=True)
 assert start-p.evaluate('scrollY')>1900
 b.close()
server.shutdown()
