exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-gpu','--disable-webgl'])
 for w in [320,1280]:
  p=b.new_page(viewport=dict(width=w,height=810),is_mobile=w<901,has_touch=w<901,device_scale_factor=.6)
  errors=[];requests=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('request',lambda r:requests.append(r.url) if 'surf23' in r.url else None)
  p.add_init_script("""window.AudioContext=class extends AudioContext {constructor(){super();window.testAudio=this}createBufferSource(){let s=super.createBufferSource();window.testSource=s;return s}}""")
  p.goto(root+'/',wait_until='domcontentloaded')
  p.wait_for_selector('#surf17')
  assert not requests
  p.locator('#surf17').click()
  p.wait_for_function('window.testSource?.buffer?.duration>44 && testSource.loop && testAudio.state==="running"',timeout=20000)
  p.evaluate("document.querySelector('#watch21').scrollIntoView({behavior:'instant',block:'center'})")
  p.wait_for_selector('#mute17',state='attached')
  p.locator('#watch21').click()
  p.wait_for_function('testAudio.state==="suspended"')
  p.keyboard.press('Escape')
  p.wait_for_function('testAudio.state==="running"')
  p.evaluate('window.scrollBy({top:-140,behavior:"instant"})')
  p.wait_for_timeout(450)
  print(w,p.evaluate('[testSource.buffer.duration,document.documentElement.scrollWidth,document.querySelector("#toggle").getBoundingClientRect().right]'),errors,flush=True)
  p.locator('#mute17').click()
  p.wait_for_function('testAudio.state==="closed"')
  assert not errors and len(requests)==1
  p.close()
