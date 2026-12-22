"""Synthetic date/time display checks in en-US Chromium (run with Playwright)."""
from datetime import datetime
from io import BytesIO
from pathlib import Path
import re
import subprocess
import tempfile
import unittest
from xml.etree import ElementTree as ET
from zipfile import ZipFile
from zoneinfo import ZoneInfo

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DATE = '2025-12-31'
ZONE = 'America/Los_Angeles'
WORD = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}


def set_date(page, selector, date):
    page.locator(selector).evaluate('(el, value) => { el.value = value; el.dispatchEvent(new Event("change", {bubbles:true})); }', date)


class DateDisplay(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = tempfile.TemporaryDirectory(prefix='mss-date-display-')
        cls.addClassCleanup(data.cleanup)
        server = subprocess.Popen([
            'node', '-e', 'require(process.argv[1]).createApp(undefined,{dataRoot:process.argv[2]}).then(s=>s.listen(0,"127.0.0.1",()=>console.log(s.address().port)))',
            str(ROOT / 'server.cjs'), data.name,
        ], stdout=subprocess.PIPE, text=True)
        output = server.stdout
        assert output is not None

        def stop_server():
            server.terminate()
            server.wait(timeout=10)
            output.close()

        cls.addClassCleanup(stop_server)
        cls.origin = 'http://127.0.0.1:' + output.readline().strip()
        chromium = cls.enterClassContext(sync_playwright()).chromium
        cls.browser = chromium.launch()
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.context = self.browser.new_context(locale='en-US', timezone_id=ZONE, viewport={'width': 390, 'height': 844})
        self.addCleanup(self.context.close)
        self.page = self.context.new_page()
        self.page.goto(self.origin + '/')
        self.assertEqual(self.page.evaluate('navigator.language'), 'en-US')

    def test_appointment_grid_has_full_dates_without_wrapping(self):
        set_date(self.page, '#view-start', DATE)
        headers = self.page.locator('#head .day-head strong')
        expect(headers.nth(0)).to_have_text('31.12.2025', timeout=2000)
        expect(headers.nth(1)).to_have_text('01.01.2026')
        self.assert_dates_fit(headers)
        expect(self.page.locator('#period')).to_have_text('31.12.2025 — 13.01.2026')

    def test_printed_appointment_date_and_times_fit(self):
        set_date(self.page, '#view-start', DATE)
        self.page.evaluate('''() => {
            Object.assign(rows[0], {name:'Синтетическое назначение', start:'2025-12-31', frequency:2, times:['19:45','00:05']});
            renderRows();
        }''')
        self.page.locator('#print').click()
        self.page.emulate_media(media='print')
        headers = self.page.locator('#official-output .official-table').first.locator('thead tr:nth-child(2) th')
        expect(headers.nth(0)).to_have_text('31.12.2025', timeout=2000)
        expect(headers.nth(13)).to_have_text('13.01.2026')
        self.assert_dates_fit(headers)
        expect(self.page.locator('#official-output .official-time').first).to_have_text('00:0519:45')

    def test_appointment_docx_has_full_dates_and_24_hour_times(self):
        document = self.docx_document('''() => FormExport.generateDocx({}, [{
            name:'Синтетическое назначение', start:'2025-12-31', end:'2026-01-15', frequency:1, times:['19:45']
        }], '2025-12-31', 14, [{name:'Тест',assigned:'2025-12-31',performedDate:'2026-01-01',performedTime:'00:05'}])''')
        first_table = document.find('.//w:tbl', WORD)
        assert first_table is not None
        date_row = first_table.findall('w:tr', WORD)[1]
        headers = date_row.findall('w:tc', WORD)[3:]
        self.assertEqual(len(headers), 14)
        self.assertEqual(self.word_text(headers[0]), '31.12.2025')
        self.assertEqual(self.word_text(headers[-1]), '13.01.2026')
        self.assertIn('19:45', self.word_text(first_table))
        self.assertIn('01.01.2026 00:05', self.word_text(document))

    def test_consent_docx_and_print_use_numeric_signature_date(self):
        expr = "('consent', {documentDate:'2025-12-31'}, {operation:'Синтетическая операция'})"
        document = self.docx_document('() => ExtraForms.generateDocx' + expr)
        self.assertIn('31.12.2025          Подпись пациента', self.word_text(document))
        rendered = self.page.evaluate('() => ExtraForms.renderForm' + expr)
        self.assertIn('31.12.2025', rendered)

    def test_consent_physician_signature_follows_patient_signature_in_preview_and_print(self):
        doctor = 'Тестов <А. & Б.>'
        self.open_consent_preview(doctor)
        self.assert_consent_signature_paragraphs(
            self.page.locator('#official-output .consent-page p').all_text_contents(), doctor)
        # Rebuild through the print button; suppress only the native print dialog.
        self.page.evaluate('''() => {
            window.print = () => { document.body.dataset.testPrinted = 'yes'; };
            document.querySelector('#official-output').replaceChildren();
        }''')
        self.page.locator('#result-print').click()
        expect(self.page.locator('body')).to_have_attribute('data-test-printed', 'yes')
        self.page.emulate_media(media='print')
        expect(self.page.locator('#official-output .consent-page')).to_be_visible()
        self.assert_consent_signature_paragraphs(
            self.page.locator('#official-output .consent-page p').all_text_contents(), doctor)

    def test_consent_docx_physician_signature_follows_patient_signature(self):
        self.open_consent_preview('Тестов <А. & Б.>')
        self.assert_consent_signature_paragraphs(self.download_consent_paragraphs(), 'Тестов <А. & Б.>')

    def test_consent_drops_xml_forbidden_control_from_physician_name(self):
        self.open_consent_preview('Тестов\x0bА.')
        self.assert_consent_signature_paragraphs(self.download_consent_paragraphs(), 'Тестов А.')

    def test_consent_leaves_physician_name_blank_without_current_doctor(self):
        self.open_consent_preview('   ')
        self.assert_consent_signature_paragraphs(
            self.page.locator('#official-output .consent-page p').all_text_contents(), r'_{8,}', blank=True)
        self.assert_consent_signature_paragraphs(self.download_consent_paragraphs(), r'_{8,}', blank=True)

    def open_consent_preview(self, doctor):
        self.page.locator('#tab-consent').click()
        self.page.locator('.patient-panel > summary').click(timeout=3000)
        set_date(self.page, '#documentDate', DATE)
        self.page.locator('#patient').fill('Синтетический пациент')
        self.page.locator('#doctor').fill(doctor)
        self.page.locator('#operation').fill('Синтетическая операция')
        self.page.locator('[data-generate="consent"]').click()
        expect(self.page.locator('#official-output .consent-page')).to_be_visible()

    def download_consent_paragraphs(self):
        with self.page.expect_download() as downloaded:
            self.page.locator('#result-docx').click()
        with ZipFile(downloaded.value.path()) as package:
            self.assertIsNone(package.testzip())
            document = ET.fromstring(package.read('word/document.xml'))
        return [self.word_text(p) for p in document.findall('w:body/w:p', WORD)]

    def assert_consent_signature_paragraphs(self, paragraphs, doctor, *, blank=False):
        patient, physician = paragraphs[-2:]
        self.assertRegex(patient, r'^31\.12\.2025\s+Подпись пациента/законного представителя: _{20}$')
        name = doctor if blank else re.escape(doctor)
        self.assertRegex(physician, rf'^Врач: {name}\s+Подпись врача: _{{8,}}$')

    @staticmethod
    def word_text(element):
        return ''.join(node.text or '' for node in element.findall('.//w:t', WORD))

    def docx_document(self, generation):
        data = self.page.evaluate('() => Array.from((' + generation + ')())')
        with ZipFile(BytesIO(bytes(data))) as package:
            self.assertIsNone(package.testzip())
            return ET.fromstring(package.read('word/document.xml'))

    def assert_dates_fit(self, dates):
        failures = dates.evaluate_all('''elements => elements.flatMap(el => {
            const range = document.createRange(); range.selectNodeContents(el);
            const rect = range.getBoundingClientRect(), cell = el.closest('th').getBoundingClientRect();
            return range.getClientRects().length === 1 && rect.left >= cell.left && rect.right <= cell.right
                ? [] : [{text: el.textContent, dateWidth: rect.width, cellWidth: cell.width, overhang: rect.right - cell.right}];
        })''')
        self.assertFalse(failures, failures[:2])

    def test_ward_grid_has_full_dates_even_at_56_days(self):
        self.seed_event('Тест сетки')
        self.page.locator('#show-department').click()
        self.page.locator('#ward-refresh').click()
        set_date(self.page, '#ward-start', DATE)
        expect(self.page.locator('.ward-event').filter(has_text='Тест сетки')).to_be_visible()
        self.page.locator('#eva-ward-range').get_by_text('56', exact=True).click()
        headers = self.page.locator('#ward-timeline-head .ward-day-head strong')
        expect(headers).to_have_count(56)
        expect(headers.nth(0)).to_have_text('31.12.2025', timeout=2000)
        expect(headers.nth(1)).to_have_text('01.01.2026')
        self.assert_dates_fit(headers)

    def seed_event(self, title='Тест даты', document=None):
        api = self.context.request

        def seed(data):
            response = api.post(self.origin + '/api/patients', data=data, headers={'X-Medical-Forms': '1'})
            self.assertTrue(response.ok, response.text())
            return response.json()

        patient = seed({'operation': 'save-patient', 'patient': {'profile': {'patient': 'Синтетический тест', 'ward': '304'}, 'admission': DATE}})
        data = {'kind': 'diary', 'date': DATE, 'time': '00:05', 'title': title}
        if document:
            data['document'] = document
        result = seed({'operation': 'save-event', 'patientId': patient['patientId'], 'event': data})
        return next(p['events'][0] for p in result['state']['patients'] if p['id'] == patient['patientId'])

    def test_legacy_admission_time_range_is_displayed_in_24_hour_time(self):
        legacy = '9:05 AM - 2:30:15 PM'
        event = self.seed_event('Тест диапазона', {'type': 'preoperative', 'fields': {'admissionTime': legacy}})
        self.assertEqual(event['document']['fields']['admissionTime'], legacy)
        self.page.locator('#show-department').click()
        self.page.locator('#ward-refresh').click()
        set_date(self.page, '#ward-start', DATE)
        self.page.locator('.ward-event').filter(has_text='Тест диапазона').click()
        expect(self.page.locator('#event-view-body')).to_have_text('Время поступления: 09:05 — 14:30', timeout=2000)
        self.assertEqual(self.page.evaluate("WardDocuments.displayAdmissionTime('9:05-2:30 PM')"), '9:05-2:30 PM')
        self.assertEqual(self.page.evaluate("WardDocuments.displayAdmissionTime('около 9:05')"), 'около 9:05')
        self.assertEqual(self.page.evaluate("WardDocuments.displayAdmissionTime('2:30:15 PM')"), '14:30')

    def test_ward_record_shows_local_timestamp_in_24_hour_minutes(self):
        event = self.seed_event()
        self.assertEqual((event['date'], event['time']), (DATE, '00:05'))
        updated = datetime.fromisoformat(event['updatedAt']).astimezone(ZoneInfo(ZONE))
        self.page.locator('#show-department').click()
        self.page.locator('#ward-refresh').click()
        set_date(self.page, '#ward-start', DATE)
        self.page.locator('.ward-event').filter(has_text='Тест даты').last.click()
        expect(self.page.locator('#event-view-meta')).to_have_text('Синтетический тест · 31.12.2025 · 00:05')
        expect(self.page.locator('#event-view-updated')).to_have_text(updated.strftime('Изменено: %d.%m.%Y %H:%M'), timeout=2000)
        expect(self.page.locator('button[data-add-date="2025-12-31"][data-add-kind="diary"]').last).to_have_attribute('aria-label', 'Добавить: Дневники, Синтетический тест, 31.12.2025', timeout=2000)


if __name__ == '__main__':
    unittest.main()
