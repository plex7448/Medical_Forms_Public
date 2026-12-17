(function(){
'use strict';
const el=id=>document.getElementById(id),dialog=el('ward-pdf-dialog'),frame=el('ward-pdf-frame');
let generation=0,url='',filename='Осмотр.pdf';
const status=(text,error=false)=>{el('ward-pdf-status').textContent=text;el('ward-pdf-status').classList.toggle('ward-error',error);};
function release(){generation++;frame.removeAttribute('src');if(url)URL.revokeObjectURL(url);url='';el('ward-pdf-download').removeAttribute('href');el('ward-pdf-download').removeAttribute('download');el('ward-pdf-download').setAttribute('aria-disabled','true');for(const id of ['ward-pdf-print','ward-pdf-open'])el(id).disabled=true;}
dialog.addEventListener('close',release);el('ward-pdf-close').onclick=()=>dialog.close();
frame.onload=()=>{if(url&&dialog.open)el('ward-pdf-print').disabled=false;};
el('ward-pdf-open').onclick=()=>{if(url)window.open(url,'_blank','noopener');};
el('ward-pdf-print').onclick=()=>{if(!url)return;try{frame.contentWindow.focus();frame.contentWindow.print();}catch(e){status('Браузер не разрешил печать из встроенного окна. Откройте PDF в новой вкладке и воспользуйтесь печатью в просмотрщике.',true);}};
async function open(patient,event){
 release();const token=generation;el('ward-pdf-title').textContent='Осмотр · PDF';el('ward-pdf-meta').textContent=[patient.profile.patient,WardDocuments.TYPES[event.document?.type||(event.kind==='diary'?'diary':'plain')]].join(' · ');frame.hidden=true;status('Формирование PDF…');if(!dialog.open)dialog.showModal();
 try{
  const result=await WardDocuments.generate(patient,event);if(token!==generation||!dialog.open)return;
  filename=result.filename;url=URL.createObjectURL(new Blob([result.bytes],{type:'application/pdf'}));el('ward-pdf-download').href=url;el('ward-pdf-download').download=filename;el('ward-pdf-download').setAttribute('aria-disabled','false');el('ward-pdf-open').disabled=false;
  status('PDF сформирован · страниц: '+result.pages+'.');
  if(navigator.pdfViewerEnabled===false){status('PDF сформирован. Встроенный просмотр отключён в браузере — скачайте документ или откройте его в новой вкладке.');return;}
  frame.hidden=false;frame.src=url+'#toolbar=1&navpanes=0&view=FitH';
 }catch(e){if(token===generation)status('Не удалось сформировать PDF: '+e.message,true);}
}
window.WardPdfUI={open};
})();
