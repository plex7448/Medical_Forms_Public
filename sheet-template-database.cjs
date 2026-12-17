'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),{randomUUID}=require('node:crypto');
const {atomicWrite}=require('./file-database.cjs');
const limits=Object.freeze({medications:200,research:500}), sizeLimit=8*1024*1024;
const empty=()=>({version:1,medications:[],research:[]});
function fail(message,status=400){throw Object.assign(new Error(message),{status});}
function text(value,max,required=false){
 if(typeof value!=='string'||value.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(value)||required&&!value.trim())fail('Проверьте название и текст полей шаблона.');
 return value.trim();
}
function template(kind,value){
 if(!Object.hasOwn(limits,kind)||!Array.isArray(value.rows)||!value.rows.length||value.rows.length>limits[kind])fail('Недопустимый тип шаблона или количество строк.');
 const name=text(value.name,200,true);
 const rows=value.rows.map(row=>{
  const name=text(row?.name,10000,true);
  if(kind==='research')return {name};
  const {frequency,times}=row;
  if(!Number.isInteger(frequency)||frequency<1||frequency>12||!Array.isArray(times)||times.length!==frequency||times.some(t=>typeof t!=='string'||t!==''&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))fail('Проверьте частоту и время приёма в шаблоне.');
  return {name,dose:text(row.dose??'',10000),route:text(row.route??'',10000),note:text(row.note??'',10000),frequency,times:[...times]};
 });
 return {name,rows};
}
function createSheetTemplateDatabase(root){
 const dir=path.join(root,'data'),file=path.join(dir,'sheet-templates.json');
 let pending=Promise.resolve();
 function enqueue(fn){const next=pending.then(fn);pending=next.catch(()=>{});return next;}
 async function init(){
  await fs.mkdir(dir,{recursive:true});
  const handle=await fs.open(file,'wx',0o600).catch(error=>{if(error.code!=='EEXIST')throw error;});
  if(handle){try{await handle.writeFile(JSON.stringify(empty(),null,2)+'\n');}finally{await handle.close();}}
 }
 async function read(){
  try{
   const raw=JSON.parse(await fs.readFile(file,'utf8')),state=empty(),ids=new Set();
   if(raw?.version!==1)throw new Error();
   for(const kind of Object.keys(limits)){
    if(!Array.isArray(raw[kind]))throw new Error();
    state[kind]=raw[kind].map(value=>{
     const id=text(value?.id,120,true);
     if(!/^[a-zA-Z0-9_-]+$/.test(id)||ids.has(id))throw new Error();
     ids.add(id);return {id,...template(kind,value)};
    });
   }
   return state;
  }catch{fail('Не удалось прочитать data/sheet-templates.json. Исправьте файл до сохранения шаблонов.',500);}
 }
 function mutate(body){return enqueue(async()=>{
  if(body?.operation!=='create')fail('Неизвестная операция шаблонов листов.');
  const item={id:randomUUID(),...template(body.kind,body)},state=await read();
  state[body.kind].push(item);
  if(Buffer.byteLength(JSON.stringify(state,null,2)+'\n')>sizeLimit)fail('Справочник шаблонов превышает 8 МБ.',413);
  await atomicWrite(file,state);
  return {state,templateId:item.id};
 });}
 return {init,read:()=>enqueue(read),mutate};
}
module.exports={createSheetTemplateDatabase};