"""Wheel/gesture reversal at the footer, including while the tank is filling."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'] if not gl else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 for mobile in [False,True]:
  w,h=(390,844) if mobile else (1280,720)
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=mobile,has_touch=mobile,device_scale_factor=.6)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/#contact')
  p.wait_for_selector('.directed',state='attached')
  p.evaluate('document.fonts.ready')
  if gl:p.wait_for_selector('#pacific[data-view]',timeout=60000)
  c=p.context.new_cdp_session(p)
  for wait in [520,2450]:
   p.evaluate('scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})')
   p.wait_for_timeout(wait)
   start=p.evaluate('scrollY')
   if mobile:
    for i in range(10):
     c.send('Input.dispatchTouchEvent',dict(type='touchStart' if not i else 'touchMove',touchPoints=[dict(x=100,y=350+i*35)]))
    c.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
   else:
    p.mouse.move(640,610)
    for i in range(5):p.mouse.wheel(0,160)
    p.wait_for_timeout(120)
    p.mouse.wheel(0,-360)
   p.wait_for_timeout(720)
   dy=start-p.evaluate('scrollY')
   print(w,wait,dy,p.evaluate('document.documentElement.className'),errors,flush=True)
   assert dy>70 and not errors
  p.close()
 b.close()
server.shutdown()
