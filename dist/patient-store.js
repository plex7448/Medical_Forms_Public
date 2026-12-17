(function(root){
'use strict';
function createStore(env=root){let current=root.PatientModel.empty();
 async function request(body){if(env.location?.protocol==='file:')throw new Error('База пациентов доступна после запуска start.cmd или start.sh.');const r=await env.fetch('/api/patients',{method:body?'POST':'GET',headers:{'X-Medical-Forms':'1',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});let value;try{value=await r.json();}catch(e){throw new Error('Откройте приложение через локальный сервер проекта.');}if(!r.ok){const error=new Error(value.error||'Не удалось сохранить базу пациентов.');error.status=r.status;throw error;}const next=root.PatientModel.state(value.state);if(next.revision>=current.revision)current=next;return {...value,state:JSON.parse(JSON.stringify(current))};}
 return {load:()=>request(),mutate:request,snapshot:()=>JSON.parse(JSON.stringify(current)),exportJSON:()=>JSON.stringify({...current,exportedAt:new Date().toISOString()},null,2)};
}
root.Patients={createStore};if(typeof module==='object'&&module.exports)module.exports={createStore};
})(typeof globalThis!=='undefined'?globalThis:this);
