(function(root){
'use strict';
const FORMAT='medical-forms-patients',VERSION=1;
const kinds={diary:'Дневники',operation:'Операции',instrumental:'Инструментальные',laboratory:'Лабораторные',procedure:'Процедуры',other:'Прочее'};
const profileKeys=['patient','birth','age','record','ward','diagnosis','allergy','regime','diet','department','address','doctor','documentDate','institution','institutionAddress','workplace','profession','snils','doctorPhone'];
class PatientError extends Error{constructor(message,status=400){super(message);this.status=status;}}
const fail=m=>{throw new PatientError(m);};
const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
function text(v='',max=10000){if(typeof v!=='string'||v.length>max)fail('Недопустимое текстовое поле базы пациентов.');return v.trim();}
function id(v,optional=false){const s=text(v??'',120);if((!s&&!optional)||(s&&!/^[a-zA-Z0-9_-]+$/.test(s)))fail('Некорректный идентификатор записи.');return s;}
function date(v='',required=false){const s=text(v,10);if((required&&!s)||(s&&!root.Schedule.validDate(s)))fail('Проверьте дату в базе пациентов.');return s;}
function time(v=''){const s=text(v,5);if(s&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))fail('Проверьте время записи.');return s;}
function revision(v=0){if(!Number.isSafeInteger(v)||v<0)fail('Некорректная версия записи.');return v;}
function stamp(v=''){const s=text(v,40);if(s&&(!/^\d{4}-\d\d-\d\dT/.test(s)||!Number.isFinite(Date.parse(s))))fail('Некорректная дата изменения.');return s;}
function profile(v={}){if(!object(v))fail('Некорректные данные пациента.');const p={};for(const k of profileKeys)p[k]=text(v[k]??'',k==='patient'?300:10000);if(!p.patient)fail('Укажите ФИО пациента.');p.birth=date(p.birth);p.documentDate=date(p.documentDate);return p;}
function forms(v={}){
 if(!object(v))fail('Некорректные формы пациента.');const m=v.medications??[],s=v.studies??[],extra=v.extra??{};
 if(!Array.isArray(m)||m.length>200||!Array.isArray(s)||s.length>500||!object(extra)||Object.keys(extra).length>150)fail('Недопустимый размер сохранённых форм.');
 const medications=m.map(r=>{if(!object(r))fail('Некорректное назначение.');if(root.Schedule.isBlank(r)){
  if(['name','dose','route','note','start','end','frequency','times'].some(key=>Object.hasOwn(r,key)))fail('Пустая строка не может содержать данные назначения.');
  return {kind:'blank'};
 }const frequency=Number(r.frequency??1);if(!Number.isInteger(frequency)||frequency<1||frequency>12)fail('Частота: от 1 до 12 раз в сутки.');if(r.times!==undefined&&(!Array.isArray(r.times)||r.times.length>12))fail('Некорректное расписание.');return {name:text(r.name),dose:text(r.dose),route:text(r.route),note:text(r.note),start:date(r.start),end:date(r.end),frequency,times:Array.from({length:frequency},(_,i)=>time(r.times?.[i]??''))};});
 const studies=s.map(r=>{if(!object(r))fail('Некорректное исследование.');return {name:text(r.name),assigned:date(r.assigned),doctor:text(r.doctor),performer:text(r.performer),performedDate:date(r.performedDate),performedTime:time(r.performedTime)};});
 const e={};for(const [k,value] of Object.entries(extra)){if(!/^[a-zA-Z][a-zA-Z0-9]{0,79}$/.test(k)||['constructor','prototype','__proto__'].includes(k))fail('Некорректное поле формы.');e[k]=text(value,30000);}
 return {medications,studies,extra:e,viewStart:date(v.viewStart),viewLength:[7,14].includes(v.viewLength)?v.viewLength:14};
}
const documentTypes=['diary','initial','preoperative','plain'];
const documentKeys=['complaints','historyDisease','historyLife','objective','localStatus','diagnosisReason','investigations','examinationPlan','treatmentPlan','headDoctor','diagnosisMain','diagnosisComplications','diagnosisExternal','diagnosisComorbid','diseaseAdditional','medications','implants','additional','operationReason','indications','plannedOperation','anaesthesia','consent','surgeon','admissionTime'];
function documentData(v){
 if(!object(v)||!documentTypes.includes(v.type)||!object(v.fields??{}))fail('Некорректная форма осмотра.');
 const fields={};for(const [key,value] of Object.entries(v.fields??{})){if(!documentKeys.includes(key))fail('Неизвестное поле осмотра.');fields[key]=text(value,30000);}return {type:v.type,fields};
}
function event(v){
 if(!object(v)||!Object.hasOwn(kinds,v.kind))fail('Некорректный тип записи.');const title=text(v.title,300);if(!title)fail('Укажите название записи.');const status=v.status??'done';if(!['planned','done','cancelled'].includes(status))fail('Некорректный статус записи.');
 return {id:id(v.id,true),revision:revision(v.revision),kind:v.kind,date:date(v.date,true),time:time(v.time),title,author:text(v.author,300),body:text(v.body,100000),...(v.document!==undefined?{document:documentData(v.document)}:{}),status,createdAt:stamp(v.createdAt),updatedAt:stamp(v.updatedAt)};
}
function patient(v){
 if(!object(v))fail('Некорректная карточка пациента.');const admission=date(v.admission,true),discharge=date(v.discharge);
 if(discharge&&discharge<admission)fail('Выписка не может быть раньше поступления.');const entries=v.events??[];if(!Array.isArray(entries)||entries.length>10000)fail('Слишком много записей у пациента.');
 const events=entries.map(event),ids=new Set();for(const e of events){if(!e.id||ids.has(e.id))fail('В базе повторяется идентификатор записи.');ids.add(e.id);}
 return {id:id(v.id,true),revision:revision(v.revision),profile:profile(v.profile),admission,discharge,notes:text(v.notes,30000),forms:forms(v.forms),events,createdAt:stamp(v.createdAt),updatedAt:stamp(v.updatedAt)};
}
function state(v){
 if(!object(v)||v.format!==FORMAT||v.version!==VERSION||!Array.isArray(v.patients)||v.patients.length>5000)fail('Неизвестный формат базы пациентов. Нужен экспорт JSON из этого приложения.');
 const patients=v.patients.map(patient),ids=new Set();for(const p of patients){if(!p.id||ids.has(p.id))fail('В базе повторяется идентификатор пациента.');ids.add(p.id);}
 return {format:FORMAT,version:VERSION,revision:revision(v.revision),patients};
}
const empty=()=>({format:FORMAT,version:VERSION,revision:0,patients:[]});
const present=(p,day)=>p.admission<=day&&(!p.discharge||p.discharge>=day);
const api={FORMAT,VERSION,kinds,profileKeys,PatientError,profile,forms,event,patient,state,empty,present};
root.PatientModel=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
