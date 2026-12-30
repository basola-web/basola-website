"""Check the pour into the moving boat, including scrolling back."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'] if not gl else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 errors=[]
 for w,h in [(390,844),(1280,720)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.55)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/#fortschritt')
  p.wait_for_selector('.directed',state='attached')
  p.evaluate('document.fonts.ready')
  if gl:p.wait_for_selector('#pacific[data-view]')
  for k in [.75,.37,.21,.08,.75]:
   p.evaluate("""k=>{let r=document.querySelector('.dropArt').getBoundingClientRect();scrollTo({top:scrollY+r.top+r.height/2-innerHeight*k,behavior:'instant'})}""",k)
   p.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))')
   p.wait_for_timeout(240)
   a=p.evaluate("""()=>{let q=s=>document.querySelector(s),r=q('#glint20').getBoundingClientRect(),b=q('.seaFallback svg').getBoundingClientRect();return [q('.vial').getAttribute('transform'),Number(q('#stream20').style.opacity),r.left+r.width/2,r.top+r.height/2,b.left+b.width*.74,q('#trace20').getAttribute('d')]}""")
   print(w,k,a,flush=True)
   if os.getenv('SNAPS'):p.screenshot(path='/tmp/stream'+str(w)+str(k)+'.jpg')
   if k==.75:assert a[0].startswith('rotate(0 ') and not a[1]
   if k in (.21,.08):assert a[1]>.8 and w*.89<a[2]<w and h*.4<a[3]<h*.62
  p.evaluate("scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
  p.wait_for_function("getComputedStyle(document.querySelector('#crew201')).opacity==='1'")
  p.wait_for_function("document.querySelector('#nozzle202').getAttribute('transform').endsWith('rotate(0)') && document.querySelector('#trace20').style.opacity==='0'")
  assert p.evaluate("document.querySelector('#crew201').getBoundingClientRect().right<=innerWidth")
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
