'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),{randomUUID}=require('node:crypto');
require('./dist/schedule.js');require('./dist/patient-model.js');const T=require('./dist/event-templates.js');
function createEventTemplateDatabase(root){
 const dir=path.join(root,'data'),file=path.join(dir,'record-templates.json');let pending=Promise.resolve();
 const enqueue=f=>{const task=pending.then(f);pending=task.catch(()=>{});return task;};
 async function read(){try{return T.state(JSON.parse(await fs.readFile(file,'utf8')));}catch(e){throw new T.TemplateError('Файл record-templates.json не удалось прочитать: '+e.message,500);}}
 async function write(s){const raw=JSON.stringify(s,null,2)+'\n';if(Buffer.byteLength(raw)>32*1024*1024)throw new T.TemplateError('Справочник шаблонов превышает 32 МБ.',413);const tmp=file+'.'+randomUUID()+'.tmp';let h;try{h=await fs.open(tmp,'wx',0o600);await h.writeFile(raw);await h.sync();await h.close();h=null;await fs.rename(tmp,file);}finally{if(h)await h.close();await fs.rm(tmp,{force:true});}}
 async function init(){return enqueue(async()=>{await fs.mkdir(dir,{recursive:true});let h;try{h=await fs.open(file,'wx',0o600);await h.writeFile(JSON.stringify(T.empty(),null,2)+'\n');}catch(e){if(e.code!=='EEXIST')throw e;}finally{if(h)await h.close();}return read();});}
 const check=(actual,expected)=>{if(actual!==expected)throw new T.TemplateError('Шаблон или категория изменены в другом окне. Обновите справочник; текущие поля не перезаписаны.',409);};
 function mutate(body){return enqueue(async()=>{const next=await read();let category,template;
  switch(body?.operation){
   case 'save-category':category=T.category(body.category);if(category.id){const i=next.categories.findIndex(c=>c.id===category.id);if(i<0)throw new T.TemplateError('Категория удалена в другом окне.',409);check(next.categories[i].revision,body.expectedRevision);category.revision=next.categories[i].revision+1;next.categories[i]=category;}else{category.id=randomUUID();category.revision=1;next.categories.push(category);}break;
   case 'delete-category':{const old=next.categories.find(c=>c.id===body.id);if(!old)throw new T.TemplateError('Категория не найдена.',404);check(old.revision,body.expectedRevision);if(next.categories.some(c=>c.parentId===body.id)||next.templates.some(t=>t.categoryId===body.id))throw new T.TemplateError('Категория содержит шаблоны или подкатегории. Сначала переместите их или удалите.');next.categories=next.categories.filter(c=>c.id!==body.id);break;}
   case 'save-template':template=T.template(body.template);if(template.id){const i=next.templates.findIndex(t=>t.id===template.id);if(i<0)throw new T.TemplateError('Шаблон удалён в другом окне.',409);check(next.templates[i].revision,body.expectedRevision);template.revision=next.templates[i].revision+1;next.templates[i]=template;}else{template.id=randomUUID();template.revision=1;next.templates.push(template);}break;
   case 'delete-template':{const old=next.templates.find(t=>t.id===body.id);if(!old)throw new T.TemplateError('Шаблон не найден.',404);check(old.revision,body.expectedRevision);next.templates=next.templates.filter(t=>t.id!==body.id);break;}
   default:throw new T.TemplateError('Неизвестная операция справочника шаблонов.');
  }
  next.revision++;const valid=T.state(next);await write(valid);return {state:valid,categoryId:category?.id,templateId:template?.id};
 });}
 return {init,read:()=>enqueue(read),mutate};
}
module.exports={createEventTemplateDatabase};
