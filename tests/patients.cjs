'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {createApp}=require('../server.cjs'),M=require('../dist/patient-model.js'),{createStore}=require('../dist/patient-store.js');
(async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'patients-json-'));let server,url;
 async function start(){server=await createApp(root);await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;}
 async function stop(){server.closeAllConnections();await new Promise(r=>server.close(r));server=null;}
 async function api(body,expected=200){const r=await fetch(url+'/api/patients',{method:body?'POST':'GET',headers:{'X-Medical-Forms':'1',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});const value=await r.json();assert.equal(r.status,expected,JSON.stringify(value));return value;}
 try{
  await fs.mkdir(path.join(root,'dist'));await fs.writeFile(path.join(root,'dist/index.html'),'patients test');await start();
  const meds=await fs.readFile(path.join(root,'data/medications.json'),'utf8'),reagents=await fs.readFile(path.join(root,'data/reagents.json'),'utf8');
  let state=(await api()).state;assert.deepEqual(state,M.empty());
  const base={profile:{patient:'Тестовый пациент',birth:'1990-03-02',record:'TEST-01',ward:'304',doctor:'Врач А'},admission:'2026-10-01',discharge:'',notes:'Только тест'};
  let result=await api({operation:'save-patient',patient:base}),id=result.patientId;state=result.state;let p=state.patients[0];assert(p.id);assert.equal(p.profile.ward,'304');
  result=await api({operation:'save-forms',id,expectedRevision:p.revision,profile:p.profile,forms:{medications:[{name:'Тестовая схема',frequency:2,times:['08:00','20:00'],start:'2026-10-01',end:'',dose:'10 мг'}],studies:[{name:'Тест исследования',assigned:'2026-10-02'}],extra:{operation:'Тест операции',bloodGroup:'A (II)'},viewStart:'2026-10-01',viewLength:14}});p=result.state.patients[0];
  const rev=p.revision;const entries=await Promise.all(['Врач А','Врач Б'].map((author,i)=>api({operation:'save-event',patientId:id,event:{kind:'diary',date:'2026-10-02',time:i?'20:00':'08:00',title:'Дневник '+i,author,body:'Строка 1\nСтрока 2'}})));
  state=(await api()).state;p=state.patients[0];assert.equal(p.events.length,2);assert.equal(p.forms.medications[0].times.length,2);assert.equal(new Set(p.events.map(e=>e.author)).size,2);
  await api({operation:'save-forms',id,expectedRevision:rev,profile:p.profile,forms:p.forms},409);
  let event=p.events[0];result=await api({operation:'save-event',patientId:id,expectedRevision:event.revision,event:{...event,title:'Исправленный дневник'}});let edited=result.state.patients[0].events.find(e=>e.id===event.id);assert.equal(edited.createdAt,event.createdAt);assert.equal(edited.revision,event.revision+1);
  await api({operation:'save-event',patientId:id,expectedRevision:event.revision,event:{...event,title:'Устаревшая правка'}},409);
  await api({operation:'delete-event',patientId:id,id:event.id,expectedRevision:event.revision},409);
  await api({operation:'delete-event',patientId:id,id:event.id,expectedRevision:edited.revision});
  p=(await api()).state.patients[0];assert.equal(p.events.length,1);
  await api({operation:'save-event',patientId:id,event:{kind:'operation',date:'2026-10-03',time:'12:30',title:'Тестовая операция',author:'Врач Б',status:'planned',body:'Описание'}});
  p=(await api()).state.patients[0];result=await api({operation:'save-patient',expectedRevision:p.revision,patient:{...p,profile:{...p.profile,ward:'305'},forms:{},events:[]}});p=result.state.patients[0];assert.equal(p.events.length,2);assert.equal(p.forms.extra.operation,'Тест операции');assert.equal(p.profile.ward,'305');
  const store=createStore({location:{protocol:'http:'},fetch:(endpoint,opts)=>fetch(url+endpoint,opts)});await store.load();const exported=store.exportJSON(),imported=M.state(JSON.parse(exported));assert.equal(imported.patients[0].events[0].body,'Строка 1\nСтрока 2');
  const bytes=await fs.readFile(path.join(root,'data/patients.json'),'utf8');
  for(const bad of [{...base,admission:'2026-02-30'},{...base,discharge:'2026-09-30'},{...base,profile:{patient:''}}])await api({operation:'save-patient',patient:bad},400);
  for(const bad of [{kind:'unknown',date:'2026-10-01',title:'X'},{kind:'diary',date:'2026-10-01',time:'25:00',title:'X'},{kind:'diary',date:'2026-10-01',title:''}])await api({operation:'save-event',patientId:id,event:bad},400);
  assert.equal(await fs.readFile(path.join(root,'data/patients.json'),'utf8'),bytes);
  const duplicated=JSON.parse(exported);duplicated.patients.push(duplicated.patients[0]);assert.throws(()=>M.state(duplicated),/повторяется/);
  let current=(await api()).state;result=await api({operation:'import',state:imported,mode:'add',expectedRevision:current.revision});assert.equal(result.state.patients.length,1);
  const newImport=JSON.parse(exported);newImport.patients[0].id='import-new-patient';current=result.state;result=await api({operation:'import',state:newImport,mode:'add',expectedRevision:current.revision});assert.equal(result.state.patients.length,2);
  await api({operation:'import',state:imported,mode:'replace',expectedRevision:current.revision},409);
  current=result.state;const toReplace=M.empty();result=await api({operation:'import',state:toReplace,mode:'replace',expectedRevision:current.revision});assert.equal(result.state.patients.length,0);assert(result.backup.startsWith('patients-backup-'));const backup=M.state(JSON.parse(await fs.readFile(path.join(root,'data',result.backup),'utf8')));assert.equal(backup.patients.length,2);
  current=result.state;result=await api({operation:'import',state:imported,mode:'replace',expectedRevision:current.revision});p=result.state.patients[0];assert(p.revision>imported.patients[0].revision);
  await stop();await start();state=(await api()).state;assert.equal(state.patients[0].events.length,2);assert.equal(state.patients[0].profile.ward,'305');assert.equal(state.patients[0].forms.studies[0].name,'Тест исследования');
  assert.equal((await fetch(url+'/api/patients')).status,403);assert.equal((await fetch(url+'/data/patients.json')).status,404);assert.equal((await fetch(url+'/api/patients',{headers:{'X-Medical-Forms':'1',Origin:'https://example.com'}})).status,403);
  p=state.patients[0];await api({operation:'delete-patient',id:p.id,expectedRevision:p.revision-1},409);await api({operation:'delete-patient',id:p.id,expectedRevision:p.revision});assert.equal((await api()).state.patients.length,0);
  assert.equal(await fs.readFile(path.join(root,'data/medications.json'),'utf8'),meds);assert.equal(await fs.readFile(path.join(root,'data/reagents.json'),'utf8'),reagents);
  await stop();await fs.writeFile(path.join(root,'data/patients.json'),'{broken');await assert.rejects(createApp(root),/patients.json/);assert.equal(await fs.readFile(path.join(root,'data/patients.json'),'utf8'),'{broken');
  const pending=[];const racing=createStore({location:{protocol:'http:'},fetch:()=>new Promise(resolve=>pending.push(resolve))});const first=racing.load(),second=racing.load();pending[1]({ok:true,json:async()=>({state:{...M.empty(),revision:2}})});await second;pending[0]({ok:true,json:async()=>({state:{...M.empty(),revision:1}})});await first;assert.equal(racing.snapshot().revision,2);
  assert(M.present({...base,discharge:'2026-10-10'},'2026-10-10'));assert(!M.present({...base,discharge:'2026-10-10'},'2026-10-11'));
  console.log('Patients HTTP/JSON: patient/event CRUD, multiple doctors per day, saved forms, restart persistence, stale edit conflicts, import add/replace/backups, invalid data preservation and independent catalogs passed.');
 }finally{if(server)await stop();await fs.rm(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1;});
