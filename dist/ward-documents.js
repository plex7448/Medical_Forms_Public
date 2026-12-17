(function(root){
'use strict';
const TYPES={diary:'Дневник врача',initial:'Первичный осмотр',preoperative:'Предоперационный эпикриз',plain:'Протокол / свободный документ'};
const FIELDS={
 complaints:'Жалобы',historyDisease:'Анамнез заболевания',historyLife:'Анамнез жизни',objective:'Объективный статус',localStatus:'Локальный статус',diagnosisReason:'Обоснование диагноза',investigations:'Результаты обследований',examinationPlan:'План обследования',treatmentPlan:'План лечения',headDoctor:'Заведующий отделением',
 diagnosisMain:'Основное заболевание',diagnosisComplications:'Осложнения основного заболевания',diagnosisExternal:'Внешняя причина при травмах, отравлениях',diagnosisComorbid:'Сопутствующие заболевания',diseaseAdditional:'Дополнительные сведения о заболевании',medications:'Постоянно принимаемые лекарственные препараты',implants:'Имплантированные медицинские изделия',additional:'Дополнительные сведения',operationReason:'Обоснование необходимости оперативного вмешательства',indications:'Медицинские показания',plannedOperation:'Планируемое оперативное вмешательство',anaesthesia:'Планируемый вид анестезиологического пособия',consent:'Сведения об информированном согласии',surgeon:'Оперирующий врач, должность, специальность',admissionTime:'Время поступления'};
const GROUPS={diary:[],initial:['complaints','historyDisease','historyLife','objective','localStatus','diagnosisReason','investigations','examinationPlan','treatmentPlan','headDoctor'],preoperative:['admissionTime','diagnosisMain','diagnosisComplications','diagnosisExternal','diagnosisComorbid','diseaseAdditional','historyLife','medications','implants','objective','localStatus','investigations','additional','operationReason','indications','plannedOperation','anaesthesia','consent','surgeon'],plain:[]};
const date=s=>root.Schedule.formatDate(s);
function displayAdmissionTime(value){
 // This field predates structured time input. Only reformat a complete time or range, never notes.
 if(!value)return '';
 const parts=value.split(/\s*[-–—]\s*/);
 if(parts.length>2)return value;
 const matches=parts.map(part=>part.trim().match(/^(\d{1,2}):([0-5]\d)(:[0-5]\d)?(?:[ \t]*(AM|PM))?$/i));
 if(matches.some(m=>!m)||matches.some(m=>Boolean(m[4])!==Boolean(matches[0][4])))return value;
 const times=matches.map(m=>{
  const hour=Number(m[1]),period=m[4]?.toUpperCase();
  if(period?(hour<1||hour>12):hour>23)return '';
  const h=period?hour%12+(period==='PM'?12:0):hour;
  return String(h).padStart(2,'0')+':'+m[2]+(m[3]||'');
 });
 return times.every(Boolean)?times.join(' — '):value;
}
function spec(patient,event){
 const profile=patient.profile||{},d=event.document||{},type=d.type||(event.kind==='diary'?'diary':'plain'),fields=d.fields||{};
 return {type,title:TYPES[type]||TYPES.plain,profile,event,fields,patient,filename:('Осмотр_'+(profile.patient||'пациент')+'_'+(event.date||'')+(event.time?'_'+event.time.replace(':','-'):'')+'.pdf').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_')};
}
let fontBytes;
function fonts(){if(!fontBytes){const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));fontBytes={regular:decode(root.WardDocumentFonts.regular),bold:decode(root.WardDocumentFonts.bold)};}return fontBytes;}
async function generate(patient,event){
 if(!root.PDFLib||!root.fontkit||!root.WardDocumentFonts)throw new Error('Не загружены локальные компоненты PDF. Распакуйте архив полностью и обновите страницу.');
 const s=spec(patient,event),p=s.profile,f=s.fields,ev=s.event,{PDFDocument,rgb}=root.PDFLib,doc=await PDFDocument.create();doc.registerFontkit(root.fontkit);
 const bytes=fonts(),regular=await doc.embedFont(bytes.regular,{subset:true}),bold=await doc.embedFont(bytes.bold,{subset:true});
 doc.setTitle(s.title+' — '+(p.patient||''));doc.setAuthor(ev.author||p.doctor||'');doc.setCreator('Медицинские формы · локальная генерация');doc.setLanguage('ru-RU');
 const W=595.28,H=841.89,left=45,right=45,top=48,bottom=48,width=W-left-right,size=s.type==='initial'?10.5:11,lineHeight=size*1.18,black=rgb(0,0,0);let page,y;
 const supported=new Set(regular.getCharacterSet());const unsupported=new Set();
 const clean=value=>Array.from(String(value??'').replace(/\r\n?/g,'\n').replace(/\t/g,'    ')).map(c=>{if(c==='\n'||supported.has(c.codePointAt(0)))return c;unsupported.add(c);return '?';}).join('');
 function newPage(){page=doc.addPage([W,H]);y=H-top;}newPage();
 function ensure(h){if(y-h<bottom)newPage();}
 function line(runs,{center=false,fontSize=size}={}){const merged=[];for(const run of runs){const last=merged.at(-1);if(last&&last.bold===run.bold)last.text+=run.text;else merged.push({...run});}runs=merged;ensure(fontSize*1.18);let x=left;const total=runs.reduce((n,r)=>n+(r.bold?bold:regular).widthOfTextAtSize(r.text,fontSize),0);if(center)x+=(width-total)/2;for(const r of runs){const font=r.bold?bold:regular;page.drawText(r.text,{x,y:y-fontSize,font,size:fontSize,color:black});x+=font.widthOfTextAtSize(r.text,fontSize);}y-=fontSize*1.18;}
 function paragraph(value,{label='',gap=3,fontSize=size,center=false,boldText=false}={}){
  const parts=[];if(label)parts.push({text:clean(label),bold:true});if(value!==undefined&&value!==null&&String(value)!=='')parts.push({text:clean(value),bold:boldText});if(!parts.length)return;
  let current=[],used=0;
  const flush=()=>{line(current.length?current:[{text:' ',bold:false}],{center,fontSize});current=[];used=0;};
  for(const part of parts){const font=part.bold?bold:regular;for(const token of part.text.split(/(\n|[^\S\n]+|[^\s]+)/u).filter(Boolean)){
   if(token==='\n'){flush();continue;}const whitespace=/^\s+$/.test(token);if(whitespace&&!current.length)continue;const tw=font.widthOfTextAtSize(token,fontSize);
   if(used+tw>width&&current.length){flush();if(whitespace)continue;}
   if(tw<=width){current.push({text:token,bold:part.bold});used+=tw;continue;}
   for(const c of Array.from(token)){const cw=font.widthOfTextAtSize(c,fontSize);if(used+cw>width)flush();current.push({text:c,bold:part.bold});used+=cw;}
  }}if(current.length)flush();y-=gap;
 }
 const value=x=>x||'________________';
 function field(label,text){paragraph(value(text),{label:label+': '});}
 function section(label,key,fallback=''){field(label,f[key]||fallback);}
 function sign(label,name){ensure(46);y-=15;paragraph(value(name)+'    ____________________',{label:label+': ',gap:5});}
 if(ev.status==='planned')paragraph('ЗАПЛАНИРОВАНО',{center:true,boldText:true,fontSize:10,gap:8});
 if(ev.status==='cancelled')paragraph('ЗАПИСЬ ОТМЕНЕНА',{center:true,boldText:true,fontSize:12,gap:8});
 const title=s.type==='initial'?'ПЕРВИЧНЫЙ ОСМОТР СОВМЕСТНО С ЗАВЕДУЮЩИМ ОТДЕЛЕНИЕМ':s.type==='preoperative'?'ПРЕДОПЕРАЦИОННЫЙ ЭПИКРИЗ':s.type==='plain'?ev.title:TYPES.diary;
 paragraph(title,{center:true,boldText:true,fontSize:s.type==='initial'?11:12,gap:4});
 if(s.type==='initial')paragraph('('+value(p.department)+')',{center:true,boldText:true,gap:2});
 paragraph(date(ev.date)+(ev.time?' '+ev.time:''),{center:true,boldText:true,gap:12});
 if(p.institution)paragraph(p.institution,{center:true,fontSize:9,gap:8});
 field('Пациент',p.patient+(p.birth?', '+date(p.birth)+' г. р.':''));
 if(p.record||p.ward)paragraph([p.record?'Медицинская карта № '+p.record:'',p.ward?'Палата '+p.ward:''].filter(Boolean).join(' · '),{gap:6});
 if(s.type==='preoperative'){
  field('Дата и время поступления',[date(patient.admission),displayAdmissionTime(f.admissionTime)].filter(Boolean).join(' '));
  paragraph('Диагноз',{boldText:true,gap:1});section('Основное заболевание','diagnosisMain',p.diagnosis);section('Осложнения основного заболевания','diagnosisComplications');section('Внешняя причина при травмах, отравлениях','diagnosisExternal');section('Сопутствующие заболевания','diagnosisComorbid');section('Дополнительные сведения о заболевании','diseaseAdditional');
  section('Особенности анамнеза','historyLife');field('Аллергические реакции и непереносимость',p.allergy);section('Постоянный приём лекарственных препаратов','medications');section('Наличие имплантированных медицинских изделий','implants');section('Физикальное исследование','objective');section('Локальный статус','localStatus');section('Результаты медицинского исследования','investigations');section('Дополнительные сведения','additional');section('Обоснование необходимости проведения операции','operationReason');section('Медицинские показания','indications');section('Планируемое оперативное вмешательство','plannedOperation',patient.forms?.extra?.operation);section('Планируемый вид анестезиологического пособия','anaesthesia');section('Сведения об информированном согласии','consent');
  if(ev.body)field('Дополнительный текст записи',ev.body);sign('Оперирующий врач',f.surgeon||ev.author||p.doctor);
 }else if(s.type==='initial'){
  section('Жалобы','complaints');section('Анамнез заболевания','historyDisease');section('Анамнез жизни','historyLife');field('Аллергия и непереносимость',p.allergy);section('Объективный статус','objective');section('Локальный статус','localStatus');field('Диагноз',p.diagnosis);section('Обоснование диагноза','diagnosisReason');section('Результаты обследований','investigations');section('План обследования','examinationPlan');section('План лечения','treatmentPlan');if(ev.body)field('Дополнительный текст осмотра',ev.body);sign('Лечащий врач',ev.author||p.doctor);sign('Заведующий отделением',f.headDoctor);
 }else{
  if(ev.title&&ev.title!==TYPES.diary&&s.type==='diary')paragraph(ev.title,{boldText:true,gap:6});
  if(p.diagnosis)field('Диагноз',p.diagnosis);paragraph(value(ev.body),{gap:5});sign(s.type==='diary'?'Врач':'Автор',ev.author||p.doctor);
 }
 const pages=doc.getPages();if(pages.length>1)pages.forEach((pg,i)=>pg.drawText((i+1)+' / '+pages.length,{x:W-right-35,y:25,font:regular,size:9,color:black}));
 if(unsupported.size)throw new Error('В тексте есть символы, которых нет в шрифте PDF: '+[...unsupported].join(' ')+' . Замените их и повторите.');
 return {bytes:await doc.save(),filename:s.filename,pages:pages.length,title:s.title};
}
root.WardDocuments={TYPES,FIELDS,GROUPS,spec,generate,displayAdmissionTime};
})(typeof globalThis!=='undefined'?globalThis:this);
