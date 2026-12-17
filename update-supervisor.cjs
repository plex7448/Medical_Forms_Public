'use strict';
// Keep the base launcher and its Node executable untouched (Windows locks it).
// Versioned workers use their own bundled Node and share only the base data root.
const fs=require('node:fs/promises'),path=require('node:path');
const {spawn}=require('node:child_process');
const {createInterface}=require('node:readline');
const {randomUUID}=require('node:crypto');
const {stateDir,readManifest,runtimes,STATE}=require('./update-archive.cjs');
const bundleName=/^bundle-[a-zA-Z0-9]{6}$/;
const waitExit=child=>child.exitCode!==null||child.signalCode!==null||!child.pid?Promise.resolve():new Promise(r=>child.once('exit',r));
function message(child,body){if(child.connected)child.send(body,()=>{});}
function activate(child){
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>end(new Error('Новая версия не подтвердила запуск.')),3000);
  const exited=()=>end(new Error('Новая версия завершилась до активации.'));
  const received=msg=>{if(msg?.type==='serving')end();};
  function end(error){clearTimeout(timer);child.off('exit',exited);child.off('message',received);if(error)reject(error);else resolve();}
  child.once('exit',exited);child.on('message',received);
  child.send({type:'serve'},error=>{if(error)end(error);});
 });
}
async function savePointer(folder,pointer){
 const temp=path.join(folder,randomUUID()+'.tmp');
 try{
  const file=await fs.open(temp,'wx',0o600);
  try{await file.writeFile(JSON.stringify(pointer));await file.sync();}finally{await file.close();}
  await fs.rename(temp,path.join(folder,'active.json'));
 }finally{await fs.rm(temp,{force:true});}
}
async function supervise(root=__dirname){
 const port=Number(process.env.MEDICAL_FORMS_PORT||8787);
 if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Неверный MEDICAL_FORMS_PORT.');
 const folder=path.join(root,STATE);
 let selected={current:null,previous:null};
 try{
  const stat=await fs.lstat(folder);
  if(!stat.isDirectory())throw new Error('Недопустимый каталог обновлений.');
  const file=path.join(folder,'active.json'),meta=await fs.lstat(file);
  if(!meta.isFile()||meta.size>256)throw new Error('Недопустимый указатель версии.');
  const {current,previous}=JSON.parse(await fs.readFile(file,'utf8'));
  if(![current,previous].every(v=>v===null||(typeof v==='string'&&bundleName.test(v))))throw new Error('Недопустимый указатель версии.');
  selected={current,previous};
 }catch(error){if(error.code!=='ENOENT')console.warn('Указатель обновления не прочитан; запуск исходной версии.');}
 let active,stopping=false,changing=true,finish;
 const finished=new Promise(resolve=>{finish=resolve;});
 const stop=()=>{stopping=true; if(active)message(active,{type:'stop'});else finish(0);};
 process.on('SIGINT',stop);process.on('SIGTERM',stop);
 function launch(location,outcome,settle=0){
  const app=location?path.join(folder,location):root;
  return (async()=>{
   if(location&&!(await fs.lstat(app)).isDirectory())throw new Error('Каталог версии недоступен.');
   if(stopping)throw new Error('Запуск отменён.');
   const version=await readManifest(app);
   if(location&&!runtimes[process.platform])throw new Error('Нет среды для этой системы.');
   const node=location?path.join(app,runtimes[process.platform]):process.execPath;
   const child=spawn(node,[path.join(app,'server.cjs'),'--managed-app-v1',root,outcome||''],{cwd:app,stdio:['ignore','pipe','pipe','ipc'],windowsHide:true});
   active=child;
   for(const [stream,emit] of [[child.stdout,console.log],[child.stderr,console.error]])createInterface({input:stream}).on('line',emit);
   try{
    await new Promise((resolve,reject)=>{
     let grace;
     const timer=setTimeout(()=>end(new Error('Превышено время запуска приложения.')),15000);
     const exited=(code)=>end(new Error('Приложение завершило запуск с кодом '+code+'.'));
     const response=msg=>{
      if(msg?.type==='startup-error')end(Object.assign(new Error(msg.error),{code:msg.code}));
      if(msg?.type==='ready'&&msg.version===version&&!grace)grace=setTimeout(()=>end(),settle);
     };
     function end(error){clearTimeout(timer);clearTimeout(grace);child.off('error',end);child.off('exit',exited);child.off('message',response);if(error)reject(error);else resolve();}
     child.on('error',end);child.on('exit',exited);child.on('message',response);
    });
    if(stopping)throw new Error('Запуск отменён.');
   }catch(error){child.kill();await waitExit(child);throw error;}
   child.on('exit',code=>{if(active!==child||changing)return;finish(stopping?0:(code||1));});
   child.on('message',msg=>{if(msg?.type==='install'&&active===child&&!changing&&!stopping)void replace(child,msg);});
   return child;
  })();
 }
 async function boot(location,outcome){
  const child=await launch(location,outcome);
  try{await activate(child);}
  catch(error){child.kill();await waitExit(child);throw error;}
 }
 async function replace(old,{stage,version}){
  if(typeof stage!=='string')return;
  const name=path.basename(stage);
  if(!bundleName.test(name)||stage!==path.join(folder,name)||name===selected.current||name===selected.previous)return;
  changing=true;
  const before=selected;
  let candidate,committed=false,keepStage=false;
  try{
   await stateDir(root);
   if(!(await fs.lstat(stage)).isDirectory()||await readManifest(stage)!==version)throw new Error('Не удалось подтвердить подготовленную версию.');
   const down=waitExit(old);message(old,{type:'stop'});await down;
   candidate=await launch(name,'updated',350);
   const pointer={current:name,previous:before.current};
   await savePointer(folder,pointer);committed=true;
   if(stopping||!candidate.connected||candidate.exitCode!==null||candidate.signalCode!==null)throw new Error('Новая версия остановилась до активации.');
   await activate(candidate);
   selected=pointer;
   // Keep one validated previous bundle; never clean up data or the base runtime.
   if(before.previous)void fs.rm(path.join(folder,before.previous),{recursive:true,force:true}).catch(()=>{});
  }catch(error){
   console.error('Обновление не применено: '+error.message);
   if(candidate){candidate.kill();await waitExit(candidate);}
   if(committed){try{await savePointer(folder,before);}catch(e){keepStage=true;console.error(e.message);}}
   if(!keepStage)await fs.rm(stage,{recursive:true,force:true}).catch(()=>{});
   if(stopping){finish(0);return;}
   if(old.exitCode===null&&old.signalCode===null){message(old,{type:'update-rejected'});return;}
   try{await boot(before.current,'rollback');}
   catch(e){console.error(e.message);finish(1);}
  }finally{changing=false;}
 }
 try{
  try{await boot(selected.current,null);}
  catch(error){
   if(!selected.current||error.code==='EADDRINUSE'||stopping)throw error;
   console.warn('Активная версия не запустилась; возврат к предыдущей.');
   try{await boot(selected.previous,'rollback');}
   catch(e){if(!selected.previous||e.code==='EADDRINUSE'||stopping)throw e;selected.previous=null;await boot(null,'rollback');}
   selected={current:selected.previous,previous:null};await savePointer(folder,selected).catch(e=>console.warn(e.message));
  }
  changing=false;
  if(process.env.MEDICAL_FORMS_NO_BROWSER!=='1')require('./server.cjs').openBrowser('http://127.0.0.1:'+port);
  return await finished;
 }finally{process.off('SIGINT',stop);process.off('SIGTERM',stop);}
}
if(require.main===module)supervise().then(code=>{process.exitCode=code;}).catch(e=>{console.error(e.message);process.exitCode=1;});
module.exports={supervise};
