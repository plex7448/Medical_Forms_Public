'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),net=require('node:net');
const {spawn}=require('node:child_process');
async function reserve(){const server=net.createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));return server;}
function launch(root,port){
 const child=spawn(process.execPath,[path.join(root,'windows-launcher.cjs')],{cwd:os.tmpdir(),env:{...process.env,MEDICAL_FORMS_PORT:String(port),MEDICAL_FORMS_NO_BROWSER:'1'},stdio:['ignore','pipe','pipe']});
 let output='';child.stdout.on('data',b=>output+=b);child.stderr.on('data',b=>output+=b);
 const done=new Promise((resolve,reject)=>{child.on('error',reject);child.on('exit',code=>resolve({code,output}));});
 return {child,done,output:()=>output};
}
(async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'Формы с пробелами ! '));let active,occupied;
 try{
  for(const name of ['server.cjs','windows-launcher.cjs','file-database.cjs','patient-database.cjs','event-template-database.cjs','sheet-template-database.cjs','release-update.cjs','update-archive.cjs','update-supervisor.cjs','version.json'])await fs.copyFile(path.join(__dirname,'..',name),path.join(root,name));
  await fs.cp(path.join(__dirname,'../dist'),path.join(root,'dist'),{recursive:true});
  for(const name of ['start.cmd','start.bat']){const bytes=await fs.readFile(path.join(__dirname,'..',name));assert(bytes.every(b=>b<128));assert(!bytes.toString().replace(/\r\n/g,'').includes('\n'));assert(bytes.includes(Buffer.from('DisableDelayedExpansion')));assert(bytes.includes(Buffer.from('pushd "%~dp0"')));}
  let run=launch(root,'invalid');let result=await run.done;assert.equal(result.code,1);assert(result.output.includes('Неверный MEDICAL_FORMS_PORT'));assert((await fs.readFile(path.join(root,'startup.log'),'utf8')).includes('Неверный MEDICAL_FORMS_PORT'));
  occupied=await reserve();const port=occupied.address().port;
  run=launch(root,port);result=await run.done;assert.equal(result.code,1);assert(result.output.includes('занят'));await new Promise(r=>occupied.close(r));occupied=null;
  run=launch(root,port);active=run.child;
  await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Startup timeout: '+run.output())),10000);run.child.once('exit',()=>{clearTimeout(timer);reject(new Error('Early exit: '+run.output()));});run.child.stdout.on('data',()=>{if(run.output().includes('Для остановки')){clearTimeout(timer);resolve();}});});
  const url='http://127.0.0.1:'+port;assert.equal((await fetch(url)).status,200);
  const db=await (await fetch(url+'/api/local-database',{headers:{'X-Medical-Forms':'1'}})).json();assert.deepEqual(db.state.medications,[]);
  run.child.kill('SIGTERM');await run.done;active=null;
  await fs.writeFile(path.join(root,'data/medications.json'),'{broken');run=launch(root,port);result=await run.done;assert.equal(result.code,1);assert(result.output.includes('Не удалось открыть JSON-базу'));assert.equal(await fs.readFile(path.join(root,'data/medications.json'),'utf8'),'{broken');
  const log=await fs.readFile(path.join(root,'startup.log'),'utf8');assert(log.includes(root));assert(log.includes('занят'));assert(log.includes('Не удалось открыть JSON-базу'));assert(log.includes('Медицинские формы: '+url));
  console.log('Launcher: ASCII/CRLF files, startup from another directory with Cyrillic/spaces/!, HTTP readiness, occupied/invalid port, persistent error log and damaged JSON preservation passed.');
 }finally{active?.kill('SIGTERM');if(occupied)await new Promise(r=>occupied.close(r));await fs.rm(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1;});
