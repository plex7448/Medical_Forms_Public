'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {createHash}=require('node:crypto');
const releaseUrl='https://github.com/plex7448/Medical_Forms_Public/releases';
const latest='https://api.github.com/repos/plex7448/Medical_Forms_Public/releases/latest';
const assetUrl=releaseUrl+'/download/v1.3.0/Medical_Forms.zip';
function fixture(bytes=Buffer.from('fixture')){return {tag_name:'v1.3.0',draft:false,prerelease:false,body:'Обновление',assets:[{name:'Medical_Forms.zip',state:'uploaded',browser_download_url:assetUrl,size:bytes.length,digest:'sha256:'+createHash('sha256').update(bytes).digest('hex')}]};}
async function temp(t){const root=await fs.mkdtemp(path.join(os.tmpdir(),'Формы issue 7 ! '));t.after(()=>fs.rm(root,{recursive:true,force:true}));return root;}

test('only an explicit check reads stable metadata; checking never downloads',async()=>{
 const {createUpdater}=require('../release-update.cjs');
 const calls=[];const updater=createUpdater({version:'v1.2.1',request:async url=>{calls.push(url);return Response.json(fixture());},handoff:()=>assert.fail('install not authorized')});
 assert.equal(updater.status().version,'v1.2.1');assert.deepEqual(calls,[]);
 const found=await updater.check();assert.equal(found.version,'v1.3.0');assert.equal(found.notes,'Обновление');assert.ok(found.ticket);assert.deepEqual(calls,[latest]);
 await assert.rejects(updater.install('v1.3.0'),/подтверд/iu);assert.deepEqual(calls,[latest]);
});

test('download refuses unpinned redirects and fails closed on digest mismatch',async()=>{
 const {createUpdater}=require('../release-update.cjs');
 let reply=new Response(null,{status:302,headers:{location:'https://example.com/Medical_Forms.zip'}});
 const calls=[];const updater=createUpdater({version:'v1.2.1',request:async url=>{calls.push(url);return url===latest?Response.json(fixture()):reply;},prepare:()=>assert.fail('unverified ZIP reached staging'),handoff:()=>assert.fail('unverified ZIP reached activation')});
 await assert.rejects(updater.install((await updater.check()).ticket),/Недопустимый адрес/u);
 reply=new Response('another');await assert.rejects(updater.install((await updater.check()).ticket),/SHA-256/u);
 assert.deepEqual(calls,[latest,assetUrl,latest,assetUrl]);
});

test('missing digest, current release, and interrupted download never reach staging',async()=>{
 const {createUpdater}=require('../release-update.cjs');
 let metadata=fixture(),current='v1.2.1',downloadCount=0;
 const request=async url=>{
  if(url===latest)return Response.json(metadata);
  downloadCount++;
  return new Response(new ReadableStream({start(controller){controller.enqueue(new Uint8Array([0]));controller.error(new Error('interrupted'));}}));
 };
 const create=()=>createUpdater({version:current,request,prepare:()=>assert.fail('download reached staging'),handoff:()=>assert.fail('download reached activation')});
 delete metadata.assets[0].digest;
 assert.deepEqual(await create().check(),{version:'v1.3.0',notes:'Обновление',available:true,ticket:null});
 metadata=fixture();current='v1.3.0';
 assert.equal((await create().check()).available,false);assert.equal(downloadCount,0);
 current='v1.2.1';const updater=create();
 await assert.rejects(updater.install((await updater.check()).ticket),/interrupted/);
 assert.equal(downloadCount,1);
});

const {crc32,deflateRawSync}=require('node:zlib');
function zip(entries){
 const locals=[],central=[];let offset=0;
 for(const [name,value='',mode=0] of entries){
  const filename=Buffer.from(name),bytes=Buffer.from(value),compressed=deflateRawSync(bytes,{level:1});
  const a=Buffer.alloc(30),b=Buffer.alloc(46),checksum=crc32(bytes);
  a.writeUInt32LE(0x04034b50);b.writeUInt32LE(0x02014b50);a.writeUInt16LE(20,4);b.writeUInt16LE(0x314,4);
  a.writeUInt16LE(0x800,6);a.writeUInt16LE(8,8);a.writeUInt32LE(checksum,14);a.writeUInt32LE(compressed.length,18);a.writeUInt32LE(bytes.length,22);a.writeUInt16LE(filename.length,26);
  a.copy(b,6,4,10);a.copy(b,16,14,30);b.writeUInt32LE(mode*65536,38);b.writeUInt32LE(offset,42);
  locals.push(a,filename,compressed);central.push(b,filename);offset+=a.length+filename.length+compressed.length;
 }
 const index=Buffer.concat(central),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);end.writeUInt32LE(index.length,12);end.writeUInt32LE(offset,16);
 return Buffer.concat([...locals,index,end]);
}
const manifest=JSON.stringify({version:'v1.3.0',protocol:1});
const frontend='fixture HTML<link rel="stylesheet" href="style.css"><script src="schedule.js"></script>';
const bundle=[['version.json',manifest],['server.cjs','fixture server'],['dist/index.html',frontend],['dist/style.css','body{}'],['dist/schedule.js','void 0;'],['runtime/linux-x64/node','fake executable'],['runtime/win-x64/node.exe','fake executable']];
test('verified official ZIP stages separately, with bounded extraction and safe paths',async(t)=>{
 const {stageBundle}=require('../update-archive.cjs');
 const root=await temp(t);await fs.mkdir(path.join(root,'data'));await fs.writeFile(path.join(root,'data/patients.json'),'persisted');
 const wrapped=bundle.map(([name,value])=>['Medical_Forms/'+name,value]);const bytes=zip(wrapped);
 const calls=[];let staged;
 const updater=require('../release-update.cjs').createUpdater({version:'v1.2.1',request:async url=>{
  calls.push(url);if(url===latest)return Response.json(fixture(bytes));
  if(url===assetUrl)return new Response(null,{status:302,headers:{location:'https://release-assets.githubusercontent.com/asset?signature=fixture'}});
  return new Response(bytes);},prepare:(b,v)=>stageBundle(root,b,v),handoff:async stage=>{staged=stage;}});
 const offer=await updater.check();await updater.install(offer.ticket);
 assert.deepEqual(calls,[latest,assetUrl,'https://release-assets.githubusercontent.com/asset?signature=fixture']);
 assert.equal(await fs.readFile(path.join(root,'data/patients.json'),'utf8'),'persisted');
 assert.equal(await fs.readFile(path.join(staged,'dist/index.html'),'utf8'),frontend);
 await assert.rejects(updater.install(offer.ticket),/подтверд/iu);
 const before=await fs.readdir(path.dirname(staged));
 for(const invalid of [['../data/patients.json','bad'],['data/patients.json','bad'],['dist/CON.txt','bad'],['dist/INDEX.HTML','bad'],['D:escape','bad'],['dist\\outside','bad'],['dist/alias','server.cjs',0o120777]]){
  await assert.rejects(stageBundle(root,zip([...bundle,invalid]),'v1.3.0'),/ZIP/u,invalid[0]);
 }
 const oversized=zip(bundle);oversized.writeUInt32LE(300*1024*1024,oversized.readUInt32LE(oversized.length-6)+24);
 await assert.rejects(stageBundle(root,oversized,'v1.3.0'),/ZIP/u);
 await assert.rejects(stageBundle(root,zip(bundle),'v1.3.1'),/верси/iu);
 assert.deepEqual(await fs.readdir(path.dirname(staged)),before);
});

test('verified archive cannot activate with a missing entry-page script',async(t)=>{
 const {stageBundle,STATE,checkFrontend}=require('../update-archive.cjs');
 await checkFrontend(path.join(__dirname,'..'));
 const root=await temp(t);
 const bytes=zip(bundle.filter(([name])=>name!=='dist/schedule.js'));
 const updater=require('../release-update.cjs').createUpdater({version:'v1.2.1',request:async url=>url===latest?Response.json(fixture(bytes)):new Response(bytes),prepare:(b,v)=>stageBundle(root,b,v),handoff:()=>assert.fail('incomplete UI reached activation')});
 const offer=await updater.check();
 await assert.rejects(updater.install(offer.ticket),/интерфейс|schedule\.js/iu);
 assert.deepEqual(await fs.readdir(path.join(root,STATE)),[]);
});

const {spawn}=require('node:child_process'),net=require('node:net');
const delay=require('node:timers/promises').setTimeout;
const headers={'X-Medical-Forms':'1','Content-Type':'application/json'};
async function until(fn){for(let i=0;i<200;i++){try{const value=await fn();if(value)return value;}catch{}await delay(60);}throw new Error('Timed out waiting for fixture server');}
async function closed(child){if(child.exitCode!==null||child.signalCode!==null)return;await new Promise(r=>child.once('exit',r));}
const appFiles=['server.cjs','update-supervisor.cjs','release-update.cjs','update-archive.cjs','version.json','file-database.cjs','patient-database.cjs','event-template-database.cjs','sheet-template-database.cjs','dist/schedule.js','dist/patient-model.js','dist/local-catalog.js','dist/event-templates.js'];
for(const crash of [false,true])test(crash?'failed launch immediately restarts original app without switching pointer':'successful launch retains same origin and data on restart',async(t)=>{
 const root=await temp(t);
 const reserve=net.createServer();await new Promise(r=>reserve.listen(0,'127.0.0.1',r));const port=reserve.address().port;
 await new Promise(r=>reserve.close(r));const origin='http://127.0.0.1:'+port;
 for(const name of appFiles){await fs.mkdir(path.dirname(path.join(root,name)),{recursive:true});await fs.copyFile(path.join(__dirname,'..',name),path.join(root,name));}
 await fs.rename(path.join(root,'server.cjs'),path.join(root,'actual-server.cjs'));
 await fs.writeFile(path.join(root,'version.json'),JSON.stringify({version:'v1.2.1',protocol:1}));
 await fs.writeFile(path.join(root,'dist/index.html'),'old fixture');
 const entry=crash?'process.exit(41)':'require("./actual-server.cjs").runManaged()';
 const runtime=process.platform==='win32'?'runtime/win-x64/node.exe':'runtime/linux-x64/node';
 const files=await Promise.all(appFiles.filter(n=>!['server.cjs','version.json'].includes(n)).map(async n=>[n,await fs.readFile(path.join(root,n))]));
 const bytes=zip([...files,['version.json',manifest],['dist/index.html','new '+frontend],['dist/style.css','body{}'],['server.cjs',entry],['actual-server.cjs',await fs.readFile(path.join(root,'actual-server.cjs'))],[runtime,await fs.readFile(process.execPath)]]);
 await fs.writeFile(path.join(root,'fixture.zip'),bytes);
 await fs.writeFile(path.join(root,'server.cjs'),`require('./actual-server.cjs').runManaged({request:async url=>{if(url===${JSON.stringify(latest)})return Response.json(${JSON.stringify(fixture(bytes))});if(url===${JSON.stringify(assetUrl)})return new Response(require('node:fs').readFileSync(__dirname+'/fixture.zip'));throw Error('unexpected network request');}});`);
 let child;
 function start(){child=spawn(process.execPath,[path.join(root,'update-supervisor.cjs')],{cwd:os.tmpdir(),env:{...process.env,MEDICAL_FORMS_PORT:String(port),MEDICAL_FORMS_NO_BROWSER:'1'},stdio:'ignore'});}
 t.after(async()=>{if(child){child.kill();await closed(child);}});start();
 const get=async route=>{const res=await fetch(origin+route,{headers});return res.ok&&res.json();};
 const post=(route,body,from=origin)=>fetch(origin+route,{method:'POST',headers:{...headers,Origin:from},body:JSON.stringify(body)});
 const original=await until(()=>get('/api/update/status'));assert.equal(original.version,'v1.2.1');
 assert.equal((await post('/api/update/check',{},'https://example.com')).status,403);
 assert.equal((await post('/api/update/install',{ticket:'not-confirmed'})).status,400);
 const keep=path.join(root,'data','local-settings.txt');await fs.writeFile(keep,'persisted');
 const before=await fs.readFile(path.join(root,'data','patients.json'));
 const check=await (await post('/api/update/check',{})).json();assert.ok(check.ticket);
 assert.equal((await post('/api/update/install',{ticket:check.ticket})).status,202);
 const outcome=await until(async()=>{const result=await get('/api/update/status');return result?.outcome&&result;});
 assert.equal(outcome.outcome,crash?'rollback':'updated');
 assert.equal(outcome.version,crash?original.version:'v1.3.0');
 assert.equal(await (await fetch(origin)).text(),crash?'old fixture':'new '+frontend);
 assert.equal(await fs.readFile(keep,'utf8'),'persisted');assert.deepEqual(await fs.readFile(path.join(root,'data','patients.json')),before);
 assert.equal(await fs.readFile(path.join(root,'dist/index.html'),'utf8'),'old fixture');
 child.kill();await closed(child);start();
 const after=await until(()=>get('/api/update/status'));
 assert.equal(after.version,outcome.version);
 if(!crash){
  child.kill();await closed(child);
  const folder=path.join(root,'.medical-forms-updates');
  const pointer=JSON.parse(await fs.readFile(path.join(folder,'active.json'),'utf8'));
  await fs.unlink(path.join(folder,pointer.current,'dist','schedule.js'));
  start();const recovered=await until(()=>get('/api/update/status'));
  assert.equal(recovered.version,original.version);assert.equal(recovered.outcome,'rollback');
 }
});
