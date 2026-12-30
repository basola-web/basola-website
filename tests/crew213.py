"""Measure the operator in screen coordinates during refuelling and after reversal."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'] if not gl else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 for w,h in [(390,844),(1280,720)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<901,has_touch=w<901,device_scale_factor=.65 if gl else 1)
  p.goto(root+'/#contact')
  p.wait_for_selector('.directed',state='attached')
  if gl:p.wait_for_selector('#pacific[data-view]',timeout=60000)
  p.evaluate('document.fonts.ready')
  p.evaluate("window.scrollTo({top:document.documentElement.scrollHeight-2.2*innerHeight,behavior:'instant'})")
  p.wait_for_function("document.querySelector('#operator213').getCTM()?.a>0")
  p.evaluate("""()=>{
    const crew=document.querySelector('#crew201'), nozzle=document.querySelector('#nozzle202');
    window.angles=[];window.docked=false;
    new MutationObserver(()=>{
     let m=crew.getScreenCTM();if(!m||m.a===0||Number(crew.style.opacity)<.95)return;
     angles.push(Math.atan2(m.b,m.a)*180/Math.PI);
     const tip=new DOMPoint(10,5).matrixTransform(nozzle.getScreenCTM()),port=new DOMPoint(-38,-18).matrixTransform(m);
     if(Math.hypot(tip.x-port.x,tip.y-port.y)<.2)window.docked=true;
    }).observe(crew,{attributes:true,attributeFilter:['transform']});
    scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})
  }""")
  p.wait_for_function('window.angles.length>0 && window.docked',timeout=45000)
  print(w,p.evaluate('[Math.min(...angles),Math.max(...angles),angles.length]'),flush=True)
  assert p.evaluate("document.querySelector('#operator213').getCTM().a<0")
  if os.getenv('SNAPS'):p.screenshot(path='/tmp/crew'+str(w)+str(bool(gl))+'.png',clip=dict(x=w-210,y=h-170,width=210,height=170),scale='css')
  p.wait_for_function("document.querySelector('#nozzle202').getAttribute('transform').endsWith('rotate(0)')")
  p.evaluate("window.scrollBy({top:-245,behavior:'instant'})")
  p.wait_for_timeout(350)
  print(w,p.evaluate('[Math.min(...angles),Math.max(...angles),angles.length]'),flush=True)
  assert p.evaluate('angles.every(a=>Math.abs(a)<11)')
  p.close()
 b.close()
server.shutdown()
