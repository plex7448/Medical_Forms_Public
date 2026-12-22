"""Browser regression. Requires Python playwright + playwright install chromium.
Tests only an isolated copy with empty data; never starts the live project.
"""
from pathlib import Path
import argparse
import shutil
import subprocess
import tempfile
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--case', default='integration', choices=['integration', 'clear', 'restart', 'days', 'format', 'validation'])
parser.add_argument('--locale', default='en-US', choices=['en-US', 'ru-RU'])
parser.add_argument('--screenshot')
args = parser.parse_args()
with tempfile.TemporaryDirectory(prefix='mss-calculator-test-') as temp:
    copy = Path(temp) / 'app'
    shutil.copytree(ROOT, copy, ignore=shutil.ignore_patterns('.git', 'data', 'runtime', '*.log', '__pycache__'))
    # createApp initializes missing data from safe defaults, with no patient records.
    server = subprocess.Popen(['node', '-e', "require(process.argv[1]).createApp(process.argv[2]).then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))", str(copy/'server.cjs'), str(copy)], stdout=subprocess.PIPE, text=True)
    try:
        port = server.stdout.readline().strip()
        assert port.isdigit(), 'Server did not start'
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            context = browser.new_context(viewport={'width': 1440, 'height': 1100}, timezone_id='Europe/Berlin', locale=args.locale)
            page = context.new_page()
            errors = []
            page.on('pageerror', lambda err: errors.append(str(err)))
            if args.case == 'days':
                from datetime import datetime, timezone
                page.clock.install(time=datetime(2026, 11, 24, 18, tzinfo=timezone.utc))
            if args.case != 'integration':
                page.goto((copy/'calculator.html').as_uri())
                frame = page
            else:
                page.goto('http://127.0.0.1:'+port)
                expect(page.locator('#patient-select option')).to_have_count(1)
                page.locator('#tab-calculator').click()
                frame = page.frame_locator('#calculator-frame')
                expect(page.locator('#calculator-panel')).to_be_visible()
                expect(page.locator('#tab-calculator')).to_have_attribute('aria-selected','true')
                child = next(f for f in page.frames if f != page.main_frame)
                assert child.evaluate("() => {try {return !parent.document;} catch (_) {return true;}}"), 'Sandbox must prevent access to patient DOM'
                for selector in ['.patient-context','.patient-panel','#download-docx','#print','#open-scales','#open-catalog']:
                    expect(page.locator(selector)).to_be_hidden()
            def date(selector, value):
                field = frame.locator(selector)
                field.fill(value)
                field.press('Tab')
            date('#startInput','28.02.2024')
            date('#endInput','01.03.2024')
            expect(frame.locator('#daysOut')).to_have_text('3')
            if args.case == 'format':
                expect(frame.locator('#startInput')).to_have_value('28.02.2024')
                expect(frame.locator('#endInput')).to_have_value('01.03.2024')
                expect(frame.locator('#startOut')).to_have_text('28.02.2024')
                expect(frame.locator('#endOut')).to_have_text('01.03.2024')
                frame.locator('#clearBtn').click()
                frame.get_by_role('button', name='01.03.2024', exact=True).click()
                frame.get_by_role('button', name='28.02.2024', exact=True).click()
                expect(frame.locator('#startInput')).to_have_value('28.02.2024')
                expect(frame.locator('#endInput')).to_have_value('01.03.2024')
                expect(frame.locator('#daysOut')).to_have_text('3')
                frame.locator('#clearBtn').click()
                frame.locator('#startInput').fill('28.02.2024')
                frame.get_by_role('button', name='01.03.2024', exact=True).click()
                expect(frame.locator('#endInput')).to_have_value('01.03.2024')
            elif args.case == 'validation':
                for invalid in ['2024-03-01', '1.03.2024', '31.04.2024', '29.02.2023', '01.01.0000']:
                    date('#endInput', invalid)
                    expect(frame.locator('#endError')).to_be_visible()
                    expect(frame.locator('#endOut')).to_have_text('выберите дату')
                    expect(frame.locator('#daysOut')).to_have_text('—')
                date('#endInput', '29.02.2024')
                expect(frame.locator('#endError')).to_be_hidden()
                expect(frame.locator('#daysOut')).to_have_text('2')

                frame.locator('#clearBtn').click()
                date('#startInput', '31.12.9999')
                assert frame.get_by_role('button', name='01.01.10000', exact=True).count() == 0
                frame.locator('#daysInput').fill('2')
                frame.locator('#daysInput').press('Tab')
                expect(frame.locator('#daysOut')).to_have_text('—')
                expect(frame.locator('#endInput')).to_have_value('')
                expect(frame.locator('#daysError')).to_be_visible()
                frame.locator('#daysInput').fill('1')
                frame.locator('#daysInput').press('Tab')
                expect(frame.locator('#endOut')).to_have_text('31.12.9999')
                expect(frame.locator('#daysError')).to_be_hidden()

                frame.locator('#clearBtn').click()
                date('#endInput', '02.01.0001')
                frame.locator('#daysInput').fill('2')
                frame.locator('#daysInput').press('Tab')
                expect(frame.locator('#startOut')).to_have_text('01.01.0001')
                expect(frame.locator('#prevBtn')).to_be_disabled()
            elif args.case == 'clear':
                date('#endInput','')
                expect(frame.locator('#endOut')).to_have_text('выберите дату')
                expect(frame.locator('#daysOut')).to_have_text('—')
                expect(frame.locator('#daysInput')).to_have_value('')
                date('#startInput','')
                expect(frame.locator('#startOut')).to_have_text('—')
            elif args.case == 'restart':
                frame.locator('#grid0 button:not(.empty)').first.click()
                expect(frame.locator('#daysOut')).to_have_text('—')
                expect(frame.locator('#daysInput')).to_have_value('')
            elif args.case == 'days':
                frame.locator('#clearBtn').click()
                frame.locator('#daysInput').fill('2')
                frame.locator('#daysInput').press('Tab')
                expect(frame.locator('#daysOut')).to_have_text('2')
                expect(frame.locator('#startInput')).to_have_value('24.11.2026')
                expect(frame.locator('#endInput')).to_have_value('25.11.2026')
                assert frame.locator('#grid0 .endpoint, #grid1 .endpoint').count() == 2, 'Both calendar endpoints must be highlighted'
                date('#endInput', frame.locator('#startInput').input_value())
                expect(frame.locator('#daysOut')).to_have_text('1')
            else:
                date('#startInput','01.03.2024')
                date('#endInput','01.03.2024')
                expect(frame.locator('#daysOut')).to_have_text('1')
                date('#startInput','05.03.2024')
                expect(frame.locator('#startInput')).to_have_value('01.03.2024')
                expect(frame.locator('#endInput')).to_have_value('05.03.2024')
                expect(frame.locator('#startOut')).to_have_text('01.03.2024')
                expect(frame.locator('#endOut')).to_have_text('05.03.2024')
                expect(frame.locator('#daysOut')).to_have_text('5')
                for key in ['medications','research','consent','blood','vk']:
                    page.locator('#tab-'+key).click()
                    expect(page.locator('#'+key+'-panel')).to_be_visible()
                    expect(page.locator('#calculator-panel')).to_be_hidden()
                    expect(page.locator('.patient-context')).to_be_visible()
                    expect(page.locator('#download-docx')).to_be_visible()
                page.locator('#tab-vk').press('End')
                expect(page.locator('#tab-calculator')).to_be_focused()
                expect(frame.locator('#daysOut')).to_have_text('5')
                page.locator('#tab-calculator').press('Home')
                expect(page.locator('#tab-medications')).to_be_focused()
                page.locator('#tab-calculator').click()
                page.locator('#tab-calculator').press('ArrowLeft')
                expect(page.locator('#tab-vk')).to_be_focused()
                expect(page.locator('#department-view')).to_be_hidden()
                page.locator('#tab-vk').press('ArrowRight')
                expect(page.locator('#tab-calculator')).to_be_focused()
                expect(frame.locator('#daysOut')).to_have_text('5')
                if args.screenshot:
                    page.screenshot(path=args.screenshot, full_page=True)
                page.set_viewport_size({'width':390,'height':844})
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Mobile page overflows'
                expect(frame.locator('#startInput')).to_be_visible()
                if args.screenshot:
                    shot = Path(args.screenshot)
                    page.screenshot(path=str(shot.with_name(shot.stem+'-mobile'+shot.suffix)), full_page=True)
                # Same tab works without a server, inside the single-file bundle.
                context.set_offline(True)
                page.goto((copy/'medication-sheet.html').as_uri())
                page.locator('#tab-calculator').click()
                frame = page.frame_locator('#calculator-frame')
                date('#startInput','31.12.2024')
                date('#endInput','01.01.2025')
                expect(frame.locator('#startOut')).to_have_text('31.12.2024')
                expect(frame.locator('#endOut')).to_have_text('01.01.2025')
                expect(frame.locator('#daysOut')).to_have_text('2')
                frame.locator('#clearBtn').click()
                expect(frame.locator('#daysOut')).to_have_text('—')
            assert not errors, errors
            browser.close()
        print(f'Calculator browser {args.case} ({args.locale}): OK (isolated empty-data copy)')
    finally:
        server.terminate()
        server.wait(timeout=10)
