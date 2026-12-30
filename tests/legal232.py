"""Verify all legal routes, translations and responsive layout without submitting data."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
routes=[['de/impressum','en/imprint','es/aviso-legal','fr/mentions-legales'],['de/datenschutz','en/privacy-policy','es/politica-de-privacidad','fr/confidentialite']]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-gpu','--disable-webgl'])
 p=b.new_page(reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('request',lambda r:errors.append(r.url) if not r.url.startswith(root) else None)
 for i,group in enumerate(routes):
  for route in group:
   assert p.goto(root+'/'+route+'/').ok
   p.evaluate('document.fonts.ready')
   assert p.locator('html').get_attribute('lang')==route[:2]
   assert p.locator('.languages a').evaluate_all("aa=>aa.map(a=>a.pathname)")==['/'+s+'/' for s in group]
   t=p.locator('main').inner_text()
   for value in ['Ludwig-Wilhelm-Straße 18','76131 Karlsruhe','Paul Karl Wolfgang Münch','Jonathan Hirth','Felix Schülke','Arinchayan Darmakumar','teamvorstand@karlsruhe.enactus.team','basola@karlsruhe.enactus.team']+(['dsb@karlsruhe.enactus.team','FormSubmit','30',{'de':'unsichtbares','en':'hidden field','es':'campo invisible','fr':'champ invisible'}[route[:2]],'Cloudflare Pages','Cloudflare Web Analytics','21','betterplace'] if i else ['Emeric Hahner','VR 701085']):
    assert value in t,(route,value)
   assert all(v not in t for v in ['reCAPTCHA','Google','Adenauerring','Benedikt Krieger','Julia Migula','Vinh Quang Luu','Stefan Eichler','Adrian Braess','Julia Hilt','Simon Langner','undefined'])
   for w,h in [(320,568),(390,844),(844,390),(1440,900)]:
    p.set_viewport_size(dict(width=w,height=h))
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll("main h1,main h2,main p,main address")].every(e=>e.scrollWidth<=e.clientWidth+1)'),(w,route)
   print(route,'ok',flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
