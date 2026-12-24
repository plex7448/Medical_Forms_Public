"""Visual and interaction smoke test on an empty loopback installation."""
from pathlib import Path
import os
import shutil
import subprocess
import tempfile
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
shots = os.getenv('MSS_SCREENSHOTS')
with tempfile.TemporaryDirectory(prefix='mss-eva-') as tmp:
    app = Path(tmp) / 'app'
    shutil.copytree(ROOT, app, ignore=shutil.ignore_patterns('data', 'runtime', '*.log', '__pycache__'))
    server = subprocess.Popen(['node', '-e', "require(process.argv[1]).createApp().then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))", str(app/'server.cjs')], stdout=subprocess.PIPE, text=True)
    try:
        origin = 'http://127.0.0.1:' + server.stdout.readline().strip()
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            context = browser.new_context(viewport={'width': 1440, 'height': 1000}, accept_downloads=True)
            outbound, errors = [], []
            def local_only(route):
                if route.request.url.startswith((origin+'/', 'file://', 'data:', 'blob:')):
                    route.continue_()
                else:
                    outbound.append(route.request.url)
                    route.abort()
            context.route('**/*', local_only)
            page = context.new_page()
            page.on('pageerror', lambda e: errors.append(str(e)))
            def shot(name):
                if shots:
                    page.screenshot(path=str(Path(shots)/f'{name}.png'), animations='disabled')
            for url in [origin+'/', (app/'medication-sheet.html').as_uri()]:
                page.goto(url)
                expect(page.locator('body')).to_have_css('background-color', 'rgb(12, 9, 10)')
                expect(page.locator('#tab-medications')).to_have_css('border-radius', '0px')
                expect(page.locator('#tab-medications .lcars-tab-code')).to_be_visible()
                for tab in ['research', 'consent', 'blood', 'vk', 'medications']:
                    page.locator('#tab-'+tab).click()
                    expect(page.locator('#'+tab+'-panel')).to_be_visible()
                shot('mss-main')
                page.locator('#open-scales').click()
                expect(page.locator('#scales-dialog')).to_be_visible()
                expect(page.locator('#scales-dialog')).to_have_css('background-color', 'rgb(29, 21, 22)')
                empty = page.locator('[data-scale-field=urea]')
                filled = page.locator('[data-scale-field=melena]')
                empty_color = empty.evaluate('(el) => getComputedStyle(el).backgroundColor')
                assert empty_color != filled.evaluate('(el) => getComputedStyle(el).backgroundColor')
                empty.fill('6')
                expect(empty).not_to_have_css('background-color', empty_color)
                empty.clear()
                expect(empty).to_have_css('background-color', empty_color)
                page.locator('[data-scale-choice=four]').click()
                expect(page.locator('#scale-result')).to_contain_text('Подтвердите')
                page.locator('#scale-confirm').check()
                expect(page.locator('#scale-result')).to_contain_text('16 баллов')
                page.locator('[data-scale-field=eyes]').select_option('3')
                expect(page.locator('#scale-confirm')).not_to_be_checked()
                expect(page.locator('#scale-result')).to_contain_text('Подтвердите')
                page.locator('#scale-confirm').check()
                expect(page.locator('#scale-result')).to_contain_text('15 баллов')
                page.keyboard.press('Escape')
                page.locator('#show-department').click()
                expect(page.locator('#department-view')).to_be_visible()
                shot('mss-ward')
                page.locator('#ward-back').click()
                page.locator('#tab-calculator').click()
                frame = page.frame_locator('#calculator-frame')
                expect(frame.locator('body')).to_have_css('background-color', 'rgb(12, 9, 10)')
                frame.locator('#startInput').fill('28.02.2024')
                frame.locator('#startInput').press('Tab')
                frame.locator('#endInput').fill('01.03.2024')
                frame.locator('#endInput').press('Tab')
                expect(frame.locator('#daysOut')).to_have_text('3')
                shot('mss-calculator')
                page.set_viewport_size({'width': 390, 'height': 844})
                for tab in ['calculator','medications','research','consent','blood','vk']:
                    page.locator('#tab-'+tab).click()
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'Mobile viewport overflow: {tab}'
                    if tab == 'medications':
                        shot('mss-mobile')
                department = page.get_by_role('button', name='Отделение ↗')
                expect(page.locator('[role=tablist] #show-department')).to_have_count(0)
                box = department.bounding_box()
                assert box and box['x'] + box['width'] <= 390
                department.press('Enter')
                expect(page.locator('#ward-heading-title')).to_be_focused()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                page.locator('#ward-back').click()
                page.set_viewport_size({'width': 1440, 'height': 1000})
            page.goto(origin+'/')
            page.emulate_media(media='print')
            page.evaluate("dispatchEvent(new Event('beforeprint'))")
            paper = page.locator('.official-page').first
            expect(paper).to_be_visible()
            expect(page.locator('.topbar')).to_be_hidden()
            snapshot = "el => [el.outerHTML, ...[el,...el.querySelectorAll('*')].map(e => getComputedStyle(e).cssText || [...getComputedStyle(e)].map(k => getComputedStyle(e).getPropertyValue(k)))]"
            themed_print = paper.evaluate(snapshot)
            page.locator('link[href="evangelion.css"]').evaluate('e => e.disabled = true')
            assert paper.evaluate(snapshot) == themed_print, 'Screen theme leaked into document print styles'
            page.emulate_media(media='screen')
            page.goto((app/'calculator.html').as_uri())
            expect(page.locator('body')).to_have_css('background-color', 'rgb(12, 9, 10)')
            assert not outbound, outbound
            assert not errors, errors
            browser.close()
        print('Evangelion screen theme, all tabs, calculator, mobile and no outbound requests: OK')
    finally:
        server.terminate()
        server.wait(timeout=10)
