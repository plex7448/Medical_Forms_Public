"""Exercise the sheet template dialogs using an isolated loopback app and synthetic forms."""
from pathlib import Path
import json
import shutil
import subprocess
import tempfile
from contextlib import contextmanager
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
HEADERS = {'X-Medical-Forms': '1'}


@contextmanager
def server(app):
    proc = subprocess.Popen(['node', '-e', "require(process.argv[1]).createApp().then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))", str(app/'server.cjs')], stdout=subprocess.PIPE, text=True)
    try:
        assert proc.stdout is not None
        port = proc.stdout.readline().strip()
        assert port.isdigit(), 'Local server did not start'
        yield f'http://127.0.0.1:{port}'
    finally:
        proc.terminate()
        proc.wait(timeout=10)


def values(page, selector):
    return page.locator(selector).evaluate_all('(elements) => elements.map(e => e.value)')


with tempfile.TemporaryDirectory(prefix='mss-sheet-templates-browser-') as tmp, sync_playwright() as pw:
    app = Path(tmp)/'app'
    shutil.copytree(ROOT, app, ignore=shutil.ignore_patterns('.git', 'data', 'runtime', '*.log', '__pycache__'))
    browser = pw.chromium.launch()
    patient_file = app/'data/patients.json'
    with server(app) as origin:
        context = browser.new_context(viewport={'width': 390, 'height': 850})
        writes, outbound, errors = [], [], []

        def local(route):
            request = route.request
            if request.url.startswith(origin+'/'):
                if request.method != 'GET':
                    writes.append(request.url.removeprefix(origin))
                return route.continue_()
            outbound.append(request.url)
            return route.abort()

        context.route('**/*', local)
        response = context.request.post(origin+'/api/patients', headers=HEADERS, data={
            'operation': 'save-patient', 'patient': {
                'profile': {'patient': 'Synthetic Patient', 'diagnosis': 'Synthetic diagnosis', 'record': 'SYN-ID'},
                'admission': '2026-03-01',
                'forms': {'viewStart': '2026-03-10',
                          'medications': [{'name': 'Existing draft order', 'start': '2026-03-02'}],
                          'studies': [{'name': 'Sample study A', 'assigned': '2026-03-03', 'doctor': 'Sample clinician', 'performedDate': '2026-03-04', 'performedTime': '01:01', 'performer': 'Sample performer'},
                                      {'name': 'Sample study B', 'assigned': '2026-03-03'}]}}})
        assert response.ok, response.text()
        patient_id = response.json()['patientId']
        patient_before = patient_file.read_bytes()
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(origin+'/')
        page.locator('#patient-select').select_option(patient_id)
        names = '#rows [data-field="name"]'
        study_names = '#research-rows [data-study-field="name"]'
        expect(page.locator(names).first).to_have_value('Existing draft order')
        page.locator('#open-medication-sheet-templates').click(timeout=3000)
        dialog = page.locator('#sheet-templates-dialog')
        dialog.get_by_role('button', name='Создать с нуля').click()
        dialog.locator('#sheet-template-name').fill('Sample orders')
        draft = dialog.locator('#sheet-template-rows fieldset')
        draft.nth(0).locator('[data-template-field="name"]').fill('Synthetic A')
        draft.nth(0).locator('[data-template-field="dose"]').fill('sample quantity')
        draft.nth(0).locator('[data-template-field="route"]').fill('sample route')
        draft.nth(0).locator('[data-template-field="note"]').fill('sample instruction')
        draft.nth(0).locator('[data-template-field="frequency"]').select_option('2')
        time_group = draft.nth(0).get_by_role('group', name='Приём 1', exact=True)
        time_group.get_by_role('textbox', name='Часы', exact=True).fill('01')
        minutes = time_group.get_by_role('textbox', name='Минуты', exact=True)
        minutes.fill('23')
        minutes.press('Tab')
        time_group = draft.nth(0).get_by_role('group', name='Приём 2', exact=True)
        time_group.get_by_role('textbox', name='Часы', exact=True).fill('13')
        minutes = time_group.get_by_role('textbox', name='Минуты', exact=True)
        minutes.fill('24')
        minutes.press('Tab')
        dialog.get_by_role('button', name='Добавить строку').click()
        draft.nth(1).locator('[data-template-field="name"]').fill('Synthetic B')
        dialog.get_by_role('button', name='Сохранить шаблон').click()
        expect(dialog.locator('#sheet-template-status')).to_have_text('Шаблон сохранён.')
        assert values(page, names) == ['Existing draft order']
        assert dialog.locator('#sheet-template-mode').input_value() == 'append'
        dialog.get_by_role('button', name='Применить шаблон').click()
        expect(dialog).not_to_be_visible()
        assert values(page, names) == ['Existing draft order', 'Synthetic A', 'Synthetic B']
        assert values(page, '#rows [data-field="start"]') == ['2026-03-02', '2026-03-10', '2026-03-10']
        assert values(page, '#rows [data-field="dose"]')[1] == 'sample quantity'
        assert values(page, '#rows [data-field="route"]')[1] == 'sample route'
        assert values(page, '#rows [data-field="note"]')[1] == 'sample instruction'
        assert values(page, '#rows [data-field="frequency"]')[1] == '2'
        assert values(page, '#rows [data-id]:nth-child(2) [data-time]') == ['01:23', '13:24']
        page.locator(names).nth(1).fill('Edited draft name')
        page.locator('.patient-panel summary').click()
        expect(page.locator('#patient')).to_have_value('Synthetic Patient')
        expect(page.locator('#diagnosis')).to_have_value('Synthetic diagnosis')
        page.locator('#diagnosis').fill('')
        page.locator('#open-medication-sheet-templates').click()
        dialog.locator('#sheet-template-selection').select_option(label='Sample orders')
        dialog.locator('#sheet-template-mode').select_option('replace')
        page.once('dialog', lambda d: d.dismiss())
        dialog.get_by_role('button', name='Применить шаблон').click()
        expect(dialog).to_be_visible()
        assert values(page, names) == ['Existing draft order', 'Edited draft name', 'Synthetic B']
        page.once('dialog', lambda d: d.accept())
        dialog.get_by_role('button', name='Применить шаблон').click()
        assert values(page, names) == ['Synthetic A', 'Synthetic B']
        expect(page.locator('#diagnosis')).to_have_value('')
        page.locator('#tab-research').click()
        assert values(page, study_names) == ['Sample study A', 'Sample study B']
        page.locator('#open-research-sheet-templates').click()
        expect(dialog.locator('#sheet-template-selection').locator('option')).to_have_count(1)
        dialog.get_by_role('button', name='Сохранить текущие строки').click()
        dialog.locator('#sheet-template-name').fill('Sample studies')
        assert values(page, '#sheet-template-rows [data-template-field="name"]') == ['', '']
        dialog.locator('[data-template-field="name"]').nth(0).fill('Sample study A')
        dialog.locator('[data-template-field="name"]').nth(1).fill('Sample study B')
        dialog.get_by_role('button', name='Сохранить шаблон').click()
        expect(dialog.locator('#sheet-template-status')).to_have_text('Шаблон сохранён.')
        dialog.get_by_role('button', name='Применить шаблон').click()
        assert values(page, study_names) == ['Sample study A', 'Sample study B', 'Sample study A', 'Sample study B']
        assert values(page, '#research-rows [data-study-field="performedDate"]') == ['2026-03-04', '', '', '']
        assert values(page, '#research-rows [data-study-field="doctor"]') == ['Sample clinician', '', '', '']
        assert values(page, '#research-rows [data-study-field="assigned"]') == ['2026-03-03', '2026-03-03', '2026-03-10', '2026-03-10']
        assert values(page, names) == ['Synthetic A', 'Synthetic B']
        page.locator('#show-department').click()
        page.locator('#ward-back').click()
        assert values(page, study_names)[-2:] == ['Sample study A', 'Sample study B']
        page.once('dialog', lambda d: d.dismiss())
        page.locator('#patient-select').select_option('')
        expect(page.locator('#patient-select')).to_have_value(patient_id)
        assert len(values(page, study_names)) == 4
        page.wait_for_timeout(950)  # Wait past the existing 800 ms patient autosave debounce.
        assert writes == ['/api/sheet-templates']*2 and not outbound and not errors, (writes, outbound, errors)
        assert patient_file.read_bytes() == patient_before
        page.locator('#save-patient-forms').click()
        expect(page.locator('#patient-save-status')).to_contain_text('Сохранено в patients.json')
        persisted = json.loads(patient_file.read_bytes())['patients'][0]
        assert [row['name'] for row in persisted['forms']['medications']] == ['Synthetic A', 'Synthetic B']
        assert len(persisted['forms']['studies']) == 4
        assert writes == ['/api/sheet-templates']*2 + ['/api/patients']
        raw = json.loads((app/'data/sheet-templates.json').read_bytes())
        assert raw['research'][0]['rows'] == [{'name': 'Sample study A'}, {'name': 'Sample study B'}]
        page.locator('#patient-quick-event').click()
        page.locator('#ee-title').fill('Synthetic diary entry')
        page.locator('#event-editor-form button[type=submit]').click()
        expect(page.locator('#event-editor-dialog')).not_to_be_visible()
        page.locator('#diagnosis').fill('Edited after local diary')
        expect(page.locator('#patient-save-status')).to_contain_text('Сохранено в patients.json')
        persisted = json.loads(patient_file.read_bytes())['patients'][0]
        assert persisted['profile']['diagnosis'] == 'Edited after local diary'
        assert persisted['events'][0]['title'] == 'Synthetic diary entry'
        page.locator('#open-research-sheet-templates').click()
        dialog.locator('#sheet-template-selection').select_option(label='Sample studies')
        dialog.get_by_role('button', name='Применить шаблон').click()
        replacement = dict(persisted, profile=dict(persisted['profile'], diagnosis='Newer diagnosis'))
        newer = context.request.post(origin+'/api/patients', headers=HEADERS, data={
            'operation': 'save-patient', 'patient': replacement, 'expectedRevision': persisted['revision']})
        assert newer.ok, newer.text()
        newer_bytes = patient_file.read_bytes()
        page.locator('#show-department').click()
        page.on('dialog', lambda d: d.dismiss())
        page.locator('#ward-refresh').click()
        expect(page.locator('#ward-status')).to_contain_text('Черновик')
        page.locator('#ward-back').click()
        page.locator('#save-patient-forms').click()
        expect(page.locator('#patient-save-status')).to_contain_text('Карточка изменилась')
        assert patient_file.read_bytes() == newer_bytes
        assert len(values(page, study_names)) == 6
        context.close()
    with server(app) as origin:
        page = browser.new_page()
        page.goto(origin+'/')
        page.locator('#open-medication-sheet-templates').click()
        expect(page.locator('#sheet-template-selection option')).to_have_text(['Выберите шаблон…', 'Sample orders'])
        page.locator('#sheet-template-selection').select_option(label='Sample orders')
        page.get_by_role('button', name='Применить шаблон').click()
        assert values(page, names) == ['Synthetic A', 'Synthetic B']
        page.locator('#tab-research').click()
        page.locator('#open-research-sheet-templates').click()
        expect(page.locator('#sheet-template-selection option')).to_have_text(['Выберите шаблон…', 'Sample studies'])
    browser.close()
print('Sheet templates browser checks passed')
