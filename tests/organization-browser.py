"""Organization defaults from an isolated empty database and offline bundle."""
from pathlib import Path
import json
import shutil
import subprocess
import tempfile
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
NAME = 'Тестовая клиника «Пример»'
ADDRESS = 'Тестовая улица, 1'

with tempfile.TemporaryDirectory(prefix='mss-org-browser-') as tmp:
    app = Path(tmp) / 'app'
    shutil.copytree(ROOT, app, ignore=shutil.ignore_patterns('.git', 'data', 'runtime', '*.log', '__pycache__'))
    server = subprocess.Popen(['node', '-e', "require(process.argv[1]).createApp().then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))", str(app/'server.cjs')], stdout=subprocess.PIPE, text=True)
    try:
        assert server.stdout is not None
        origin = 'http://127.0.0.1:' + server.stdout.readline().strip()
        assert origin.rsplit(':', 1)[1].isdigit(), 'The local app did not start'
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            context = browser.new_context(viewport={'width': 390, 'height': 850})
            skipped, writes, errors = [], [], []
            def local(route):
                url = route.request.url
                if url.startswith((origin+'/', 'file://', 'data:', 'blob:')):
                    if route.request.method != 'GET':
                        writes.append(url)
                    return route.continue_()
                skipped.append(url)
                return route.abort()
            context.route('**/*', local)
            api = context.request
            def add_patient(profile):
                result = api.post(origin+'/api/patients', headers={'X-Medical-Forms': '1'}, data={'operation': 'save-patient', 'patient': {'profile': profile, 'admission': '2026-01-01'}})
                assert result.ok, result.text()
                return result.json()['patientId']
            historic = add_patient({'patient': 'Тестовый пациент', 'institution': 'Историческое название'})
            blank = add_patient({'patient': 'Другая тестовая карточка'})
            patient_file = app/'data/patients.json'
            patients = patient_file.read_bytes()
            page = context.new_page()
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.goto(origin+'/')
            page.locator('.patient-panel summary').click()
            name = page.locator('#institution')
            address = page.locator('#institutionAddress')
            settings = page.get_by_role('button', name='Общие реквизиты организации')
            dialog = page.locator('#organization-dialog')
            setting_name = dialog.locator('#organization-name')
            setting_address = dialog.locator('#organization-address')
            save = dialog.get_by_role('button', name='Сохранить реквизиты организации')
            expect(name).to_have_value('')
            expect(address).to_have_value('')
            expect(settings).to_be_enabled()
            choice = page.locator('#patient-select')
            choice.select_option(historic)
            expect(name).to_have_value('Историческое название')
            settings.click()
            expect(setting_name).to_have_value('')
            setting_name.fill(NAME)
            setting_address.fill(ADDRESS)
            save.click()
            expect(dialog.locator('#organization-save-status')).to_contain_text('Сохранено в data/organization.json')
            dialog.get_by_role('button', name='Закрыть').click()
            expect(name).to_have_value('Историческое название')
            assert json.loads((app/'data/organization.json').read_text()) == {'version': 1, 'institution': NAME, 'institutionAddress': ADDRESS}
            choice.select_option(blank)
            expect(name).to_have_value('')
            expect(name).to_have_attribute('placeholder', NAME)
            assert patient_file.read_bytes() == patients
            page.locator('#diagnosis').fill('Синтетическое примечание для проверки')
            expect(page.locator('#patient-save-status')).to_contain_text('Сохранено в patients.json')
            record = next(p for p in json.loads(patient_file.read_text())['patients'] if p['id'] == blank)
            assert record['profile']['institution'] == '' and record['profile']['institutionAddress'] == ''
            page.reload()
            page.locator('.patient-panel summary').click()
            expect(name).to_have_value('')
            expect(name).to_have_attribute('placeholder', NAME)
            settings.click()
            expect(setting_name).to_have_value(NAME)
            expect(setting_address).to_have_value(ADDRESS)
            setting_name.fill(NAME + ' — новая')
            save.click()
            expect(dialog.locator('#organization-save-status')).to_contain_text('Сохранено в data/organization.json')
            dialog.get_by_role('button', name='Закрыть').click()
            choice.select_option(blank)
            expect(name).to_have_value('')
            page.locator('#tab-blood').click()
            page.evaluate("dispatchEvent(new Event('beforeprint'))")
            expect(page.locator('.blood-institution').first).to_have_text(NAME + ' — новая')
            expect(page.locator('.blood-address').first).to_have_text(ADDRESS)
            assert writes == [origin+'/api/organization', origin+'/api/patients', origin+'/api/organization']
            page.goto((app/'medication-sheet.html').as_uri())
            page.locator('.patient-panel summary').click()
            expect(name).to_have_value('')
            expect(settings).to_be_disabled()
            expect(page.locator('#organization-status')).to_contain_text('локального приложения')
            name.fill('Разовое название')
            expect(name).to_have_value('Разовое название')
            assert not skipped and not errors, (skipped, errors)
            browser.close()
            print('Organization browser: blank startup, explicit save, persistence, original patient settings, print and offline fallback.')
    finally:
        server.terminate()
        server.wait(timeout=10)
