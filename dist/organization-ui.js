'use strict';
const OrganizationDefaults = (() => {
  const keys = ['institution', 'institutionAddress'];
  const fields = Object.fromEntries(keys.map(key => [key, document.getElementById(key)]));
  const settings = {institution: document.getElementById('organization-name'), institutionAddress: document.getElementById('organization-address')};
  const open = document.getElementById('open-organization');
  const close = document.getElementById('close-organization');
  const dialog = document.getElementById('organization-dialog');
  const form = document.getElementById('organization-form');
  const save = document.getElementById('save-organization');
  const status = document.getElementById('organization-status');
  const saveStatus = document.getElementById('organization-save-status');
  let defaults = {institution: '', institutionAddress: ''};

  // Keep the two fields together; never pair a historical name with a new address.
  const hasOverride = profile => keys.some(key => profile[key]?.trim());
  function forProfile(profile) {
    return hasOverride(profile) ? profile : {...profile, ...defaults};
  }
  function refreshHints() {
    const usingDefaults = !hasOverride(Object.fromEntries(keys.map(key => [key, fields[key].value])));
    for (const key of keys) fields[key].placeholder = usingDefaults ? defaults[key] : '';
  }
  async function request(body) {
    let response;
    try {
      response = await fetch('/api/organization', {
        method: body ? 'POST' : 'GET', cache: 'no-store',
        headers: {'X-Medical-Forms': '1', ...(body ? {'Content-Type': 'application/json'} : {})},
        ...(body ? {body: JSON.stringify(body)} : {})
      });
    } catch { throw new Error('Нет связи с локальным приложением.'); }
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Не удалось сохранить реквизиты.');
    return result.state;
  }
  for (const key of keys) fields[key].addEventListener('input', refreshHints);

  if (location.protocol === 'file:') {
    status.textContent = 'Для сохранения реквизитов откройте страницу локального приложения (start.cmd или start.sh).';
  } else {
    request().then(value => {
      defaults = value;
      refreshHints();
      status.textContent = 'Если оба поля пусты, в документе используются общие реквизиты.';
    }).catch(error => { status.textContent = 'Не удалось загрузить реквизиты: ' + error.message; })
      .finally(() => { open.disabled = false; });
  }
  open.addEventListener('click', () => {
    for (const key of keys) settings[key].value = defaults[key];
    saveStatus.textContent = '';
    dialog.showModal();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('cancel', event => { if (save.disabled) event.preventDefault(); });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (save.disabled) return;
    save.disabled = close.disabled = true;
    saveStatus.textContent = 'Сохранение…';
    try {
      const values = Object.fromEntries(keys.map(key => [key, settings[key].value]));
      defaults = await request({operation: 'save', ...values});
      refreshHints();
      saveStatus.textContent = 'Сохранено в data/organization.json';
    } catch (error) {
      saveStatus.textContent = 'Не сохранено: ' + error.message;
    } finally { save.disabled = close.disabled = false; }
  });
  return {forProfile, refreshHints};
})();
