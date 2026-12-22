"""EVA widgets against an isolated, synthetic instance of the MSS app."""
from datetime import date
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix='mss-eva-ward-') as tmp:
    app = Path(tmp) / 'app'
    shutil.copytree(ROOT, app, ignore=shutil.ignore_patterns('data', 'runtime', '*.log', '__pycache__', 'node_modules'))
    server = subprocess.Popen(['node', '-e', "require(process.argv[1]).createApp().then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))", str(app/'server.cjs')], stdout=subprocess.PIPE, text=True)
    try:
        origin = 'http://127.0.0.1:' + server.stdout.readline().strip()
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            context = browser.new_context(viewport={'width': 1440, 'height': 850}, timezone_id='UTC', reduced_motion='reduce')
            outside, errors, writes = [], [], []
            def local(route):
                url = route.request.url
                if url.startswith((origin+'/', 'file://', 'data:', 'blob:')):
                    if route.request.method != 'GET':
                        writes.append(url)
                    route.continue_()
                else:
                    outside.append(url)
                    route.abort()
            context.route('**/*', local)
            api = context.request
            def seed(body):
                r = api.post(origin+'/api/patients', data=body, headers={'X-Medical-Forms':'1'})
                assert r.ok, r.text()
                return r.json()
            today = date.today().isoformat()
            seed({'operation':'save-patient','patient':{'profile':{'patient':'Тест А','ward':'304'},'admission':today}})
            page = context.new_page()
            page.on('pageerror', lambda e: errors.append(str(e)))
            images = Path(os.environ['UNSLOP_IMAGES']) if 'UNSLOP_IMAGES' in os.environ else None
            probe = os.getenv('UNSLOP_PROBE') == '1'
            if images:
                images.mkdir(parents=True,exist_ok=True)
            page.goto(origin+'/')
            for width in (375,768,1280,1920):
                page.set_viewport_size({'width':width,'height':900})
                for view in ('forms','ward'):
                    if view == 'ward':
                        page.locator('#show-department').click()
                        expect(page.locator('#eva-ward-summary .eu-sync-plate')).to_contain_text('База пациентов загружена')
                    page.wait_for_function('document.documentElement.scrollWidth <= innerWidth')
                    if images:
                        page.screenshot(path=str(images/f'{view}-{width}.png'),animations='disabled')
                page.locator('#ward-back').click()
            page.set_viewport_size({'width':640,'height':450})
            session = context.new_cdp_session(page)
            session.send('Emulation.setDeviceMetricsOverride', {'width':640,'height':450,'screenWidth':1280,'screenHeight':900,'deviceScaleFactor':2,'mobile':False})
            assert page.evaluate('innerWidth === 640 && devicePixelRatio === 2')
            page.locator('#show-department').press('Enter')
            expect(page.locator('#department-view')).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            if images:
                page.screenshot(path=str(images/'ward-2x.png'),animations='disabled')
            focused = page.evaluate('document.activeElement.id')
            page.locator('#ward-back').press('Enter')
            restored = page.evaluate('document.activeElement.id')
            context.set_offline(True)
            page.goto((app/'medication-sheet.html').as_uri())
            page.locator('#show-department').press('Enter')
            expect(page.locator('#eva-ward-summary .eu-sync-plate')).to_contain_text('База пациентов доступна после запуска')
            empty = page.locator('#ward-empty h2').inner_text()
            print('Focus on entry/return:',repr(focused),repr(restored),'Offline heading:',empty,flush=True)
            if images:
                page.screenshot(path=str(images/'ward-offline.png'),animations='disabled')
            if not probe:
                assert focused == 'ward-heading-title', 'Keyboard focus lost entering ward'
                assert restored == 'show-department', 'Keyboard focus lost returning to forms'
                assert empty == 'База пациентов недоступна', 'Offline failure presented as an empty database'
                expect(page.locator('#ward-empty-add')).to_be_hidden()
                expect(page.locator('#ward-refresh')).to_be_visible()
            context.set_offline(False)
            page.route(origin+'/api/patients',lambda route: route.abort(),times=1)
            page.goto(origin+'/')
            page.locator('#show-department').press('Enter')
            retry = page.get_by_role('button',name='Повторить загрузку')
            expect(retry).to_be_visible()
            expect(page.locator('#ward-period-label')).not_to_contain_text('пациентов: 0')
            retry.press('Enter')
            expect(page.locator('#ward-timeline')).to_be_visible()
            expect(page.locator('#ward-heading-title')).to_be_focused()
            assert not outside and not errors and not writes, (outside,errors,writes)
    finally:
        server.terminate()
        server.wait(timeout=10)
