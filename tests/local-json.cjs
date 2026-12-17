'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {createApp}=require('../server.cjs');
const {createDatabase}=require('../file-database.cjs');
const LocalCatalog=require('../dist/local-catalog.js');
(async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'medical-json-'));let server;
 async function start(){server=await createApp(root);await new Promise(r=>server.listen(0,'127.0.0.1',r));return 'http://127.0.0.1:'+server.address().port;}
 async function stop(){server.closeAllConnections();await new Promise(r=>server.close(r));server=null;}
 try{
  await fs.mkdir(path.join(root,'dist'));await fs.writeFile(path.join(root,'dist/index.html'),'<html>test</html>');
  let url=await start();const env=()=>({location:{protocol:'http:'},fetch:(p,o)=>fetch(url+p,o)});
  const a=LocalCatalog.createStore(env()),b=LocalCatalog.createStore(env());await a.init();await b.init();
  const med={name:'Тестовый препарат',group:'Антибиотики',dose:'10 мг',route:'per os',frequency:2,times:['08:00','20:00'],note:'',patient:'не сохранять',start:'2026-10-09'};
  await Promise.all([a.saveMedication(med),b.saveMedication({...med,name:'Вторая схема'})]);await a.init();assert.equal(a.snapshot().medications.length,2);
  await a.saveReagents({antiA:'A-123',antiAExpiry:'2027-12-31',antiB:'B-456',manufacturer:'Производитель'});
  const meds=JSON.parse(await fs.readFile(path.join(root,'data/medications.json'))),reagents=JSON.parse(await fs.readFile(path.join(root,'data/reagents.json')));
  assert.equal(meds.medications.length,2);assert.equal(reagents.reagents.antiA,'A-123');assert(!JSON.stringify(meds).includes('не сохранять'));assert(!JSON.stringify(meds).includes('2026-10-09'));
  const id=a.snapshot().medications[0].id;await a.saveMedication({...med,id,dose:'15 мг'});assert.equal(a.snapshot().medications.length,2);assert.equal(a.snapshot().medications[0].dose,'15 мг');
  const legacy=a.snapshot();legacy.medications.forEach(m=>delete m.group);await a.importJSON(JSON.stringify(legacy));assert.equal(a.snapshot().medications[0].group,'');await a.saveMedication({...med,id:a.snapshot().medications[0].id});
  const before=await fs.readFile(path.join(root,'data/reagents.json'),'utf8');await assert.rejects(a.saveReagents({antiAExpiry:'2027-02-30'}));assert.equal(await fs.readFile(path.join(root,'data/reagents.json'),'utf8'),before);
  const exported=a.exportJSON();await a.deleteMedication(id);assert.equal(a.snapshot().medications.length,1);await a.importJSON(exported);assert.equal(a.snapshot().medications.length,2);
  const bad=JSON.parse(exported);bad.medications.push(bad.medications[0]);await assert.rejects(a.importJSON(JSON.stringify(bad)));assert.equal(a.snapshot().medications.length,2);
  assert.equal((await fetch(url+'/')).status,200);assert.equal((await fetch(url+'/data/medications.json')).status,404);assert.equal((await fetch(url+'/server.cjs')).status,404);
  assert.equal((await fetch(url+'/api/local-database')).status,403);assert.equal((await fetch(url+'/api/local-database',{headers:{'X-Medical-Forms':'1',Origin:'https://example.com'}})).status,403);
  assert.equal((await fetch(url+'/api/local-database',{method:'POST',headers:{'X-Medical-Forms':'1','Content-Type':'application/json'},body:'{'})).status,400);
  await stop();url=await start();const reopened=LocalCatalog.createStore(env());const state=await reopened.init();assert.equal(state.medications.length,2);assert.equal(state.medications[0].group,'Антибиотики');assert.equal(state.reagents.antiA,'A-123');
  await stop();const medfile=path.join(root,'data/medications.json');const manual=JSON.parse(await fs.readFile(medfile));manual.medications[0].dose='25 мг';await fs.writeFile(medfile,JSON.stringify(manual));url=await start();await reopened.init();assert.equal(reopened.snapshot().medications[0].dose,'25 мг');await stop();
  const pending=reopened.snapshot();pending.reagents.antiA='После восстановления';await fs.writeFile(path.join(root,'data/.pending-database.json'),JSON.stringify(pending));const db=createDatabase(root);await db.init();assert.equal((await db.read()).reagents.antiA,'После восстановления');await assert.rejects(fs.access(path.join(root,'data/.pending-database.json')));
  await fs.writeFile(medfile,'{broken JSON');await assert.rejects(createApp(root));assert.equal(await fs.readFile(medfile,'utf8'),'{broken JSON');
  const unavailable=LocalCatalog.createStore({location:{protocol:'file:'},fetch(){throw new Error('must not fetch');}});await assert.rejects(unavailable.init(),/start.cmd/);
  console.log('Real HTTP + JSON files: persistence after server restart, direct file loading, concurrent saves, edits/deletes, import/export, invalid data preservation and interrupted save recovery passed.');
 }finally{if(server)await stop();await fs.rm(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1;});
