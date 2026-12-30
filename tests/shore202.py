exec(open('tests/browser.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 errors=[]
 for w,h in [(390,844),(1280,720)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.35)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(root+'/#idee')
  p.wait_for_selector('#materialFlight',state='attached',timeout=45000)
  last=None
  for s in [.89,.90,.91,.92,.93,.92,.91,.90,.89]:
   xy=p.evaluate("""async s=>{
    const c=document.querySelector('.coastScene'),el=document.querySelector('#materialFlight');
    scrollTo({top:scrollY+c.getBoundingClientRect().top+s*(c.offsetHeight-document.querySelector('.voice').offsetHeight),behavior:'instant'});
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
    const mat=new DOMMatrix(getComputedStyle(el).transform);return [mat.m41,mat.m42,el.hidden,document.querySelector('#pacific').dataset.view]
   }""",s)
   print(w,s,xy,flush=True)
   assert not xy[2] and xy[0]>0
   if last: assert abs(last[0]-xy[0])<20 and abs(last[1]-xy[1])<20
   last=xy
  p.close()
 assert not errors,errors
 b.close()
server.shutdown()
