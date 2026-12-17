'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const {crc32,inflateRaw}=require('node:zlib');
const inflate=require('node:util').promisify(inflateRaw);
const {versionPattern,EXPERIMENT}=require('./release-update.cjs');
const STATE='.medical-forms-updates';
const MAX_EXPANDED=384*1024*1024,MAX_FILES=3000;
const text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true});
function must(ok){if(!ok)throw new Error('Недопустимый или повреждённый архив ZIP.');}
function zipEntries(zip){
 // Deliberately support only single-disk plain ZIP (store/deflate, no encryption,
 // ZIP64, data descriptors or executable prefixes). Index before extracting.
 must(zip.length>=22);
 let end=zip.length-22;
 for(;end>=Math.max(0,zip.length-65557);end--)if(zip.readUInt32LE(end)===0x06054b50&&end+22+zip.readUInt16LE(end+20)===zip.length)break;
 must(end>=0&&zip.length-end<=65557&&zip.readUInt32LE(end)===0x06054b50);
 const count=zip.readUInt16LE(end+10),start=zip.readUInt32LE(end+16);
 must(zip.readUInt32LE(end+4)===0&&count>0&&count<=MAX_FILES&&zip.readUInt16LE(end+8)===count&&start+zip.readUInt32LE(end+12)===end);
 let i=start,total=0;const entries=[];
 for(let n=0;n<count;n++){
  must(i+46<=end&&zip.readUInt32LE(i)===0x02014b50);
  const flags=zip.readUInt16LE(i+8),method=zip.readUInt16LE(i+10),checksum=zip.readUInt32LE(i+16);
  const packed=zip.readUInt32LE(i+20),size=zip.readUInt32LE(i+24),length=zip.readUInt16LE(i+28);
  const next=i+46+length+zip.readUInt16LE(i+30)+zip.readUInt16LE(i+32),local=zip.readUInt32LE(i+42);
  must((flags&~0x806)===0&&(method===0||method===8)&&zip.readUInt16LE(i+34)===0&&length>0&&length<=512&&next<=end);
  const external=zip.readUInt32LE(i+38),type=external>>>28;
  const name=zip.subarray(i+46,i+46+length);
  let filename;try{filename=text.decode(name);}catch{must(false);}
  const dir=filename.endsWith('/');
  must((type===0||type===(dir?4:8))&&!(external&0x400)&&(!(external&0x10)||dir));
  const parts=(dir?filename.slice(0,-1):filename).split('/');
  must(parts.length<=16&&parts.every(p=>p.length>0&&p.length<=160&&p!=='.'&&p!=='..'&&!/[<>:"\\|?*\p{Cc}]/u.test(p)&&!/[. ]$/.test(p)&&!/^(?:con|prn|aux|nul|conin\$|conout\$|com[0-9¹²³]|lpt[0-9¹²³])\s*(?:\.|$)/iu.test(p)));
  must(local+30<=start&&zip.readUInt32LE(local)===0x04034b50&&zip.readUInt16LE(local+6)===flags&&zip.readUInt16LE(local+8)===method&&zip.readUInt32LE(local+14)===checksum&&zip.readUInt32LE(local+18)===packed&&zip.readUInt32LE(local+22)===size&&zip.readUInt16LE(local+26)===length);
  const data=local+30+length+zip.readUInt16LE(local+28),last=data+packed;
  must(last<=start&&name.equals(zip.subarray(local+30,local+30+length))&&(method!==0||packed===size)&&(!dir||size===0));
  total+=size;must(total<=MAX_EXPANDED);
  entries.push({parts,dir,local,data,last,method,checksum,size});i=next;
 }
 must(i===end);
 let last=0;
 for(const row of entries.slice().sort((a,b)=>a.local-b.local)){must(row.local===last);last=row.last;}
 must(last===start);
 const wrapped=entries.every(e=>e.parts[0]==='Medical_Forms');
 const names=new Map();
 for(const entry of entries){
  if(wrapped)entry.parts.shift();
  if(!entry.parts.length){must(entry.dir&&!names.has(''));names.set('',true);continue;}
  must(!['data','startup.log','.git',STATE].includes(entry.parts[0].toLowerCase()));
  for(let n=1;n<=entry.parts.length;n++){
   const exact=entry.parts.slice(0,n).join('/'),fold=exact.normalize('NFC').toUpperCase();
   const explicit=n===entry.parts.length,dir=!explicit||entry.dir,prev=names.get(fold);
   must(!prev||(prev.exact===exact&&prev.dir&&dir&&!(prev.explicit&&explicit)));
   names.set(fold,{exact,dir,explicit:explicit||prev?.explicit});
  }
 }
 return entries.filter(e=>e.parts.length);
}
async function stateDir(root){
 const folder=path.join(root,STATE);
 try{await fs.mkdir(folder,{mode:0o700});}catch(e){if(e.code!=='EEXIST')throw e;}
 if(!(await fs.lstat(folder)).isDirectory())throw new Error('Каталог обновлений недоступен.');
 return folder;
}
async function readManifest(root){
 const file=path.join(root,'version.json');
 const stat=await fs.lstat(file);
 if(!stat.isFile()||stat.size>4096)throw new Error('Не удалось проверить версию пакета.');
 const obj=JSON.parse(await fs.readFile(file,'utf8'));
 if(obj?.protocol!==1||typeof obj.version!=='string'||!(obj.version===EXPERIMENT||versionPattern.test(obj.version)))throw new Error('Несовместимая версия пакета.');
 return obj.version;
}
async function checkFrontend(root){
 const index=path.join(root,'dist','index.html');
 const stat=await fs.lstat(index).catch(()=>null);
 if(!stat?.isFile()||!stat.size||stat.size>2*1024*1024)throw new Error('В пакете нет страницы интерфейса.');
 const html=(await fs.readFile(index,'utf8')).replace(/<!--[\s\S]*?-->/g,'');
 const scripts=new Set(),styles=new Set();
 const attr=(tag,key)=>new RegExp(`\\s${key}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>]+))`,'i').exec(tag)?.slice(1).find(x=>x!==undefined);
 for(const match of html.matchAll(/<script\b(?:"[^"]*"|'[^']*'|[^'">])*>[\s\S]*?<\/script\s*>|<link\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi)){
  const tag=match[0].match(/^<(?:script|link)\b(?:"[^"]*"|'[^']*'|[^'">])*>/i)[0];
  const script=/^<script\b/i.test(tag);
  if(!script&&!/^stylesheet$/i.test(attr(tag,'rel')||''))continue;
  const ref=attr(tag,script?'src':'href');
  if(script&&ref===undefined)continue;
  const matchRef=/^(?:\.\/|\/dist\/)?([a-z][a-z0-9-]*\.(js|css))$/.exec(ref||'');
  if(!matchRef||matchRef[2]!== (script?'js':'css'))throw new Error('Недопустимый адрес ресурса интерфейса.');
  (script?scripts:styles).add(matchRef[1]);
 }
 if(!scripts.size||!styles.size)throw new Error('Пакет не содержит ссылки на скрипты и стили интерфейса.');
 for(const file of [...scripts,...styles]){
  const resource=await fs.lstat(path.join(root,'dist',file)).catch(()=>null);
  if(!resource?.isFile()||!resource.size)throw new Error('Отсутствует ресурс интерфейса: '+file);
 }
}
const runtimes={'linux':'runtime/linux-x64/node','win32':'runtime/win-x64/node.exe'};
async function stageBundle(root,bytes,version){
 const entries=zipEntries(bytes);
 const stage=await fs.mkdtemp(path.join(await stateDir(root),'bundle-'));
 try{
  for(const entry of entries){
   const target=path.join(stage,...entry.parts);
   const raw=bytes.subarray(entry.data,entry.last);
   let data;try{data=entry.method===8?await inflate(raw,{maxOutputLength:Math.max(entry.size,1)}):raw;}catch{must(false);}
   must(data.length===entry.size&&crc32(data)===entry.checksum);
   if(entry.dir){await fs.mkdir(target,{recursive:true});continue;}
   await fs.mkdir(path.dirname(target),{recursive:true});
   await fs.writeFile(target,data,{flag:'wx',mode:entry.parts.join('/')===runtimes.linux||entry.parts.join('/')==='start.sh'?0o700:0o600});
  }
  let found;try{found=await readManifest(stage);}catch{throw new Error('В ZIP нет совместимого манифеста версии.');}
  if(found!==version)throw new Error('Номер версии пакета не совпадает с выпуском.');
  for(const file of ['server.cjs','dist/index.html',runtimes[process.platform]]){
   const stat=file&&await fs.lstat(path.join(stage,file)).catch(()=>null);
   if(!stat?.isFile()||!stat.size)throw new Error('Пакет версии неполный или не содержит среду для этой системы.');
  }
  await checkFrontend(stage);
  return stage;
 }catch(error){await fs.rm(stage,{recursive:true,force:true});throw error;}
}
module.exports={stateDir,stageBundle,readManifest,checkFrontend,runtimes,STATE};
