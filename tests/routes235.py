"""Language switches, links and browser transitions with and without motion."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl','--disable-gpu'])
 errors=[]
 for motion in ['reduce','no-preference']:
  p=b.new_page(viewport=dict(width=1170,height=820),reduced_motion=motion,device_scale_factor=.5)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.route('https://**',lambda route:route.abort())
  p.goto(root+'/en/news/')
  for target in ['/fr/news/','/es/news/','/news/','/lab/','/fr/lab/','/fr/','/fr/news/']:
   assert p.evaluate("""target=>{let a=Array.from(document.links).find(el=>el.pathname===target && !el.hash && !el.search); if(!a)return false; a.click(); return true}""",target),target
   p.wait_for_url(root+target,timeout=14000)
   p.wait_for_timeout(450)
  print(motion,errors,flush=True)
  p.close()
 b.close()
 assert not errors,errors
server.shutdown()
