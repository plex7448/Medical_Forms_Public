'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),{randomUUID}=require('node:crypto');
require('./dist/schedule.js');
const {normalizeState,normalizeMedication}=require('./dist/local-catalog.js');
const empty=()=>normalizeState({version:1,medications:[],reagents:{}});
async function atomicWrite(file,value){const tmp=file+'.'+randomUUID()+'.tmp';let handle;try{handle=await fs.open(tmp,'wx',0o600);await handle.writeFile(JSON.stringify(value,null,2)+'\n','utf8');await handle.sync();await handle.close();handle=null;await fs.rename(tmp,file);}finally{if(handle)await handle.close();await fs.rm(tmp,{force:true});}}
function createDatabase(root){
 const dir=path.join(root,'data'),medPath=path.join(dir,'medications.json'),reagPath=path.join(dir,'reagents.json'),journal=path.join(dir,'.pending-database.json');let pending=Promise.resolve();
 const enqueue=f=>{const task=pending.then(f);pending=task.catch(()=>{});return task;};
 async function writeFiles(s){await atomicWrite(medPath,{version:1,medications:s.medications});await atomicWrite(reagPath,{version:1,reagents:s.reagents});}
 async function recover(){let raw;try{raw=await fs.readFile(journal,'utf8');}catch(e){if(e.code==='ENOENT')return;throw e;}const next=normalizeState(JSON.parse(raw));await writeFiles(next);await fs.rm(journal);}
 async function read(){await recover();const [med,reag]=await Promise.all([fs.readFile(medPath,'utf8'),fs.readFile(reagPath,'utf8')]);const m=JSON.parse(med),r=JSON.parse(reag);if(m.version!==1||r.version!==1)throw new Error('Неизвестная версия JSON-файлов.');return normalizeState({version:1,medications:m.medications,reagents:r.reagents});}
 async function init(){return enqueue(async()=>{await fs.mkdir(dir,{recursive:true});await recover();const s=empty();for(const [file,value]of [[medPath,{version:1,medications:[]}],[reagPath,{version:1,reagents:s.reagents}]]){let h;try{h=await fs.open(file,'wx',0o600);await h.writeFile(JSON.stringify(value,null,2)+'\n');}catch(e){if(e.code!=='EEXIST')throw e;}finally{if(h)await h.close();}}return read();});}
 function mutate(body){return enqueue(async()=>{const next=await read();let medication;
  switch(body?.operation){
   case 'save-medication':medication=normalizeMedication(body.medication);if(!medication.id)medication.id=randomUUID();{const i=next.medications.findIndex(m=>m.id===medication.id);if(i<0)next.medications.push(medication);else next.medications[i]=medication;}break;
   case 'delete-medication':if(typeof body.id!=='string'||!body.id)throw new Error('Укажите идентификатор схемы.');next.medications=next.medications.filter(m=>m.id!==body.id);break;
   case 'save-reagents':next.reagents=body.reagents;break;
   case 'import':{const s=normalizeState(body.state);next.medications=s.medications;next.reagents=s.reagents;break;}
   default:throw new Error('Неизвестная операция базы.');
  }
  const valid=normalizeState(next);await atomicWrite(journal,valid);await writeFiles(valid);await fs.rm(journal);return {state:valid,...(medication?{medication}:{})};
 });}
 return {init,read:()=>enqueue(read),mutate};
}
function createOrganizationDatabase(root){
 const dir=path.join(root,'data'),file=path.join(dir,'organization.json');
 const fields={institution:300,institutionAddress:500};
 const empty={version:1,institution:'',institutionAddress:''};
 let pending=Promise.resolve();
 const enqueue=task=>{const result=pending.then(task);pending=result.catch(()=>{});return result;};
 function normalize(input){
  const state={version:1};
  for(const [key,max] of Object.entries(fields)){
   const value=input?.[key];
   if(typeof value!=='string'||value.length>max||/[\u0000-\u001f\u007f]/u.test(value))throw new Error('Некорректные реквизиты организации.');
   state[key]=value.trim();
  }
  return state;
 }
 async function init(){
  await fs.mkdir(dir,{recursive:true});
  const handle=await fs.open(file,'wx',0o600).catch(error=>{if(error.code!=='EEXIST')throw error;});
  if(handle){try{await handle.writeFile(JSON.stringify(empty,null,2)+'\n','utf8');}finally{await handle.close();}}
 }
 async function read(){
  const raw=await fs.readFile(file,'utf8');
  try{const state=JSON.parse(raw);if(state?.version!==1)throw new Error();return normalize(state);}
  catch{throw new Error('Некорректный файл data/organization.json. Исправьте его, чтобы сохранить реквизиты.');}
 }
 return {init,read:()=>enqueue(read),mutate:body=>enqueue(async()=>{
  if(body?.operation!=='save')throw new Error('Неизвестная операция реквизитов.');
  const state=normalize(body);
  await read(); // Do not silently overwrite a damaged settings file.
  await atomicWrite(file,state);
  return {state};
 })};
}
module.exports={atomicWrite,createDatabase,createOrganizationDatabase};
