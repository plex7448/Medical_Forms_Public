(function(root){
'use strict';
const VERSION=1;
const reagentKeys=['antiA','antiAExpiry','antiB','antiBExpiry','antiD','antiDExpiry','manufacturer'];
const empty=()=>({version:VERSION,medications:[],reagents:{}});
const clone=v=>JSON.parse(JSON.stringify(v));
function cleanText(v,max=3000){if(typeof v!=='string'||v.length>max)throw new Error('Недопустимое текстовое поле в базе.');return v.trim();}
function normalizeMedication(m){if(!m||typeof m!=='object')throw new Error('Некорректная схема препарата.');const name=cleanText(m.name||'',300);if(!name)throw new Error('Укажите название препарата.');const frequency=Number(m.frequency);if(!Number.isInteger(frequency)||frequency<1||frequency>12)throw new Error('Частота: от 1 до 12 раз в сутки.');const times=Array.from({length:frequency},(_,i)=>String(m.times?.[i]||''));if(times.some(t=>t&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))throw new Error('Проверьте время приёмов.');const nonempty=times.filter(Boolean);if(new Set(nonempty).size!==nonempty.length)throw new Error('Время приёмов не должно повторяться.');return {id:cleanText(m.id||'',100),name,group:cleanText(m.group??'',120),dose:cleanText(m.dose||'',500),route:cleanText(m.route||'',300),note:cleanText(m.note||''),frequency,times};}
function normalizeState(s){if(!s||s.version!==VERSION||!Array.isArray(s.medications)||s.medications.length>5000||!s.reagents||typeof s.reagents!=='object'||Array.isArray(s.reagents))throw new Error('Неизвестный формат базы.');const medications=s.medications.map(normalizeMedication);if(medications.some(m=>!m.id)||new Set(medications.map(m=>m.id)).size!==medications.length)throw new Error('В базе повторяются или отсутствуют идентификаторы схем.');const reagents={};for(const k of reagentKeys){const v=s.reagents[k]??'';reagents[k]=cleanText(v,500);if(k.endsWith('Expiry')&&v&&!root.Schedule.validDate(v))throw new Error('Некорректный срок годности цоликлона.');}return {version:VERSION,medications,reagents};}
function createStore(env=root){let state=empty(),ready=false,pending=Promise.resolve();
async function request(body){
 if(env.location?.protocol==='file:')throw new Error('Для JSON-базы запустите start.cmd / start.sh из папки проекта и откройте http://127.0.0.1:8787.');
 let response;try{response=await env.fetch('/api/local-database',{method:body?'POST':'GET',cache:'no-store',headers:{'X-Medical-Forms':'1',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});}catch(e){throw new Error('Локальный сервер недоступен. Запустите start.cmd / start.sh из папки проекта.');}
 let data;try{data=await response.json();}catch(e){throw new Error('JSON-база недоступна. Откройте форму через локальный сервер проекта.');}
 if(!response.ok)throw new Error(data.error||'Не удалось сохранить JSON-файлы.');
 state=normalizeState(data.state);return data;
}
async function init(){await request();ready=true;return clone(state);}
function enqueue(body){const job=pending.then(async()=>{if(!ready)throw new Error('JSON-база ещё не загружена.');return request(body);});pending=job.catch(()=>{});return job;}
return {init,snapshot:()=>clone(state),backend:()=>ready?'JSON files':'',async saveMedication(m){m=normalizeMedication(m);const result=await enqueue({operation:'save-medication',medication:m});return result.medication;},async deleteMedication(id){await enqueue({operation:'delete-medication',id});return clone(state);},async saveReagents(values){await enqueue({operation:'save-reagents',reagents:values});return clone(state);},async importJSON(text){if(text.length>8*1024*1024)throw new Error('Файл базы слишком большой.');await enqueue({operation:'import',state:normalizeState(JSON.parse(text))});return clone(state);},exportJSON:()=>JSON.stringify(state,null,2)};
}
const api={createStore,normalizeState,normalizeMedication,reagentKeys};root.LocalCatalog=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
