'use strict';
const {randomUUID,createHash}=require('node:crypto');
const RELEASES='https://github.com/plex7448/Medical_Forms_Public/releases';
const LATEST='https://api.github.com/repos/plex7448/Medical_Forms_Public/releases/latest';
const ASSET='Medical_Forms.zip';
const MAX_ARCHIVE=128*1024*1024;
const EXPERIMENT='0.0.0-experiment';
const versionPattern=/^v(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/;
function newer(next,current){
 const a=versionPattern.exec(next),b=versionPattern.exec(current);
 if(!a)return false;
 if(!b)return current===EXPERIMENT;
 for(let i=1;i<=3;i++)if(a[i]!==b[i])return Number(a[i])>Number(b[i]);
 return false;
}
function releaseInfo(raw){
 if(typeof raw?.tag_name!=='string'||!versionPattern.test(raw.tag_name)||raw.draft!==false||raw.prerelease!==false||!Array.isArray(raw.assets))throw new Error('GitHub не вернул сведения о стабильном выпуске.');
 const version=raw.tag_name;
 const files=raw.assets.filter(a=>a?.name===ASSET);
 const url=`${RELEASES}/download/${version}/${ASSET}`;
 const a=files.length===1?files[0]:null;
 const asset=a?.state==='uploaded'&&a.browser_download_url===url&&Number.isSafeInteger(a.size)&&a.size>0&&a.size<=MAX_ARCHIVE&&typeof a.digest==='string'&&/^sha256:[0-9a-f]{64}$/.test(a.digest)?{url,size:a.size,hash:a.digest.slice(7)}:null;
 return {version,notes:typeof raw.body==='string'?raw.body.slice(0,24000):'',asset};
}
async function boundedRequest(request,url,limit,{download=false,expected}={}){
 const signal=AbortSignal.timeout(download?120000:12000);
 for(let hop=0;hop<=3;hop++){
  const res=await request(url,{redirect:'manual',signal,headers:{Accept:download?'application/octet-stream':'application/vnd.github+json','Accept-Encoding':'identity'}});
  if(download&&[301,302,303,307,308].includes(res.status)){
   await res.body?.cancel();
   const location=res.headers.get('location');
   const target=location&&new URL(location,url);
   if(!target||target.protocol!=='https:'||target.host!=='release-assets.githubusercontent.com'||target.username||target.password||target.hash||hop===3)throw new Error('Недопустимый адрес загрузки обновления.');
   url=target.href;continue;
  }
  if(res.status!==200||!res.body){await res.body?.cancel();throw new Error('GitHub не предоставил сведения или файл выпуска.');}
  const declared=res.headers.get('content-length');
  if(declared!==null&&(!/^\d+$/.test(declared)||Number(declared)>limit||(expected!==undefined&&Number(declared)!==expected))){await res.body.cancel();throw new Error('Размер файла выпуска не совпадает.');}
  const chunks=[];let size=0;
  for await(const chunk of res.body){size+=chunk.length;if(size>limit)throw new Error('Ответ GitHub превышает допустимый размер.');chunks.push(chunk);}
  if(expected!==undefined&&size!==expected)throw new Error('Размер файла выпуска не совпадает.');
  return Buffer.concat(chunks,size);
 }
}
function createUpdater({version,request=fetch,handoff,prepare,outcome=null}){
 let offer,busy=false;
 return {
  status:()=>({version,releases:RELEASES,managed:!!handoff,outcome}),
  async check(){
   if(busy)throw new Error('Установка обновления уже выполняется.');
   offer=null;
   const release=releaseInfo(JSON.parse(await boundedRequest(request,LATEST,256*1024)));
   const available=newer(release.version,version);
   const ticket=available&&release.asset&&handoff?randomUUID():null;
   if(ticket)offer={ticket,release,expires:Date.now()+10*60*1000};
   return {version:release.version,notes:release.notes,available,ticket};
  },
  rejectInstall(){busy=false;outcome='rollback';},
  async install(ticket,context){
   if(!handoff||busy||!offer||Date.now()>offer.expires||offer.ticket!==ticket)throw new Error('Сначала проверьте выпуск и подтвердите установку.');
   const {release}=offer;offer=null;busy=true;outcome=null;
   try{
    const {url,size,hash}=release.asset;
    const bytes=await boundedRequest(request,url,size,{download:true,expected:size});
    if(createHash('sha256').update(bytes).digest('hex')!==hash)throw new Error('Контрольная сумма SHA-256 не совпадает.');
    const stage=await prepare(bytes,release.version);
    await handoff(stage,release.version,context);
   }catch(error){busy=false;throw error;}
  }
 };
}
module.exports={createUpdater,RELEASES,EXPERIMENT,versionPattern};
