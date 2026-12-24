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
            page.goto(origin+'/')
            page.locator('#show-department').click()
            tiles = page.locator('#eva-ward-summary .eu-sync-ro b')
            expect(tiles).to_have_text(['1','1','0'])
            expect(page.locator('#eva-ward-summary .eu-sync-plate')).to_contain_text('База пациентов загружена')
            p = seed({'operation':'save-patient','patient':{'profile':{'patient':'Тест Б','ward':'305'},'admission':today}})
            seed({'operation':'save-event','patientId':p['patientId'],'event':{'kind':'diary','date':today,'title':'Тестовая запись'}})
            page.locator('#ward-refresh').click()
            expect(tiles).to_have_text(['2','2','1'])
            def check_range():
                group = page.locator('#eva-ward-range')
                header = page.locator('#ward-timeline-head .ward-day-head')
                expect(header).to_have_count(14)
                for n in ('56','7','28','14'):
                    button = group.get_by_text(n, exact=True)
                    button.click()
                    expect(header).to_have_count(int(n))
                    expect(page.locator('#ward-span')).to_have_value(n)
                group.get_by_text('14',exact=True).press('ArrowLeft')
                expect(group.get_by_text('7',exact=True)).to_be_focused()
                group.get_by_text('7',exact=True).press('Space')
                expect(header).to_have_count(7)
            if os.getenv('MSS_EVA_SCREENSHOT'):
                page.screenshot(path=os.environ['MSS_EVA_SCREENSHOT'], animations='disabled')
            check_range()
            page.set_viewport_size({'width':390,'height':844})
            page.wait_for_function('document.documentElement.scrollWidth <= innerWidth')
            expect(page.locator('#eva-ward-summary .eu-sync-plate')).to_be_visible()
            expect(page.locator('#ward-timeline')).to_be_visible()
            page.set_viewport_size({'width':1440,'height':850})
            context.set_offline(True)
            page.goto((app/'medication-sheet.html').as_uri())
            page.locator('#show-department').click()
            expect(page.locator('#eva-ward-summary .eu-sync-plate')).to_contain_text('База пациентов доступна после запуска')
            expect(page.locator('#eva-ward-summary .eu-sync-plate')).to_have_attribute('data-tone','alert')
            expect(tiles).to_have_text(['—','—','—'])
            check_range()
            assert not page.locator('#department-view .eu-bc').count()
            assert not outside and not errors and not writes, (outside,errors,writes)
        print('EVA ward: counters and refresh, status, four ranges, keyboard, mobile, and offline bundle passed.')
    finally:
        server.terminate()
        server.wait(timeout=10)
