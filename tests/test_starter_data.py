"""Run with python3 -B -m unittest discover -s tests -p test_starter_data.py -v."""
from contextlib import contextmanager
import io
import json
import re
from urllib.error import HTTPError
from urllib.request import Request, urlopen
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NAME = 'starter-data-v1.zip'
MEMBERS = ('README.txt', 'medications.json', 'record-templates.json')
BUILDER = Path('scripts/build-starter-data.py')


class StarterData(unittest.TestCase):
    def test_exact_members_and_reproducible_build_ignore_live_data(self):
        published = ROOT / 'dist' / NAME
        self.assertTrue(published.is_file(), 'Versioned starter ZIP is not shipped')
        expected = published.read_bytes()
        with zipfile.ZipFile(io.BytesIO(expected)) as archive:
            self.assertIsNone(archive.testzip())
            self.assertEqual(archive.namelist(), list(MEMBERS))
            for name in MEMBERS:
                self.assertEqual(archive.read(name), (ROOT / 'starter-data' / name).read_bytes())

        with tempfile.TemporaryDirectory() as tmp:
            project = Path(tmp)
            (project / 'scripts').mkdir()
            (project / 'dist').mkdir()
            shutil.copyfile(ROOT / BUILDER, project / BUILDER)
            shutil.copytree(ROOT / 'starter-data', project / 'starter-data')
            (project / 'data').mkdir()
            (project / 'data' / 'patients.json').write_text('SYNTHETIC_LIVE_PATIENT_SENTINEL')
            (project / 'data' / 'medications.json').write_text('SYNTHETIC_LIVE_CATALOG_SENTINEL')
            (project / 'starter-data' / 'unlisted.json').write_text('SYNTHETIC_UNLISTED_SENTINEL')
            subprocess.run([sys.executable, project / BUILDER], check=True, cwd=project.parent)
            built = project / 'dist' / NAME
            self.assertEqual(built.read_bytes(), expected)
            member = project / 'starter-data' / 'medications.json'
            member.unlink()
            member.symlink_to(project / 'data' / 'medications.json')
            failure = subprocess.run([sys.executable, project / BUILDER], capture_output=True)
            self.assertNotEqual(failure.returncode, 0, 'Builder must refuse linked source files')
            self.assertEqual(built.read_bytes(), expected)

    @contextmanager
    def app(self, project):
        code = """
            const {createApp} = require('./server.cjs');
            (async () => {
                const server = await createApp(process.argv[1]);
                server.listen(0, '127.0.0.1', () => console.log(server.address().port));
            })().catch(e => { console.error(e); process.exitCode = 1; });
        """
        with subprocess.Popen(['node', '-e', code, str(project)], cwd=ROOT,
                              stdout=subprocess.PIPE, text=True) as server:
            try:
                assert server.stdout is not None
                port = server.stdout.readline().strip()
                self.assertTrue(port.isdecimal(), 'Server did not start')
                yield 'http://127.0.0.1:' + port
            finally:
                server.terminate()
                server.wait(timeout=10)

    def api(self, base, resource, body=None):
        data = json.dumps(body).encode() if body is not None else None
        headers = {'X-Medical-Forms': '1', 'Content-Type': 'application/json'}
        with urlopen(Request(base + '/api/' + resource, data, headers), timeout=5) as res:
            return json.load(res)['state']

    def test_download_is_linked_and_served_by_the_local_app(self):
        with tempfile.TemporaryDirectory() as tmp:
            project = Path(tmp)
            (project / 'dist').mkdir()
            for name in ('index.html', NAME):
                shutil.copyfile(ROOT / 'dist' / name, project / 'dist' / name)
            # Even an existing unrelated ZIP or a live file must not be served.
            (project / 'dist' / 'unrelated.zip').touch()
            with self.app(project) as base:
                for prefix in ('/', '/dist/'):
                    with urlopen(base + prefix + 'index.html', timeout=5) as res:
                        self.assertRegex(res.read().decode(), rf'<a\b[^>]*href="{re.escape(NAME)}"[^>]*\bdownload\b')
                    with urlopen(base + prefix + NAME, timeout=5) as res:
                        self.assertEqual(res.headers.get_content_type(), 'application/zip')
                        self.assertEqual(res.read(), (ROOT / 'dist' / NAME).read_bytes())
                for forbidden in ('/dist/unrelated.zip', '/data/patients.json'):
                    with self.assertRaises(HTTPError) as err:
                        urlopen(base + forbidden, timeout=5)
                    with err.exception as response:
                        self.assertEqual(response.code, 404)
            self.assertIn(f'](dist/{NAME})', (ROOT / 'README.md').read_text(encoding='utf-8'))

    def install_selected_files(self, project):
        # Follow the documented copy-only workflow, with the server stopped.
        data = project / 'data'
        data.mkdir(exist_ok=True)
        with zipfile.ZipFile(ROOT / 'dist' / NAME) as archive:
            for name in ('medications.json', 'record-templates.json'):
                (data / name).write_bytes(archive.read(name))

    def assert_starter_visible(self, base):
        med, = self.api(base, 'local-database')['medications']
        self.assertEqual(med['name'], 'ДЕМО — не препарат')
        self.assertEqual([med['dose'], med['route'], med['times']], ['', '', ['']])
        templates = self.api(base, 'event-templates')['templates']
        self.assertEqual([tpl['document']['type'] for tpl in templates], ['initial', 'diary'])
        self.assertTrue(all(not tpl['document']['fields'] for tpl in templates))

    def test_clean_install_is_empty_until_user_connects_starter_data(self):
        with tempfile.TemporaryDirectory() as tmp:
            unchanged = Path(tmp) / 'unchanged'
            with self.app(unchanged) as base:
                self.assertEqual(self.api(base, 'local-database')['medications'], [])
                self.assertEqual(self.api(base, 'event-templates')['templates'], [])
            project = Path(tmp) / 'installed'
            project.mkdir()
            self.install_selected_files(project)
            with self.app(project) as base:
                self.assert_starter_visible(base)
                self.assertEqual(self.api(base, 'patients')['patients'], [])

    def test_connecting_starter_data_leaves_existing_patient_bytes_unchanged(self):
        with tempfile.TemporaryDirectory() as tmp:
            project = Path(tmp)
            data = project / 'data'
            with self.app(project) as base:
                patients = self.api(base, 'patients', {
                    'operation': 'save-patient',
                    'patient': {'profile': {'patient': 'SYNTHETIC TEST ONLY'},
                                'admission': '2020-01-01'},
                })
                self.api(base, 'organization', {
                    'operation': 'save', 'institution': 'SYNTHETIC ORG', 'institutionAddress': '',
                })
                self.api(base, 'local-database', {
                    'operation': 'save-reagents', 'reagents': {'antiA': 'SYNTHETIC REAGENT'},
                })
            (data / 'patients-backup-test.json').write_bytes((data / 'patients.json').read_bytes())
            before = {p.name: p.read_bytes() for p in data.iterdir()}
            self.install_selected_files(project)
            with self.app(project) as base:
                self.assert_starter_visible(base)
                self.assertEqual(self.api(base, 'patients'), patients)
            after = {p.name: p.read_bytes() for p in data.iterdir()}
            self.assertEqual(before.keys(), after.keys())
            self.assertEqual({name for name in before if before[name] != after[name]},
                             {'medications.json', 'record-templates.json'})

    def test_browser_download_and_preview_without_patient_writes(self):
        try:
            from playwright.sync_api import expect, sync_playwright
        except ImportError:
            self.skipTest('Playwright is only needed for the browser smoke test')
        with tempfile.TemporaryDirectory() as tmp:
            project = Path(tmp)
            shutil.copytree(ROOT / 'dist', project / 'dist')
            self.install_selected_files(project)
            with self.app(project) as base, sync_playwright() as pw:
                self.assertEqual(self.api(base, 'patients')['patients'], [])
                patients = self.api(base, 'patients', {
                    'operation': 'save-patient',
                    'patient': {'profile': {'patient': 'SYNTHETIC TEST ONLY'},
                                'admission': '2020-01-01'},
                })['patients']
                patient_file = project / 'data' / 'patients.json'
                before = patient_file.read_bytes()
                with pw.chromium.launch() as browser:
                    page = browser.new_page()
                    errors, blocked = [], []
                    page.on('pageerror', lambda error: errors.append(str(error)))

                    def local_reads_only(route):
                        req = route.request
                        if req.url.startswith(base + '/') and req.method == 'GET':
                            route.continue_()
                        else:
                            blocked.append((req.method, req.url))
                            route.abort()

                    page.route('**/*', local_reads_only)
                    page.goto(base)
                    with page.expect_download() as downloaded:
                        page.get_by_role('link', name='Скачать стартовый набор').click()
                    download = downloaded.value
                    self.assertEqual(download.suggested_filename, NAME)
                    self.assertEqual(download.path().read_bytes(), (ROOT / 'dist' / NAME).read_bytes())
                    page.locator('#open-catalog').click()
                    expect(page.get_by_text('ДЕМО — не препарат', exact=False).filter(visible=True)).to_be_visible()
                    page.get_by_role('button', name='Закрыть справочник').click()
                    page.locator('#patient-select').select_option(patients[0]['id'])
                    page.locator('#patient-quick-event').click()
                    page.locator('#ee-open-templates').click()
                    expect(page.locator('[data-rt-template="starter-initial"]')).to_be_visible()
                    page.locator('[data-rt-template="starter-diary"]').click()
                    expect(page.locator('#rt-preview-body')).to_contain_text('Дополнительные сведения:')
                    self.assertEqual(blocked, [])
                    self.assertEqual(errors, [])
                self.assertEqual(patient_file.read_bytes(), before)
