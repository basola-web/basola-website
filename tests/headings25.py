"""Check the German headline with local fonts. Run from the project root after building."""
exec(open('tests/transfer20.py').read().split('with sync_playwright')[0])
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('BASOLA_BROWSER'),args=['--disable-webgl'])
    page=browser.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    page.route('https://**',lambda route:route.abort())
    page.goto(root+'/', wait_until='domcontentloaded')
    page.wait_for_selector('.journey.ready',state='attached')
    page.evaluate('document.fonts.ready')
    for w in [320,360,375,390,412,430,480,600,640,700,760,761,768,820,1024,1280,1440,1920]:
        page.set_viewport_size(dict(width=w,height=844))
        lines=page.evaluate("""()=>{
          const h=document.querySelector('.hero h1'), result=[];
          for (const e of h.children){
            const r=document.createRange(), n=e.firstChild;
            let y=-1;
            for(const word of n.data.matchAll(/\\S+/g)){
              r.setStart(n,word.index); r.setEnd(n,word.index+word[0].length);
              const rect=r.getBoundingClientRect();
              if(Math.abs(y-rect.y)>1) result.push([]);
              result.at(-1).push(word[0]);y=rect.y;
            }
          }
          return result.map(words=>words.join(' '))
        }""")
        print(w,lines,flush=True)
        assert any('Was wäre, wenn' in line for line in lines)
        assert any('antreiben könnte?' in line for line in lines)
        assert 'Boote' not in lines
    browser.close()
server.shutdown()
