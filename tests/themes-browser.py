"""Theme selection in server and single-file builds, with no network writes."""
from io import BytesIO
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
from zipfile import ZipFile
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
KEY = 'medical-forms-theme'
COLORS = {'eva': 'rgb(12, 9, 10)', 'light': 'rgb(244, 246, 248)', 'graphite': 'rgb(18, 22, 29)',
          'paper': 'rgb(245, 240, 230)', 'mint': 'rgb(231, 244, 239)', 'navy': 'rgb(13, 25, 45)',
          'neutral-black': 'rgb(24, 24, 24)', 'neutral-white': 'rgb(248, 248, 248)'}
NEUTRAL = ('neutral-black', 'neutral-white')


def css(locator, property_name):
    return locator.evaluate('(el, name) => getComputedStyle(el).getPropertyValue(name)', property_name)


def grayscale(value):
    assert value.startswith('rgb('), f'Expected an opaque color: {value}'
    return len(set(value[4:-1].split(', '))) == 1


def document_xml(page):
    data = page.evaluate('''() => Array.from(FormExport.generateDocx({}, [{
        name: 'Тестовое назначение', start: '2024-08-05', frequency: 1, times: ['08:00']
    }], '2024-08-05', 7, []))''')
    with ZipFile(BytesIO(bytes(data))) as package:
        assert package.testzip() is None
        return package.read('word/document.xml')


with tempfile.TemporaryDirectory(prefix='mss-themes-') as tmp:
    app = Path(tmp) / 'app'
    shutil.copytree(ROOT, app, ignore=shutil.ignore_patterns('.git', 'data', 'runtime', '*.log', '__pycache__'))
    subprocess.run([sys.executable, app/'scripts/build-calculator.py'], check=True)
    server = subprocess.Popen(['node', '-e', "require(process.argv[1]).createApp().then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))", str(app/'server.cjs')], stdout=subprocess.PIPE, text=True)
    try:
        assert server.stdout is not None
        origin = 'http://127.0.0.1:' + server.stdout.readline().strip()
        assert origin.rsplit(':', 1)[1].isdigit(), 'The local app did not start'
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for url, width in ((origin+'/', 1440), ((app/'medication-sheet.html').as_uri(), 360)):
                context = browser.new_context(viewport={'width': width, 'height': 850}, reduced_motion='reduce')
                outbound, writes, errors = [], [], []
                def route_local(route):
                    if not route.request.url.startswith((origin+'/', 'file://', 'data:', 'blob:')):
                        outbound.append(route.request.url)
                        return route.abort()
                    if route.request.method != 'GET':
                        writes.append(route.request.url)
                    return route.continue_()
                context.route('**/*', route_local)
                page = context.new_page()
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.goto(url)
                picker = page.get_by_label('Оформление')
                expect(picker).to_be_visible(timeout=2000)
                expect(picker).to_have_value('eva')
                assert picker.locator('option').evaluate_all('(options) => options.map(o => o.value)') == list(COLORS)
                page.locator('#tab-research').click()
                page.locator('.patient-panel summary').click()
                patient = page.locator('#patient')
                patient.fill('Тестовый пациент')
                for name, color in COLORS.items():
                    picker.select_option(name)
                    expect(page.locator('html')).to_have_attribute('data-theme', name)
                    expect(page.locator('body')).to_have_css('background-color', color)
                    expect(page.locator('#tab-research')).to_have_attribute('aria-selected', 'true')
                    expect(patient).to_have_value('Тестовый пациент')
                    if name in NEUTRAL:
                        for item in (page.locator('.topbar'), page.locator('.patient-panel'), picker,
                                     page.locator('#tab-research'), page.locator('#tab-medications'), patient):
                            colors = css(item, 'background-color'), css(item, 'color')
                            assert all(map(grayscale, colors)), (name, item, colors)
                        expect(page.locator('#tab-research')).not_to_have_css(
                            'background-color', css(page.locator('#tab-medications'), 'background-color'))
                        patient.focus()
                        expect(patient).to_have_css('outline-style', 'solid')
                        assert grayscale(css(patient, 'outline-color'))
                    if name in ('paper', 'mint', *NEUTRAL):
                        background = 'background-color'
                        expect(page.locator('#age')).to_be_enabled()
                        enabled = page.locator('#age').evaluate('(el) => getComputedStyle(el).backgroundColor')
                        page.locator('#birth').evaluate("el => {el.value='1990-03-07'; el.dispatchEvent(new Event('input',{bubbles:true}));}")
                        expect(page.locator('#age')).to_be_disabled()
                        expect(page.locator('#age')).not_to_have_css(background, enabled)
                        page.locator('#birth').evaluate("el => {el.value=''; el.dispatchEvent(new Event('input',{bubbles:true}));}")
                        page.locator('#tab-medications').click()
                        page.locator('#view-start').evaluate("el => {el.value='2024-08-05'; el.dispatchEvent(new Event('change',{bubbles:true}));}")
                        weekday = page.locator('#head th.day-col:not(.weekend):not(.today-head)').first
                        weekend = page.locator('#head th.day-col.weekend:not(.today-head)').first
                        assert weekday.evaluate('(el) => getComputedStyle(el).backgroundColor') != weekend.evaluate('(el) => getComputedStyle(el).backgroundColor')
                        if name in NEUTRAL:
                            for item in (weekday, weekend, page.locator('#editor td').first):
                                assert grayscale(css(item, 'background-color')) and grayscale(css(item, 'color'))
                        page.locator('#tab-research').click()
                    bounds = picker.bounding_box()
                    assert bounds and bounds['x'] + bounds['width'] <= width
                page.locator('#tab-calculator').click()
                frame = page.frame_locator('#calculator-frame')
                frame.locator('#startInput').fill('28.02.2024')
                frame.locator('#startInput').press('Tab')
                frame.locator('#endInput').fill('01.03.2024')
                frame.locator('#endInput').press('Tab')
                for name, color in COLORS.items():
                    picker.select_option(name)
                    expect(frame.locator('body')).to_have_css('background-color', color)
                    expect(frame.locator('#daysOut')).to_have_text('3')
                    if name in NEUTRAL:
                        endpoint = frame.locator('.grid .endpoint').first
                        assert grayscale(css(endpoint, 'color')) and grayscale(css(endpoint, 'background-color'))
                frame.locator('body').evaluate("window.dispatchEvent(new MessageEvent('message', {data:{type:'medical-forms-theme', theme:'light'}, source:window}))")
                expect(frame.locator('body')).to_have_css('background-color', COLORS[NEUTRAL[-1]])
                for name in ('navy', *NEUTRAL):
                    picker.select_option(name)
                    page.reload()
                    expect(picker).to_have_value(name)
                    expect(page.locator('body')).to_have_css('background-color', COLORS[name])
                    page.locator('#tab-calculator').click()
                    expect(frame.locator('body')).to_have_css('background-color', COLORS[name])
                # The dedicated EVA widgets remain available in the existing themes;
                # neutral themes use the same ward state via the native controls.
                page.locator('#show-department').click()
                ward_span = page.locator('#ward-span')
                expect(ward_span).to_be_visible(timeout=2000)
                ward_span.select_option('7')
                picker.select_option('neutral-black')
                expect(ward_span).to_have_value('7')
                assert grayscale(css(ward_span, 'background-color'))
                picker.select_option('eva')
                expect(page.locator('#eva-ward-range')).to_be_visible()
                expect(ward_span).to_be_hidden()
                page.locator('#ward-back').click()
                page.locator('#tab-medications').click()
                baseline_docx = document_xml(page)
                assert 'Тестовое назначение'.encode() in baseline_docx
                for name in NEUTRAL:
                    picker.select_option(name)
                    assert document_xml(page) == baseline_docx, f'DOCX changed for {name}'
                picker.select_option('eva')
                page.emulate_media(media='print')
                page.evaluate("dispatchEvent(new Event('beforeprint'))")
                paper = page.locator('.official-page').first
                expect(paper).to_be_visible()
                def print_css():
                    return paper.evaluate("el => [el, ...el.querySelectorAll('*')].map(e => {const s=getComputedStyle(e); return [s.backgroundColor,s.color,s.fontFamily]})")
                before = print_css()
                for name in COLORS:
                    picker.evaluate('(element, value) => {element.value=value; element.dispatchEvent(new Event("change", {bubbles:true}));}', name)
                    assert print_css() == before, f'Print colors or fonts changed for {name}'
                page.emulate_media(media='screen')
                page.evaluate('(key) => localStorage.setItem(key,"bogus")', KEY)
                page.reload()
                expect(picker).to_have_value('eva')
                assert not errors and not outbound and not writes, (errors, outbound, writes)
                context.close()
            blocked_storage = browser.new_context()
            blocked_storage.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Denied', 'SecurityError'); } });")
            page = blocked_storage.new_page()
            page.goto(origin+'/')
            picker = page.get_by_label('Оформление')
            expect(picker).to_have_value('eva')
            picker.select_option('light')
            expect(page.locator('body')).to_have_css('background-color', COLORS['light'])
            browser.close()
        print('Themes: all presets, grayscale controls and states, calculator sync, reload, mobile, unchanged print/DOCX and no outbound traffic or writes.')
    finally:
        server.terminate()
        server.wait(timeout=10)
