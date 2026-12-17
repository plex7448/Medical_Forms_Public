'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),{randomUUID}=require('node:crypto');
require('./dist/schedule.js');const M=require('./dist/patient-model.js');
function createPatientDatabase(root){
 const dir=path.join(root,'data'),file=path.join(dir,'patients.json');let pending=Promise.resolve();
 const enqueue=f=>{const task=pending.then(f);pending=task.catch(()=>{});return task;};
 async function write(value){const tmp=file+'.'+randomUUID()+'.tmp';let h;try{h=await fs.open(tmp,'wx',0o600);await h.writeFile(JSON.stringify(value,null,2)+'\n');await h.sync();await h.close();h=null;await fs.rename(tmp,file);}finally{if(h)await h.close();await fs.rm(tmp,{force:true});}}
 async function read(){try{return M.state(JSON.parse(await fs.readFile(file,'utf8')));}catch(e){throw new M.PatientError('Файл patients.json не удалось прочитать: '+e.message,500);}}
 function check(actual,expected){if(expected!==actual)throw new M.PatientError('Данные изменились в другом окне. Обновите базу; текущие поля не перезаписаны.',409);}
 const now=()=>new Date().toISOString();
 function get(s,id){const p=s.patients.find(p=>p.id===id);if(!p)throw new M.PatientError('Пациент не найден. Обновите базу.',404);return p;}
 async function init(){return enqueue(async()=>{await fs.mkdir(dir,{recursive:true});let h;try{h=await fs.open(file,'wx',0o600);await h.writeFile(JSON.stringify(M.empty(),null,2)+'\n');}catch(e){if(e.code!=='EEXIST')throw e;}finally{if(h)await h.close();}return read();});}
 function mutate(body){return enqueue(async()=>{
  const next=await read();let selected,event,backup;
  switch(body?.operation){
   case 'save-patient':{
    const value=M.patient({...body.patient,events:[],forms:body.patient?.forms??{}});
    if(value.id){selected=get(next,value.id);check(selected.revision,body.expectedRevision);selected.profile=value.profile;selected.admission=value.admission;selected.discharge=value.discharge;selected.notes=value.notes;selected.revision++;selected.updatedAt=now();}
    else{value.id=randomUUID();value.revision=1;value.createdAt=value.updatedAt=now();next.patients.push(value);selected=value;}
    break;
   }
   case 'save-forms':selected=get(next,body.id);check(selected.revision,body.expectedRevision);selected.profile=M.profile(body.profile);selected.forms=M.forms(body.forms);selected.revision++;selected.updatedAt=now();break;
   case 'delete-patient':selected=get(next,body.id);check(selected.revision,body.expectedRevision);next.patients=next.patients.filter(p=>p.id!==body.id);break;
   case 'save-event':{
    selected=get(next,body.patientId);event=M.event(body.event);const i=selected.events.findIndex(e=>e.id===event.id);
    if(event.id){if(i<0)throw new M.PatientError('Запись удалена в другом окне.',409);check(selected.events[i].revision,body.expectedRevision);event.createdAt=selected.events[i].createdAt;event.revision=selected.events[i].revision+1;selected.events[i]=event;}
    else{event.id=randomUUID();event.revision=1;event.createdAt=now();selected.events.push(event);}
    event.updatedAt=now();selected.revision++;selected.updatedAt=now();break;
   }
   case 'delete-event':{
    selected=get(next,body.patientId);const old=selected.events.find(e=>e.id===body.id);if(!old)throw new M.PatientError('Запись уже удалена.',409);check(old.revision,body.expectedRevision);selected.events=selected.events.filter(e=>e.id!==body.id);selected.revision++;selected.updatedAt=now();break;
   }
   case 'import':{
    check(next.revision,body.expectedRevision);const incoming=M.state(body.state);const original=new Map(next.patients.map(p=>[p.id,p]));
    if(!['add','replace'].includes(body.mode))throw new M.PatientError('Выберите режим импорта.');
    if(body.mode==='replace'){
     backup='patients-backup-'+now().replace(/[:.]/g,'-')+'-'+randomUUID()+'.json';await fs.writeFile(path.join(dir,backup),JSON.stringify(next,null,2)+'\n',{mode:0o600,flag:'wx'});
     next.patients=incoming.patients;
    }else{const known=new Set(next.patients.map(p=>p.id));next.patients.push(...incoming.patients.filter(p=>!known.has(p.id)));}
    // Invalidate open editors even when an imported revision happens to match.
    for(const p of next.patients){const old=(original.get(p.id));if(body.mode==='replace'){p.revision=Math.max(p.revision,old?.revision??0)+1;const oldEvents=new Map((old?.events||[]).map(e=>[e.id,e]));for(const e of p.events){const prior=oldEvents.get(e.id);e.revision=Math.max(e.revision,prior?.revision??0)+1;}}}
    break;
   }
   default:throw new M.PatientError('Неизвестная операция базы пациентов.');
  }
  next.revision++;const valid=M.state(next);await write(valid);return {state:valid,patientId:selected?.id,eventId:event?.id,backup};
 });}
 return {init,read:()=>enqueue(read),mutate};
}
module.exports={createPatientDatabase};
