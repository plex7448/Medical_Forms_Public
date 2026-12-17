'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {createApp}=require('../server.cjs'),T=require('../dist/event-templates.js');
(async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'record-templates-'));let server,url;
 async function start(){server=await createApp(dir);await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;}
 async function stop(){await new Promise(r=>server.close(r));server=null;}
 async function request(body,status=200){const r=await fetch(url+'/api/event-templates',{method:body?'POST':'GET',headers:{'X-Medical-Forms':'1',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});assert.equal(r.status,status);return r.json();}
 async function cat(name,parentId=''){return request({operation:'save-category',category:{name,parentId}});}
 try{
  await start();assert.deepEqual((await request()).state,T.empty());const before=await fs.readFile(path.join(dir,'data/patients.json'),'utf8');
  const root=(await cat('Хирургия')).categoryId,child=(await cat('Послеоперационные',root)).categoryId,grand=(await cat('Плановые',child)).categoryId;
  let s=(await request()).state;assert.equal(T.categoryPath(s,grand),'Хирургия / Послеоперационные / Плановые');assert(T.descendants(s,root).has(grand));
  await request({operation:'save-category',category:{name:'плановые',parentId:child}},400);
  const rootCat=s.categories.find(c=>c.id===root);await request({operation:'save-category',category:{...rootCat,parentId:grand},expectedRevision:rootCat.revision},400);
  const fourth=(await cat('Уровень 4',grand)).categoryId,fifth=(await cat('Уровень 5',fourth)).categoryId;await request({operation:'save-category',category:{name:'Уровень 6',parentId:fifth}},400);
  const value={name:'Осмотр после операции',categoryId:grand,kind:'diary',title:'Обход',body:'Жалобы: заполняются врачом.',document:{type:'initial',fields:{objective:'Описание объективного статуса',complaints:'Текст жалоб',admissionTime:'07:30'}},date:'1999-01-01',time:'08:00',author:'Не сохранять',profile:{patient:'Не копировать'}};
  let saved=await request({operation:'save-template',template:value}),tpl=saved.state.templates[0];assert(!('author' in tpl));assert(!('date' in tpl));assert(!('profile' in tpl));assert(!('admissionTime' in tpl.document.fields));
  await request({operation:'delete-category',id:grand,expectedRevision:1},400);
  const base={kind:'diary',title:'',body:'',date:'2026-10-28',time:'13:45',author:'Автор текущей записи',status:'planned',document:{type:'diary',fields:{}}};
  const inserted=T.apply(base,tpl,'empty');assert.equal(inserted.document.type,'initial');assert.equal(inserted.time,'13:45');assert.equal(inserted.author,base.author);assert.equal(base.title,'');
  const current={...base,title:'Свой заголовок',body:'Свой текст',document:{type:'initial',fields:{objective:'Свой статус',complaints:'',admissionTime:'10:02'}}};
  const merged=T.apply(current,tpl,'empty');assert.equal(merged.title,current.title);assert.equal(merged.body,current.body);assert.equal(merged.document.fields.objective,'Свой статус');assert.equal(merged.document.fields.complaints,'Текст жалоб');
  const replaced=T.apply(current,tpl,'replace');assert.equal(replaced.body,tpl.body);assert.equal(replaced.date,current.date);assert.equal(replaced.status,current.status);assert.equal(replaced.document.fields.admissionTime,'10:02');assert.throws(()=>T.apply({...base,body:'Свой текст'},tpl,'empty'),/Тип формы/);
  const results=await Promise.all([request({operation:'save-template',template:{...tpl,name:'Изменённый шаблон'},expectedRevision:tpl.revision}),request({operation:'save-template',template:{...tpl,name:'Устаревшая правка'},expectedRevision:tpl.revision},409)]);tpl=results[0].state.templates[0];assert.equal(tpl.revision,2);
  assert.equal(await fs.readFile(path.join(dir,'data/patients.json'),'utf8'),before);
  const persisted=JSON.parse(await fs.readFile(path.join(dir,'data/record-templates.json'),'utf8'));assert.equal(persisted.templates[0].name,'Изменённый шаблон');
  await stop();await start();assert.deepEqual((await request()).state,persisted);
  const store=T.createStore({location:{protocol:'http:'},fetch:(resource,options)=>fetch(url+resource,options)});await store.load();assert.equal(store.snapshot().templates[0].body,value.body);
  await store.mutate({operation:'save-category',category:{name:'Исследования'}});const target=store.snapshot().categories.find(c=>c.name==='Исследования');
  await request({operation:'save-template',template:{...tpl,categoryId:target.id},expectedRevision:tpl.revision});s=(await request()).state;assert.equal(s.templates[0].categoryId,target.id);
  const childCat=s.categories.find(c=>c.id===child);await request({operation:'save-category',category:{...childCat,name:'Переименованные',parentId:target.id},expectedRevision:childCat.revision});assert.equal(T.categoryPath((await request()).state,grand),'Исследования / Переименованные / Плановые');
  tpl=(await request()).state.templates[0];await request({operation:'delete-template',id:tpl.id,expectedRevision:tpl.revision});assert.equal((await request()).state.templates.length,0);
  await request({operation:'delete-category',id:root,expectedRevision:rootCat.revision});
  assert.equal((await fetch(url+'/api/event-templates')).status,403);assert.equal((await fetch(url+'/api/event-templates',{headers:{'X-Medical-Forms':'1',Origin:'https://invalid.example'}})).status,403);assert.equal((await fetch(url+'/data/record-templates.json')).status,404);
  await stop();await fs.writeFile(path.join(dir,'data/record-templates.json'),'{broken');await assert.rejects(createApp(dir),/record-templates.json/);assert.equal(await fs.readFile(path.join(dir,'data/record-templates.json'),'utf8'),'{broken');
  console.log('Record templates: hierarchy/cycles/depth, CRUD/moves, startup persistence, stale edit protection, independent patient data, safe merge/replace, metadata preservation and damaged-file protection passed.');
 }finally{if(server)await stop();await fs.rm(dir,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1;});
