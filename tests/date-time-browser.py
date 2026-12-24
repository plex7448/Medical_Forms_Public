"""Main-app date/time entry in en-US Chromium, using only synthetic data."""
from pathlib import Path
import json
import re
import shutil
import subprocess
import tempfile
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix='mss-date-time-browser-') as tmp, sync_playwright() as pw:
    app = Path(tmp) / 'app'
    shutil.copytree(ROOT, app, ignore=shutil.ignore_patterns('.git', 'data', 'runtime', 'node_modules', '__pycache__'))
    server = subprocess.Popen(['node', '-e', "require(process.argv[1]).createApp().then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))", str(app/'server.cjs')], stdout=subprocess.PIPE, text=True)
    try:
        port = server.stdout.readline().strip()
        assert port.isdigit(), 'Local server did not start'
        origin = f'http://127.0.0.1:{port}'
        browser = pw.chromium.launch()
        context = browser.new_context(locale='en-US', timezone_id='America/Los_Angeles')
        context.grant_permissions(['clipboard-read', 'clipboard-write'], origin=origin)
        errors, writes = [], []
        context.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin+'/') else route.abort())
        response = context.request.post(origin+'/api/patients', headers={'X-Medical-Forms': '1'}, data={
            'operation': 'save-patient', 'patient': {
                'profile': {'patient': 'Synthetic Patient', 'birth': '1988-08-21'}, 'admission': '2026-03-01',
                'forms': {'viewStart': '2026-03-10', 'medications': [{'name': 'Sample order', 'start': '2026-03-12', 'times': ['13:24']}]}}})
        assert response.ok, response.text()
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('request', lambda request: writes.append(request.url) if request.method == 'POST' else None)
        page.goto(origin+'/')
        page.locator('#patient-select').select_option(response.json()['patientId'])
        page.locator('.patient-panel summary').click()

        birth = page.get_by_role('textbox', name='Дата рождения', exact=True)
        expect(birth).to_have_value('21.08.1988', timeout=1500)
        birth.fill('29.02.2024')
        birth.press('Tab')
        expect(page.locator('#birth')).to_have_value('2024-02-29')
        expect(page.locator('#patient-save-status')).to_contain_text('Сохранено в patients.json')
        assert json.loads((app/'data/patients.json').read_text())['patients'][0]['profile']['birth'] == '2024-02-29'
        writes.clear()
        birth.press('ControlOrMeta+a')
        birth.press('Backspace')
        birth.press_sequentially('22.08.')
        birth.press('Tab')
        expect(birth).to_have_attribute('aria-invalid', 'true')
        expect(page.locator('#birth')).to_have_value('2024-02-29')
        birth.fill('29.02.2025')
        birth.press('Tab')
        expect(birth).to_have_attribute('aria-invalid', 'true')
        expect(page.locator('#birth')).to_have_value('2024-02-29')
        page.wait_for_timeout(900)
        assert not writes, writes
        birth.fill('')
        expect(page.locator('#birth')).to_have_value('2024-02-29')
        birth.press('Tab')
        expect(page.locator('#birth')).to_have_value('')
        expect(page.locator('#patient-save-status')).to_contain_text('Сохранено в patients.json')
        assert json.loads((app/'data/patients.json').read_text())['patients'][0]['profile']['birth'] == ''
        page.locator('#birth').evaluate("el => { el.min = '2024-09-07'; el.max = '2024-12-31'; el.value = '2024-09-07'; }")
        expect(birth).to_have_value('07.09.2024')
        birth.fill('01.01.2025')
        expect(birth).to_have_attribute('aria-invalid', 'true')
        expect(page.locator('#birth')).to_have_value('2024-09-07')
        calendar_button = page.get_by_role('button', name='Открыть календарь: Дата рождения', exact=True)
        calendar_button.click()
        calendar = page.get_by_role('dialog', name='Выберите дату')
        expect(calendar.locator('[data-calendar-date="2024-09-06"]')).to_be_disabled()
        expect(calendar.get_by_role('button', name='07.09.2024', exact=True)).to_be_focused()
        calendar.locator('[data-calendar-date="2024-09-07"]').press('ArrowRight')
        calendar.locator('[data-calendar-date="2024-09-08"]').press('Enter')
        expect(birth).to_be_focused()
        expect(birth).to_have_value('08.09.2024')
        expect(page.locator('#birth')).to_have_value('2024-09-08')
        page.locator('#birth').evaluate('el => el.disabled = true')
        expect(birth).to_be_disabled()
        expect(calendar_button).to_be_disabled()
        assert page.locator('input:is([type=date], [type=time]):visible').count() == 0

        saved_time = page.get_by_role('textbox', name='Время приёма 1, препарат 1', exact=True)
        expect(saved_time).to_have_value('13:24')
        saved_native = page.locator('#rows [data-time="0"]').first
        saved_time.press('ControlOrMeta+a')
        saved_time.press('Backspace')
        expect(saved_time).to_have_value(':', timeout=1500)
        expect(saved_native).to_have_value('13:24')
        for digit, draft in [('0', '0:'), ('7', '07:'), ('3', '07:3'), ('0', '07:30')]:
            saved_time.press(digit)
            expect(saved_time).to_have_value(draft)
        expect(saved_native).to_have_value('13:24')
        saved_time.press('Tab')
        expect(saved_time).to_have_value('07:30')
        expect(saved_native).to_have_value('07:30')
        expect(page.locator('#patient-save-status')).to_contain_text('Сохранено в patients.json')
        assert json.loads((app/'data/patients.json').read_text())['patients'][0]['forms']['medications'][0]['times'] == ['07:30']

        for pasted, expected in [('1945', '19:45'), ('18:45', '18:45')]:
            page.evaluate('value => navigator.clipboard.writeText(value)', pasted)
            saved_time.press('ControlOrMeta+a')
            saved_time.press('ControlOrMeta+v')
            expect(saved_time).to_have_value(expected)
            assert saved_native.input_value() != expected
            saved_time.press('Enter')
            expect(saved_native).to_have_value(expected)
            expect(page.locator('#patient-save-status')).to_contain_text('Сохранено в patients.json')
            assert json.loads((app/'data/patients.json').read_text())['patients'][0]['forms']['medications'][0]['times'] == [expected]

        writes.clear()
        for position, key in [(2, 'Delete'), (3, 'Backspace')]:
            saved_time.evaluate('(el, position) => el.setSelectionRange(position, position)', position)
            saved_time.press(key)
            expect(saved_time).to_have_value('18:45')
        saved_time.press('Home')
        saved_time.press('ArrowRight')
        saved_time.press('Delete')
        expect(saved_time).to_have_value('1:45')
        expect(saved_native).to_have_value('18:45')
        saved_time.press('7')
        expect(saved_time).to_have_value('17:45')
        saved_time.press('Tab')
        expect(page.locator('#patient-save-status')).to_contain_text('Сохранено в patients.json')
        assert json.loads((app/'data/patients.json').read_text())['patients'][0]['forms']['medications'][0]['times'] == ['17:45']

        writes.clear()
        for draft in ['093', '2400', '1260', '09300']:
            saved_time.press('ControlOrMeta+a')
            saved_time.press('Backspace')
            saved_time.press_sequentially(draft)
            if draft == '09300':
                expect(saved_time).to_have_value('09:300')
            saved_time.press('Tab')
            expect(saved_time).to_have_attribute('aria-invalid', 'true')
            assert not saved_time.evaluate('el => el.validity.valid')
            expect(saved_native).to_have_value('17:45')
        page.wait_for_timeout(900)
        assert not writes, writes
        assert json.loads((app/'data/patients.json').read_text())['patients'][0]['forms']['medications'][0]['times'] == ['17:45']

        page.locator('#print').click()
        assert page.locator('#result').is_hidden(), 'Invalid time must block preview, not print the last committed time'
        expect(saved_time).to_be_focused()
        page.locator('#download-docx').click()
        expect(saved_time).to_be_focused()
        saved_time.fill('13:24')
        page.locator('#add').click()
        new_date = page.get_by_role('textbox', name='Дата назначения 2', exact=True)
        expect(new_date).to_have_value('10.03.2026')
        new_date.fill('15.03.2026')
        expect(page.locator('#rows [data-field="start"]').last).to_have_value('2026-03-15')
        row = page.locator('#rows tr').last
        row.locator('[data-field="name"]').fill('Second sample order')
        row.locator('[data-field="frequency"]').select_option('2')
        new_time = row.get_by_role('textbox', name='Время приёма 2, препарат 2', exact=True)
        expect(new_time).to_have_value(':')
        new_time.fill('24:00')
        expect(new_time).to_have_attribute('aria-invalid', 'true')
        expect(row.locator('[data-time="1"]')).to_have_value('')
        new_time.fill('00:05')
        new_time.press('Tab')
        expect(row.locator('[data-time="1"]')).to_have_value('00:05')
        new_time.press('ControlOrMeta+a')
        new_time.press('Delete')
        expect(new_time).to_have_value(':')
        expect(row.locator('[data-time="1"]')).to_have_value('00:05')
        new_time.press('Tab')
        expect(row.locator('[data-time="1"]')).to_have_value('')
        new_time.fill('23:06')
        new_time.press('Tab')
        expect(row.locator('[data-time="1"]')).to_have_value('23:06')
        period_start = page.get_by_role('textbox', name='Первый день листа', exact=True)
        period_start.fill('11.03.2026')
        period_start.press('Tab')
        expect(page.locator('#rows [data-day="2026-03-11"]').first).to_be_visible()
        page.locator('#next').click()
        expect(period_start).to_have_value('25.03.2026')
        page.locator('#prev').click()
        expect(period_start).to_have_value('11.03.2026')

        page.locator('#tab-research').click()
        page.locator('#add-research').click()
        study = page.locator('#research-rows tr').last
        study.get_by_role('textbox', name='Дата выполнения', exact=True).fill('18.03.2026')
        study_time = study.get_by_role('textbox', name='Время выполнения', exact=True)
        study_time.fill('2107')
        study_time.press('Tab')
        expect(study_time).to_have_value('21:07')
        expect(study.locator('[data-study-field="performedDate"]')).to_have_value('2026-03-18')
        expect(study.locator('[data-study-field="performedTime"]')).to_have_value('21:07')

        page.locator('#open-catalog').click()
        catalog = page.locator('#catalog-dialog')
        catalog.get_by_role('textbox', name='Приём 1', exact=True).fill('1837')
        catalog.get_by_role('textbox', name='Приём 1', exact=True).press('Tab')
        catalog.locator('#preset-frequency').select_option('2')
        expect(catalog.get_by_role('textbox', name='Приём 1', exact=True)).to_have_value('18:37')
        expect(catalog.get_by_role('textbox', name='Приём 2', exact=True)).to_have_value(':')
        catalog.locator('#preset-name').fill('Synthetic catalog order')
        catalog_time = catalog.get_by_role('textbox', name='Приём 1', exact=True)
        catalog_time.fill('06:37 PM')
        catalog.locator('#catalog-use').click()
        expect(catalog).to_be_visible(timeout=1500)
        expect(catalog_time).to_be_focused()
        catalog_time.fill('18:37')
        page.keyboard.press('Escape')
        expect(catalog).to_be_hidden()

        page.locator('#tab-medications').click()
        page.locator('#open-medication-sheet-templates').click()
        template = page.locator('#sheet-templates-dialog')
        template.get_by_role('button', name='Создать с нуля').click()
        template_time = template.locator('#sheet-template-rows').get_by_role('textbox', name='Приём 1', exact=True)
        template_time.fill('2217')
        template_time.press('Tab')
        expect(template_time).to_have_value('22:17')
        expect(template.locator('[data-template-time]')).to_have_value('22:17')
        page.locator('#sheet-template-close').click()

        page.locator('#patient-quick-event').click()
        ward = page.locator('#event-editor-dialog')
        expect(ward).to_be_visible()
        ward_date = ward.get_by_role('textbox', name='Дата', exact=True)
        ward_time = ward.get_by_role('textbox', name='Время', exact=True)
        expect(ward_date).to_have_value(re.compile(r'^\d{2}\.\d{2}\.\d{4}$'))
        ward.get_by_role('button', name='Открыть календарь: Дата', exact=True).click()
        expect(calendar).to_be_visible()
        calendar.get_by_role('button', name='Очистить').click()
        expect(calendar).to_be_visible()  # Required date cannot be cleared in the picker.
        calendar.get_by_label('Дата (ДД.ММ.ГГГГ)').fill('20.03.2026')
        calendar.get_by_role('button', name='Применить').click()
        expect(ward_date).to_have_value('20.03.2026')
        expect(ward_date).to_be_focused()
        ward.locator('#ee-title').fill('Synthetic event')
        ward_time.fill('12:77')
        ward.locator('button[type=submit]').click()
        expect(ward).to_be_visible()
        expect(ward_time).to_be_focused()
        ward_time.fill('2359')
        ward.locator('button[type=submit]').click()
        expect(ward).to_be_hidden()
        data = json.loads((app/'data/patients.json').read_text())['patients'][0]
        assert data['forms']['viewStart'] == '2026-03-11'
        assert data['forms']['medications'][-1]['start'] == '2026-03-15'
        assert data['forms']['medications'][-1]['times'][1] == '23:06'
        assert data['forms']['studies'][-1]['performedDate'] == '2026-03-18'
        assert data['forms']['studies'][-1]['performedTime'] == '21:07'
        assert data['events'][0]['date'] == '2026-03-20'
        assert data['events'][0]['time'] == '23:59'
        assert not errors, errors
        browser.close()
    finally:
        server.terminate()
        server.wait(timeout=10)
print('Main-app date/time browser checks passed (en-US Chromium)')
