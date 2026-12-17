(function(root){
'use strict';
const FORMAT='medical-record-templates',VERSION=1,M=root.PatientModel;
class TemplateError extends Error{constructor(message,status=400){super(message);this.status=status;}}
const fail=(s,status)=>{throw new TemplateError(s,status);},obj=v=>v&&typeof v==='object'&&!Array.isArray(v),clone=v=>JSON.parse(JSON.stringify(v));
function text(v='',max=300){if(typeof v!=='string'||v.length>max)fail('Недопустимое текстовое поле шаблона.');return v.trim();}
function id(v='',required=false){const s=text(v,120);if(required&&!s||s&&!/^[a-zA-Z0-9_-]+$/.test(s))fail('Некорректный идентификатор шаблона или категории.');return s;}
function revision(v=0){if(!Number.isSafeInteger(v)||v<0)fail('Некорректная версия справочника шаблонов.');return v;}
function category(v){if(!obj(v))fail('Некорректная категория шаблонов.');const name=text(v.name,120);if(!name)fail('Укажите название категории.');return {id:id(v.id),revision:revision(v.revision),name,parentId:id(v.parentId)};}
function template(v){
 if(!obj(v))fail('Некорректный шаблон.');const name=text(v.name,200);if(!name)fail('Укажите название шаблона.');
 const e=M.event({kind:v.kind,title:text(v.title??'',300)||name,date:'2000-01-01',body:v.body??'',document:v.document??{type:v.kind==='diary'?'diary':'plain',fields:{}}});
 delete e.document.fields.admissionTime;
 return {id:id(v.id),revision:revision(v.revision),name,categoryId:id(v.categoryId),kind:e.kind,title:e.title,body:e.body,document:e.document};
}
const empty=()=>({format:FORMAT,version:VERSION,revision:0,categories:[],templates:[]});
function state(v){
 if(!obj(v)||v.format!==FORMAT||v.version!==VERSION||!Array.isArray(v.categories)||v.categories.length>1000||!Array.isArray(v.templates)||v.templates.length>5000)fail('Неизвестный формат справочника шаблонов.');
 const categories=v.categories.map(category),templates=v.templates.map(template),byId=new Map();
 for(const c of categories){if(!c.id||byId.has(c.id))fail('Повторяется или отсутствует ID категории.');byId.set(c.id,c);}
 const names=new Set();for(const c of categories){const seen=new Set([c.id]);let parent=c.parentId,depth=1;const key=c.parentId+'\0'+c.name.toLocaleLowerCase('ru');if(names.has(key))fail('В этой категории уже есть подкатегория с таким названием.');names.add(key);
  while(parent){if(!byId.has(parent))fail('Родительская категория не найдена.');if(seen.has(parent))fail('Категория не может содержать саму себя.');seen.add(parent);parent=byId.get(parent).parentId;if(++depth>5)fail('Допустимо не более пяти уровней категорий.');}
 }
 const tids=new Set();for(const t of templates){if(!t.id||tids.has(t.id))fail('Повторяется или отсутствует ID шаблона.');tids.add(t.id);if(t.categoryId&&!byId.has(t.categoryId))fail('Категория шаблона не найдена.');}
 return {format:FORMAT,version:VERSION,revision:revision(v.revision),categories,templates};
}
function categoryPath(s,categoryId){const byId=new Map(s.categories.map(c=>[c.id,c])),parts=[];let c=byId.get(categoryId);while(c){parts.unshift(c.name);c=byId.get(c.parentId);}return parts.join(' / ');}
function descendants(s,categoryId){const ids=new Set([categoryId]);let changed=true;while(changed){changed=false;for(const c of s.categories)if(ids.has(c.parentId)&&!ids.has(c.id)){ids.add(c.id);changed=true;}}return ids;}
function apply(current,t,mode){
 t=template(t);if(!['empty','replace'].includes(mode))fail('Выберите режим вставки шаблона.');const next=clone(current),hasContent=!!(current.title?.trim()||current.body?.trim()||Object.values(current.document?.fields||{}).some(x=>x.trim()));
 if(mode==='replace'){next.kind=t.kind;next.title=t.title;next.body=t.body;next.document=clone(t.document);if(current.document?.fields?.admissionTime)next.document.fields.admissionTime=current.document.fields.admissionTime;return next;}
 const type=current.document?.type||(current.kind==='diary'?'diary':'plain');if(hasContent&&type!==t.document.type&&Object.values(t.document.fields).some(Boolean))fail('Тип формы отличается от шаблона. Выберите «Заменить содержимое» или измените форму записи.');
 if(!hasContent){next.kind=t.kind;next.document=clone(t.document);}else{next.document=clone(current.document||{type,fields:{}});next.document.fields??={};if(type===t.document.type)for(const [k,v] of Object.entries(t.document.fields))if(!next.document.fields[k]?.trim())next.document.fields[k]=v;}
 if(!next.title?.trim())next.title=t.title;if(!next.body?.trim())next.body=t.body;return next;
}
function createStore(env=root){let cached=empty(),pending=Promise.resolve(),ready=false;
 async function request(body){if(env.location?.protocol==='file:')fail('Шаблоны доступны при запуске через start.cmd / start.sh.');let response;try{response=await env.fetch('/api/event-templates',{method:body?'POST':'GET',cache:'no-store',headers:{'X-Medical-Forms':'1',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});}catch(e){fail('Локальный сервер шаблонов недоступен. Проверьте, что приложение запущено.');}
  let data;try{data=await response.json();}catch(e){fail('Справочник шаблонов недоступен. Обновите приложение и запустите его заново.');}if(!response.ok)fail(data.error||'Не удалось сохранить шаблоны.',response.status);const next=state(data.state);if(!ready||next.revision>=cached.revision)cached=next;ready=true;return {...data,state:clone(cached)};
 }
 return {load:()=>request(),snapshot:()=>clone(cached),mutate:body=>{const job=pending.then(()=>request(body));pending=job.catch(()=>{});return job;}};
}
const api={FORMAT,VERSION,TemplateError,empty,category,template,state,categoryPath,descendants,apply,createStore};root.EventTemplates=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
