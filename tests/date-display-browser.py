"""Synthetic date/time display checks in en-US Chromium (run with Playwright)."""
from datetime import datetime
from io import BytesIO
from pathlib import Path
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
        self.page.locator('#tab-ward').click()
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
        self.page.locator('#tab-ward').click()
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
        self.page.locator('#tab-ward').click()
        self.page.locator('#ward-refresh').click()
        set_date(self.page, '#ward-start', DATE)
        self.page.locator('.ward-event').filter(has_text='Тест даты').last.click()
        expect(self.page.locator('#event-view-meta')).to_have_text('Синтетический тест · 31.12.2025 · 00:05')
        expect(self.page.locator('#event-view-updated')).to_have_text(updated.strftime('Изменено: %d.%m.%Y %H:%M'), timeout=2000)
        expect(self.page.locator('button[data-add-date="2025-12-31"][data-add-kind="diary"]').last).to_have_attribute('aria-label', 'Добавить: Дневники, Синтетический тест, 31.12.2025', timeout=2000)


if __name__ == '__main__':
    unittest.main()
