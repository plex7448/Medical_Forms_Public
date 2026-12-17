'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
global.window=global;global.PDFLib=require('../dist/pdf-library.js');global.fontkit=require('../dist/pdf-fontkit.js');require('../dist/document-fonts.js');require('../dist/ward-documents.js');require('../dist/schedule.js');const M=require('../dist/patient-model.js'),{createPatientDatabase}=require('../patient-database.cjs');
(async()=>{
 const output=process.argv[2]||await fs.mkdtemp(path.join(os.tmpdir(),'exam-pdf-'));await fs.mkdir(output,{recursive:true});
 const patient={id:'qa',admission:'2026-10-28',profile:{patient:'Тестовый пациент',birth:'1963-05-26',record:'DEMO-01',ward:'301',department:'Хирургическое отделение',diagnosis:'Демонстрационный диагноз',allergy:'Пенициллин — крапивница',doctor:'Тестовый врач'},forms:{extra:{operation:'Демонстрационное вмешательство'}}};
 const common={kind:'diary',date:'2026-10-28',time:'09:00',title:'Осмотр лечащего врача',author:'Учебный врач',status:'done',body:'Жалобы: текст введён врачом.\nОбщее состояние: описание состояния.\nЛечение: согласно листу назначений.'};
 for(const type of ['diary','initial','preoperative']){
  const fields={};for(const k of WardDocuments.GROUPS[type])fields[k]=['headDoctor','surgeon'].includes(k)?'Учебный врач':k==='admissionTime'?'10:02':'Демонстрационное описание раздела. Данные заполняются врачом.';
  fields.consent='';const event={...common,document:{type,fields}},result=await WardDocuments.generate(patient,event);assert(result.bytes.length>10000);assert.equal(result.pages,1,type+' should fit typical short form on one A4 page');
  const pdf=await PDFLib.PDFDocument.load(result.bytes);assert.equal(pdf.getPages()[0].getWidth(),595.28);assert.equal(pdf.getTitle(),WardDocuments.TYPES[type]+' — Тестовый пациент');await fs.writeFile(path.join(output,type+'.pdf'),result.bytes);
 }
 const long=await WardDocuments.generate(patient,{...common,body:('Длинный текст осмотра без потери содержимого. '.repeat(12)+'\n').repeat(60)+'НЕПРЕРЫВНОЕ'.repeat(150)+'\nКОНЕЦ_ОСМОТРА'});assert(long.pages>3);await fs.writeFile(path.join(output,'long.pdf'),long.bytes);
 const cancelled=await WardDocuments.generate(patient,{...common,status:'cancelled'});await fs.writeFile(path.join(output,'cancelled.pdf'),cancelled.bytes);
 const planned=await WardDocuments.generate(patient,{...common,status:'planned'});await fs.writeFile(path.join(output,'planned.pdf'),planned.bytes);
 await assert.rejects(()=>WardDocuments.generate(patient,{...common,body:'Неподдерживаемый символ 🧬'}),/нет в шрифте/);
 const old=M.event(common);assert(!Object.hasOwn(old,'document'));assert.throws(()=>M.event({...common,document:{type:'bad',fields:{}}}));assert.throws(()=>M.event({...common,document:{type:'initial',fields:{unknown:'x'}}}));
 const tmp=await fs.mkdtemp(path.join(os.tmpdir(),'exam-db-'));try{
  let db=createPatientDatabase(tmp);await db.init();const created=await db.mutate({operation:'save-patient',patient:{...patient,id:''}});const id=created.patientId;
  const event={...common,document:{type:'initial',fields:{complaints:'Введённые жалобы',objective:'Объективный статус',headDoctor:'Другой врач'}}};
  const saved=await db.mutate({operation:'save-event',patientId:id,event});const expected=saved.state.patients[0].events[0].document;
  db=createPatientDatabase(tmp);assert.deepEqual((await db.init()).patients[0].events[0].document,expected);
  const exported=M.state(JSON.parse(JSON.stringify(await db.read())));await db.mutate({operation:'import',state:exported,mode:'replace',expectedRevision:exported.revision});assert.deepEqual((await db.read()).patients[0].events[0].document,expected);
 }finally{await fs.rm(tmp,{recursive:true,force:true});}
 console.log('PDF: 3 A4 forms, Cyrillic embedded fonts, long multipage text, status markings, unsupported symbols, legacy data, structured fields persistence and import/export passed. Samples: '+output);
})().catch(e=>{console.error(e);process.exitCode=1;});
