"""Intercept submissions locally. No requests to the external provider."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
from urllib.parse import parse_qs
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-gpu','--disable-webgl'])
 for width,js in [(390,True),(1440,False)]:
  p=b.new_page(viewport={'width':width,'height':844},java_script_enabled=js,reduced_motion='reduce')
  sent=[]
  def intercept(route):
   r=route.request
   if r.url.startswith(root+'/'): return route.continue_()
   if r.url=='https://formsubmit.co/basola@karlsruhe.enactus.team' and r.method=='POST':
    sent.append(parse_qs(r.post_data,keep_blank_values=True))
    return route.fulfill(status=204)
   route.abort()
  p.route('**/*',intercept)
  for lang in ['de','en','es','fr']:
   path='/' if lang=='de' else '/'+lang+'/'
   assert p.goto(root+path,wait_until='domcontentloaded').ok
   f=p.locator('form[action^="https://formsubmit.co/"]')
   trap=f.locator('[name="_honey"]')
   assert p.locator('.direct202').get_attribute('href').split('?')[0]=='mailto:basola@karlsruhe.enactus.team'
   assert p.locator('.mailAlternative').get_attribute('href').split('?')[0]=='mailto:basola@karlsruhe.enactus.team'
   assert p.locator('.mailAlternative').is_visible() and p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   assert trap.count()==1 and not trap.is_visible() and trap.get_attribute('tabindex')=='-1'
   assert not f.evaluate('el=>el.checkValidity()')
   f.locator('[name=email]').fill('test@example.invalid')
   f.locator('[name=message]').fill('Test ä é')
   for value in ['', 'bot']:
    if value: trap.evaluate("e=>e.value='bot'")
    with p.expect_response(lambda r:r.url.startswith('https://formsubmit.co/'),timeout=5000):
     f.evaluate('el=>el.requestSubmit()')
    data=sent[-1]
    assert data['_honey']==[value] and data['_captcha']==['false']
    assert data['message']==['Test ä é'] and data['_next'][0].endswith(path+'?sent=1#contact')
   print(lang,width,js,'OK',flush=True)
  assert len(sent)==8
  p.close()
 b.close()
server.shutdown()
