"""Update UI only: exercise the browser without networking or installing anything."""
from pathlib import Path
import shutil
import subprocess
import tempfile
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
RELEASES = 'https://github.com/plex7448/Medical_Forms_Public/releases'

with tempfile.TemporaryDirectory(prefix='forms-update-ui-') as tmp:
    app = Path(tmp) / 'app'
    shutil.copytree(ROOT, app, ignore=shutil.ignore_patterns('.git', 'data', 'runtime', '.medical-forms-updates', '*.log'))
    server = subprocess.Popen(['node', '-e', "require(process.argv[1]).createApp().then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))", str(app/'server.cjs')], stdout=subprocess.PIPE, text=True)
    try:
        assert server.stdout is not None
        origin = 'http://127.0.0.1:' + server.stdout.readline().strip()
        assert origin.rsplit(':', 1)[1].isdigit()
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            page = browser.new_page()
            requests, outbound = [], []
            def handle(route):
                url = route.request.url
                if url.startswith(origin + '/api/update/'):
                    which = url.rsplit('/', 1)[1]
                    requests.append(which)
                    payloads = {
                        'status': {'version': 'v1.2.1', 'managed': True},
                        'check': {'version': 'v1.3.0', 'notes': '<b>fixture notes</b>', 'available': True, 'ticket': 'fixture'},
                        'install': {'pending': True},
                    }
                    if which == 'install':
                        assert route.request.post_data_json == {'ticket': 'fixture'}
                    route.fulfill(status=202 if which == 'install' else 200, json=payloads[which])
                elif url.startswith((origin+'/', 'file://', 'data:', 'blob:')):
                    route.continue_()
                else:
                    outbound.append(url)
                    route.abort()
            page.route('**/*', handle)
            page.goto(origin+'/')
            assert requests == []
            page.get_by_role('button', name='Обновления', exact=True).click(timeout=3000)
            panel = page.get_by_role('dialog', name='Обновления приложения')
            expect(panel.get_by_text('v1.2.1', exact=False)).to_be_visible()
            assert requests == ['status']
            panel.get_by_role('button', name='Проверить обновления').click()
            expect(panel.get_by_text('<b>fixture notes</b>', exact=True)).to_be_visible()
            assert requests == ['status', 'check']
            cancel = lambda d: d.dismiss()
            page.on('dialog', cancel)
            panel.get_by_role('button', name='Скачать и установить').click()
            assert requests == ['status', 'check']
            page.remove_listener('dialog', cancel)
            page.once('dialog', lambda d: d.accept())
            with page.expect_response(origin+'/api/update/install') as response:
                panel.get_by_role('button', name='Скачать и установить').click()
            assert response.value.status == 202
            # Use a fresh page for file mode so periodic status probes do not carry over.
            page.close()
            assert requests[:3] == ['status', 'check', 'install']
            page = browser.new_page()
            page.route('**/*', handle)
            snapshot = requests.copy()
            page.goto((app/'medication-sheet.html').as_uri())
            expect(page.get_by_role('link', name='Обновления GitHub')).to_have_attribute('href', RELEASES)
            assert requests == snapshot and not outbound
            browser.close()
        print('Update browser: passive startup, explicit check, plain-text notes, cancelled install, and offline release link.')
    finally:
        server.terminate()
        server.wait(timeout=10)
