'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const {createApp}=require('../server.cjs');
const api='/api/sheet-templates', headers={'X-Medical-Forms':'1','Content-Type':'application/json'};
async function fixture(t){
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'sheet-templates-'));
 t.after(()=>fs.rm(root,{recursive:true,force:true}));
 let server;
 async function stop(){if(server?.listening)await new Promise(r=>server.close(r));}
 t.after(stop);
 async function start(){
  await stop();server=await createApp(root);
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const origin=`http://127.0.0.1:${server.address().port}`;
  return (body,options={})=>fetch(origin+api,{headers,...(body===undefined?{}:{method:'POST',body:JSON.stringify(body)}),...options});
 }
 return {root,start};
}
const save=(kind,name,rows)=>({operation:'create',kind,name,rows});

test('stores independent catalogs across server restarts, excluding patient and dated fields',async t=>{
 const {root,start}=await fixture(t);let request=await start();
 const empty={version:1,medications:[],research:[]};
 let response=await request();assert.equal(response.status,200);assert.deepEqual((await response.json()).state,empty);
 const patientFile=path.join(root,'data','patients.json'),patients=await fs.readFile(patientFile);
 const medication={name:'Synthetic A',dose:'sample quantity',route:'sample route',note:'sample note',frequency:2,times:['03:11','15:12']};
 const second={...medication,name:'Synthetic B'};
 response=await request({...save('medications','Synthetic scenario',[{...medication,id:1,start:'2026-03-01',end:'2026-03-02'},second]),patientId:'sample-id',diagnosis:'sample diagnosis'});
 assert.equal(response.status,200);const meds=(await response.json()).state.medications;
 assert.deepEqual(meds[0].rows,[medication,second]);assert.ok(meds[0].id);
 response=await request(save('research','Synthetic scenario',[{name:'Sample study',assigned:'2026-03-01',performedDate:'2026-03-02',performedTime:'13:00',doctor:'sample clinician',performer:'sample performer'}]));
 assert.equal(response.status,200);const state=(await response.json()).state;
 assert.deepEqual(state.medications,meds);assert.deepEqual(state.research[0].rows,[{name:'Sample study'}]);
 request=await start();assert.deepEqual((await (await request()).json()).state,state);
 assert.deepEqual(JSON.parse(await fs.readFile(path.join(root,'data','sheet-templates.json'),'utf8')),state);
 assert.deepEqual(await fs.readFile(patientFile),patients);
});

test('rejects invalid rows and protects the catalog without destructive rewrites',async t=>{
 const {root,start}=await fixture(t),request=await start();
 assert.equal((await request(undefined,{headers:{}})).status,403);
 for(const body of [save('other','sample',[{name:'sample'}]),save('research',' ',[{name:'sample'}]),save('research','sample',[]),save('medications','sample',[{name:'sample',frequency:1,times:['99:99']}]),save('research','sample',[{name:' '}])])
  assert.equal((await request(body)).status,400);
 const file=path.join(root,'data','sheet-templates.json');
 await fs.writeFile(file,'bad json');
 assert.equal((await request(save('research','sample',[{name:'sample'}]))).status,500);
 assert.equal(await fs.readFile(file,'utf8'),'bad json');
});
