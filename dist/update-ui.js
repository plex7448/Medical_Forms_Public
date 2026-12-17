'use strict';
(() => {
 const open=document.getElementById('open-updates');
 const dialog=document.getElementById('updates-dialog');
 const releaseLink=document.getElementById('updates-file-link');
 if(location.protocol==='file:'){releaseLink.hidden=false;return;}
 if(location.protocol!=='http:'||!['localhost','127.0.0.1'].includes(location.hostname))return;
 const check=document.getElementById('check-updates'),apply=document.getElementById('install-update'),reload=document.getElementById('reload-updated-app');
 const status=document.getElementById('updates-status'),installed=document.getElementById('installed-version');
 const latest=document.getElementById('available-version'),notes=document.getElementById('release-notes');
 let offer,managed=false,checking=false,updating=false;
 async function api(endpoint,body){
  const headers={'X-Medical-Forms':'1'};
  if(body!==undefined)headers['Content-Type']='application/json';
  const response=await fetch('/api/update/'+endpoint,{method:body===undefined?'GET':'POST',headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(endpoint==='install'?300000:15000)});
  const result=await response.json();
  if(!response.ok)throw new Error(result.error||'Служба обновлений недоступна.');
  return result;
 }
 function showCurrent(current){
  installed.textContent='Установленная версия: '+current.version;
  managed=current.managed;
 }
 function failed(error){status.textContent=error instanceof TypeError?'Не удалось связаться с локальным сервером.':error.message;}
 open.hidden=false;
 open.onclick=async()=>{
  dialog.showModal();
  if(checking||updating)return;
  check.disabled=true;
  try{const current=await api('status');showCurrent(current);if(current.outcome==='rollback')status.textContent='Предыдущая версия восстановлена после сбоя запуска.';}
  catch(error){failed(error);}
  finally{check.disabled=false;}
 };
 check.onclick=async()=>{
  checking=true;check.disabled=true;apply.hidden=true;offer=null;
  latest.textContent='';notes.textContent='';status.textContent='Проверяем выпуск GitHub…';
  try{
   const found=await api('check',{});
   latest.textContent='Стабильный выпуск: '+found.version;
   notes.textContent=found.notes;
   offer=found.ticket?found:null;
   apply.hidden=!offer;
   status.textContent=offer?'Доступно обновление. Сохраните изменения перед установкой.':!found.available?'Новых выпусков нет.':managed?'Для автоматической установки нет проверяемого файла выпуска.':'Для установки откройте страницу выпусков или запустите приложение штатным ярлыком.';
  }catch(error){failed(error);}
  finally{checking=false;check.disabled=false;}
 };
 apply.onclick=async()=>{
  if(!offer||updating||!window.confirm(`Установить ${offer.version} и перезапустить приложение? Несохранённые изменения могут быть потеряны.`))return;
  const {ticket,version}=offer;
  updating=true;offer=null;apply.hidden=true;check.disabled=true;
  status.textContent='Загружаем и проверяем файл выпуска…';
  try{
   await api('install',{ticket});
   status.textContent='Перезапускаем локальный сервер…';
   for(let attempt=0;attempt<90;attempt++){
    await new Promise(resolve=>setTimeout(resolve,1000));
    let current;try{current=await api('status');}catch{continue;}
    showCurrent(current);
    if(current.version===version){status.textContent='Обновление установлено. Перезагрузите страницу.';reload.hidden=false;return;}
    if(current.outcome==='rollback'){status.textContent='Новая версия не запустилась. Предыдущая версия восстановлена.';return;}
   }
   status.textContent='Не удалось подтвердить перезапуск. Проверьте окно запуска приложения.';
  }catch(error){failed(error);}
  finally{updating=false;check.disabled=false;}
 };
 reload.onclick=()=>location.reload();
})();
