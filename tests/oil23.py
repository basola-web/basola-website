"""Measure the oil's x coordinate against the intake on a pitching hull."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-gpu','--disable-webgl'] if not gl else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 for w,h in [(390,844),(1280,790)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.6)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/#fortschritt',wait_until='domcontentloaded',timeout=60000)
  p.wait_for_selector('.directed',state='attached')
  if gl:p.wait_for_selector('#pacific[data-view]',timeout=70000)
  p.evaluate('document.fonts.ready')
  p.evaluate("document.querySelector('.support22').scrollIntoView({behavior:'instant',block:'center'})")
  p.wait_for_timeout(450)
  p.screenshot(path='/tmp/fin'+str(w)+str(bool(gl))+'.jpg')
  p.evaluate("""()=>{
  const hose=document.querySelector('#hose202'),drop=document.querySelector('#glint20'),trace=document.querySelector('#trace20');
  window.trials=[];
  new MutationObserver(()=>{
    if(document.documentElement.scrollHeight-innerHeight-scrollY>1)return;
    const a=hose.getPointAtLength(0).matrixTransform(hose.getScreenCTM()),b=drop.getScreenCTM();
    trials.push([Math.abs(b.e-a.x),Math.abs(b.f-a.y),b.e,trace.getBBox().width])
  }).observe(drop,{attributes:true,attributeFilter:['transform']});
  scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})
  }""")
  p.wait_for_function('trials.some(a=>a[1]<.3)',timeout=30000)
  p.wait_for_timeout(1150)
  r=p.evaluate('trials')
  print(w,gl,len(r),max(x[0] for x in r),min(x[1] for x in r),errors,flush=True)
  assert max(x[0] for x in r)<.2 and max(x[3] for x in r)<.1 and max(x[2] for x in r)-min(x[2] for x in r)<.2 and not errors
  p.close()
