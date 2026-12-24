"""Exercise intentional blank medication rows against an isolated synthetic patient database."""
from pathlib import Path
import subprocess
import tempfile
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
HEADERS = {'X-Medical-Forms': '1'}


def verify(origin, browser):
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    response = page.request.post(origin+'/api/patients', headers=HEADERS, data={
        'operation': 'save-patient', 'patient': {
            'profile': {'patient': 'Synthetic Blank Row'}, 'admission': '2026-03-01',
            'forms': {'viewStart': '2026-03-10', 'viewLength': 7}}})
    assert response.ok, response.text()
    patient_id = response.json()['patientId']

    page.goto(origin+'/')
    page.locator('#patient-select').select_option(patient_id)
    add_blank = page.get_by_role('button', name='Добавить пустую строку')
    blank = page.locator('#rows tr').filter(has_text='Пустая строка')
    add_blank.click(timeout=3000)
    expect(blank).to_have_count(1)
    expect(blank.locator('input, textarea, select, .time-chip')).to_have_count(0)
    expect(page.locator('#stats')).to_have_text('Нет заполненных назначений')
    expect(page.locator('#patient-save-status')).to_have_text('Сохранено в patients.json')
    state = page.request.get(origin+'/api/patients', headers=HEADERS).json()['state']
    stored = state['patients'][0]['forms']['medications']
    assert [{**row} for row in stored if row.get('kind') == 'blank'] == [{'kind': 'blank'}], stored

    page.reload()
    page.locator('#patient-select').select_option(patient_id)
    expect(blank).to_have_count(1)
    page.locator('#open-medication-sheet-templates').click()
    page.locator('#sheet-template-capture').click()
    expect(page.locator('#sheet-template-form')).to_be_visible()
    expect(page.locator('#sheet-template-rows [data-template-time]')).to_have_count(1)
    page.locator('#sheet-template-close').click()
    page.locator('#print').click()
    expect(page.locator('#result')).to_be_visible()
    assert not any(page.locator('#official-output .official-table').first.locator('tbody tr').first.locator('td').all_text_contents())
    page.locator('#back-editor').click()
    name = page.locator('#rows [data-field="name"]').first
    name.fill('Incomplete synthetic order')
    messages = []

    def dismiss(dialog):
        messages.append(dialog.message)
        dialog.dismiss()

    page.once('dialog', dismiss)
    page.locator('#print').click()
    expect(page.locator('#result')).not_to_be_visible()
    assert messages and 'Укажите время каждого приёма.' in messages[0], messages
    expect(name).to_be_focused()
    blank.get_by_role('button', name='Удалить пустую строку 2').click()
    expect(blank).to_have_count(0)
    expect(page.locator('#patient-save-status')).to_have_text('Сохранено в patients.json')
    state = page.request.get(origin+'/api/patients', headers=HEADERS).json()['state']
    assert all(row.get('kind') != 'blank' for row in state['patients'][0]['forms']['medications'])
    assert not errors, errors


if __name__ == '__main__':
    with tempfile.TemporaryDirectory(prefix='mss-blank-medication-') as data, sync_playwright() as pw:
        command = "require('./server.cjs').createApp(undefined,{dataRoot:process.argv[1]}).then(s=>s.listen(0,'127.0.0.1',()=>console.log(s.address().port)))"
        server = subprocess.Popen(['node', '-e', command, data], cwd=ROOT, stdout=subprocess.PIPE, text=True)
        try:
            port = server.stdout.readline().strip()
            assert port.isdigit(), 'Local server did not start'
            verify(f'http://127.0.0.1:{port}', pw.chromium.launch())
        finally:
            server.terminate()
            server.wait(timeout=10)
    print('Blank medication row: persistence, no administrations, and regular validation passed.')
