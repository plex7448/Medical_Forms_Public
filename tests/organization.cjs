'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {createApp} = require('../server.cjs');

(async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'mf-organization-'));
  const file = path.join(root, 'data', 'organization.json');
  const empty = {version: 1, institution: '', institutionAddress: ''};
  const value = {institution: 'Тестовая клиника «Пример»', institutionAddress: 'Тестовая улица, 1'};
  let server, url;
  async function start() {
    server = await createApp(root);
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    url = 'http://127.0.0.1:' + server.address().port;
  }
  async function stop() {
    if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    server = null;
  }
  async function request(body, status = 200) {
    const response = await fetch(url + '/api/organization', {
      method: body === undefined ? 'GET' : 'POST',
      headers: {'X-Medical-Forms': '1', 'Content-Type': 'application/json'},
      ...(body === undefined ? {} : {body: JSON.stringify(body)})
    });
    assert.equal(response.status, status);
    return response.json();
  }
  try {
    await start();
    assert.deepEqual((await request()).state, empty);
    const untouched = await Promise.all(['medications.json', 'reagents.json', 'patients.json', 'record-templates.json'].map(name => fs.readFile(path.join(root, 'data', name))));
    assert.equal((await fetch(url + '/api/organization')).status, 403);
    assert.equal((await fetch(url + '/data/organization.json')).status, 404);
    assert.equal((await fetch(url + '/api/organization', {headers: {'X-Medical-Forms': '1', Origin: 'https://other.invalid'}})).status, 403);
    assert.equal((await fetch(url + '/api/organization', {method: 'POST', headers: {'X-Medical-Forms': '1', Origin: 'https://other.invalid', 'Content-Type': 'application/json'}, body: JSON.stringify({operation: 'save', ...value})})).status, 403);
    assert.deepEqual((await request({operation: 'save', ...value, institution: '  '+value.institution+'  '})).state, {version: 1, ...value});
    assert.deepEqual(JSON.parse(await fs.readFile(file, 'utf8')), {version: 1, ...value});
    await request({operation: 'save', ...value, institution: {}}, 400);
    await request({operation: 'save', ...value, institutionAddress: 'x'.repeat(501)}, 400);
    await request({operation: 'save', ...value, institution: 'a\nb'}, 400);
    await request({operation: 'save', ...value, institution: 'x'.repeat(17000)}, 413);
    assert.deepEqual((await request()).state, {version: 1, ...value});
    await stop();
    await start();
    assert.deepEqual((await request()).state, {version: 1, ...value});
    assert.deepEqual((await request({operation: 'save', institution: '', institutionAddress: ''})).state, empty);
    assert.deepEqual(await Promise.all(['medications.json', 'reagents.json', 'patients.json', 'record-templates.json'].map(name => fs.readFile(path.join(root, 'data', name)))), untouched);
    await fs.writeFile(file, '{broken');
    await request(undefined, 400);
    await request({operation: 'save', ...value}, 400);
    assert.equal(await fs.readFile(file, 'utf8'), '{broken');
    assert.equal((await fetch(url + '/api/patients', {headers: {'X-Medical-Forms': '1'}})).status, 200);
    console.log('Organization JSON: blank defaults, validation, atomic persistence, restart, clearing and independent patient/catalog databases.');
  } finally {
    await stop();
    await fs.rm(root, {recursive: true, force: true});
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
