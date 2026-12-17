'use strict';
const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const {createDatabase,createOrganizationDatabase}=require('./file-database.cjs');
const {createPatientDatabase}=require('./patient-database.cjs');
const {createEventTemplateDatabase}=require('./event-template-database.cjs');
const {createSheetTemplateDatabase}=require('./sheet-template-database.cjs');
function openBrowser(url){const {spawn}=require('node:child_process');const command=process.platform==='win32'?['rundll32',['url.dll,FileProtocolHandler',url]]:process.platform==='darwin'?['open',[url]]:['xdg-open',[url]];const child=spawn(command[0],command[1],{stdio:'ignore',detached:true});child.on('error',()=>console.log('Откройте адрес в браузере вручную: '+url));child.unref();}
async function createApp(root=__dirname){
 const db=createDatabase(root);await db.init();const patients=createPatientDatabase(root);await patients.init();const templates=createEventTemplateDatabase(root);await templates.init();const organization=createOrganizationDatabase(root);await organization.init();
 const sheetTemplates=createSheetTemplateDatabase(root);await sheetTemplates.init();
 const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
 function json(res,status,value){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(value));}
 const server=http.createServer(async(req,res)=>{try{
  const port=server.address().port,hosts=new Set(['127.0.0.1:'+port,'localhost:'+port]);if(!hosts.has(req.headers.host)){json(res,403,{error:'Недопустимый адрес локального сервера.'});return;}
  if(req.headers.origin&&!hosts.has(new URL(req.headers.origin).host)){json(res,403,{error:'Запрос из другого приложения отклонён.'});return;}
  const url=new URL(req.url,'http://127.0.0.1:'+port);
  const endpoints={'/api/local-database':[db,8*1024*1024],'/api/patients':[patients,128*1024*1024],'/api/event-templates':[templates,32*1024*1024],'/api/organization':[organization,16*1024]};
  endpoints['/api/sheet-templates']=[sheetTemplates,8*1024*1024];
  if(Object.hasOwn(endpoints,url.pathname)){
   const [database,limit]=endpoints[url.pathname];
   if(req.headers['x-medical-forms']!=='1'){json(res,403,{error:'Откройте страницу приложения.'});return;}
   if(req.method==='GET'){json(res,200,{state:await database.read()});return;}
   if(req.method!=='POST'){json(res,405,{error:'Метод не поддерживается.'});return;}
   if((req.headers['content-type']||'').split(';')[0].trim()!=='application/json'){json(res,415,{error:'Нужен JSON.'});return;}
   if(Number(req.headers['content-length']||0)>limit){json(res,413,{error:'Размер базы превышает допустимый предел.'});req.resume();return;}
   let size=0,chunks=[];for await(const chunk of req){size+=chunk.length;if(size>limit){json(res,413,{error:'Размер базы превышает допустимый предел.'});return;}chunks.push(chunk);}
   let body;try{body=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch(e){json(res,400,{error:'Некорректный JSON запроса.'});return;}
   json(res,200,await database.mutate(body));return;
  }
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
  let file;if(['/', '/index.html','/dist/index.html'].includes(url.pathname))file=path.join(root,'dist/index.html');else if(url.pathname==='/medication-sheet.html')file=path.join(root,'medication-sheet.html');else{const m=url.pathname.match(/^\/(?:dist\/)?([a-z][a-z0-9-]*\.(?:js|css))$/);if(m)file=path.join(root,'dist',m[1]);}
  if(!file){res.writeHead(404);res.end('Not found');return;}
  let bytes;try{bytes=await fs.readFile(file);}catch(e){if(e.code==='ENOENT'){res.writeHead(404);res.end('Not found');return;}throw e;}
  res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:bytes);
 }catch(e){const inputError=e instanceof SyntaxError||/Укажите|Неизвестн|Некоррект|Недопустим|Частота|В базе|Проверьте|Время|Файл базы/.test(e.message);json(res,e.status|| (inputError?400:500),{error:e.code?'Не удалось прочитать или записать JSON-файлы. Проверьте права доступа и место на диске.':e.message});}});
 return server;
}
async function startApp(root=__dirname){
 const port=Number(process.env.MEDICAL_FORMS_PORT||8787);
 if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Неверный MEDICAL_FORMS_PORT.');
 let server;try{server=await createApp(root);}catch(e){throw new Error('Не удалось открыть JSON-базу: '+e.message,{cause:e});}
 await new Promise((resolve,reject)=>{server.once('error',e=>{if(e.code==='EADDRINUSE')e.message='Порт '+port+' занят. Закройте другое окно приложения или укажите другой MEDICAL_FORMS_PORT.';reject(e);});server.listen(port,'127.0.0.1',resolve);});
 server.on('error',e=>{console.error(e.message);process.exitCode=1;});
 console.log('Медицинские формы: http://127.0.0.1:'+port);
 console.log('JSON-база: '+path.join(root,'data'));
 console.log('Для остановки: Ctrl+C');
 if(process.env.MEDICAL_FORMS_NO_BROWSER!=='1')openBrowser('http://127.0.0.1:'+port);
 return server;
}
if(require.main===module)startApp().catch(e=>{console.error(e.message);process.exitCode=1;});
module.exports={createApp,startApp};
