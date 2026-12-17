'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path'),net=require('node:net');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const {setTimeout:delay}=require('node:timers/promises');
const {stageBundle,readManifest}=require('../update-archive.cjs');

async function verify(file,version){
 const temp=await fs.mkdtemp(path.join(os.tmpdir(),'medical-forms-release-'));
 let child;
 try{
  const stage=await stageBundle(temp,await fs.readFile(file),version);
  assert.equal(await readManifest(stage),version);
  for(const name of ['data','startup.log','.git','.github','tests'])await assert.rejects(fs.access(path.join(stage,name)),{code:'ENOENT'});
  const reservation=net.createServer();reservation.listen(0,'127.0.0.1');await once(reservation,'listening');
  const port=reservation.address().port;reservation.close();await once(reservation,'close');
  const env={...process.env,MEDICAL_FORMS_PORT:String(port),MEDICAL_FORMS_NO_BROWSER:'1'};
  const win=process.platform==='win32';
  child=spawn(win?path.join(stage,'runtime/win-x64/node.exe'):'sh',win?['windows-launcher.cjs']:['start.sh'],{cwd:stage,env,stdio:['ignore','pipe','pipe']});
  let output='';for(const stream of [child.stdout,child.stderr])stream.on('data',bytes=>{output+=bytes;});
  const failure=once(child,'exit').then(([code,signal])=>{throw new Error(`Unexpected release launcher exit (${code??signal}): ${output}`);});
  try{
   await Promise.race([failure,(async()=>{
    const origin=`http://127.0.0.1:${port}`;
    for(let i=0;i<100;i++){
     let response;
     try{response=await fetch(origin+'/api/update/status',{headers:{'X-Medical-Forms':'1'},signal:AbortSignal.timeout(1000)});}catch{}
     if(response?.ok){
      const status=await response.json();assert.equal(status.version,version);assert.equal(status.managed,true);
      assert.equal((await fetch(origin)).status,200);
      assert.equal((await fetch(origin+'/starter-data-v1.zip')).headers.get('content-type'),'application/zip');
      assert.deepEqual(JSON.parse(await fs.readFile(path.join(stage,'data/patients.json'),'utf8')).patients,[]);
      return;
     }
     await delay(100);
    }
    throw new Error('Release did not start: '+output);
   })()]);
  }finally{
   if(child.exitCode===null&&child.signalCode===null){const exited=once(child,'exit');child.kill();await exited;}
  }
  console.log(`Verified release ${version}: staged ZIP, ${process.platform}/${process.arch} launch, version, starter archive, empty patient database`);
 }finally{await fs.rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:200});}
}
verify(process.argv[2],process.argv[3]).catch(error=>{console.error(error);process.exitCode=1;});
