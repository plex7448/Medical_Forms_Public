(function(){
'use strict';
const el=id=>document.getElementById(id),dialog=el('sheet-templates-dialog');
if(!dialog)return;
const library=el('sheet-template-library'),form=el('sheet-template-form'),selection=el('sheet-template-selection'),mode=el('sheet-template-mode');
const container=el('sheet-template-rows'),inputName=el('sheet-template-name'),preview=el('sheet-template-preview'),status=el('sheet-template-status');
const apply=el('sheet-template-apply'),capture=el('sheet-template-capture'),create=el('sheet-template-create'),add=el('sheet-template-add');
const kinds={medications:{label:'Шаблоны назначений',max:200},research:{label:'Шаблоны исследований',max:500}};
const fields={name:'Название',dose:'Дозировка',route:'Способ введения',note:'Указания'};
let kind,list=[],ready=false,busy=false;
const current=()=>kind==='medications'?rows:studies;
const selected=()=>list.find(item=>item.id===selection.value);
const report=text=>{status.textContent=text;};
function rowContent(row){
 if(kind==='research')return {name:row.name};
 const {name,dose,route,note,frequency,times}=row;
 return {name,dose,route,note,frequency,times:[...times]};
}
function blank(row){
 return kind==='research'?!hasStudy(row):!Schedule.isBlank(row)&&!['name','dose','route','note','end'].some(key=>row[key].trim())&&row.start===viewStart&&row.frequency===1&&!row.times.some(Boolean);
}
async function request(body){
 const config={headers:{'X-Medical-Forms':'1'},cache:'no-store'};
 if(body){config.method='POST';config.headers['Content-Type']='application/json';config.body=JSON.stringify(body);}
 const response=await fetch('/api/sheet-templates',config);
 const result=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(result.error||'Не удалось открыть справочник шаблонов.');
 return result;
}
function syncButtons(){
 selection.disabled=!ready||busy;apply.disabled=!ready||busy||!selected();
 create.disabled=!ready||busy;capture.disabled=create.disabled||current().every(blank);mode.disabled=!ready||busy;
}
function refreshPreview(){
 preview.replaceChildren(...(selected()?.rows||[]).map(row=>{
  const item=document.createElement('li');item.textContent=kind==='research'?row.name:[row.name,row.dose,row.route,row.note,`${row.frequency} раз/сут`,row.times.filter(Boolean).join(', ')].filter(Boolean).join(' · ');return item;
 }));
 syncButtons();
}
function showLibrary(id=''){
 form.hidden=true;container.replaceChildren();library.hidden=false;
 selection.replaceChildren(new Option('Выберите шаблон…',''),...list.map(item=>new Option(item.name,item.id)));
 selection.value=id;refreshPreview();
}
async function open(next){
 kind=next;list=[];ready=false;busy=true;mode.value='append';el('sheet-template-title').textContent=kinds[kind].label;
 showLibrary();dialog.showModal();report('Загрузка шаблонов…');
 try{
  if(location.protocol==='file:')throw new Error('Для шаблонов откройте приложение через start.cmd или start.sh.');
  list=(await request()).state[kind];ready=true;report(list.length?'':'В этом справочнике ещё нет шаблонов.');
 }catch(error){report(error.message);}finally{busy=false;showLibrary();}
}
function times(fieldset,frequency,initial=[]){
 fieldset.querySelector('.times').innerHTML=Array.from({length:frequency},(_,i)=>`<label class="time-label">Приём ${i+1}<input type="time" step="60" data-template-time value="${escape(initial[i]||'')}"></label>`).join('');
}
function renumber(){
 const blocks=[...container.children];
 blocks.forEach((fieldset,i)=>{fieldset.querySelector('legend').textContent=`Строка ${i+1}`;fieldset.querySelector('[data-template-remove]').disabled=blocks.length===1;});
 add.disabled=blocks.length>=kinds[kind].max;
}
function addRow(row={}){
 const med=kind==='medications',fieldset=document.createElement('fieldset');
 const inputs=(med?Object.keys(fields):['name']).map(key=>`<label>${fields[key]}<textarea rows="1" data-template-field="${key}" maxlength="10000" ${key==='name'?'required':''}>${escape(row[key]||'')}</textarea></label>`).join('');
 fieldset.innerHTML=`<legend></legend><div class="fields-pair">${inputs}</div>${med?`<label>Раз в день<select data-template-field="frequency">${Array.from({length:12},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select></label><div class="times"></div>`:''}<button type="button" data-template-remove>Удалить строку</button>`;
 if(med){
  const frequency=fieldset.querySelector('[data-template-field="frequency"]');frequency.value=row.frequency||1;times(fieldset,Number(frequency.value),row.times);
  frequency.onchange=()=>times(fieldset,Number(frequency.value),[...fieldset.querySelectorAll('[data-template-time]')].map(e=>e.value));
 }
 fieldset.querySelector('[data-template-remove]').onclick=()=>{fieldset.remove();renumber();};
 container.append(fieldset);renumber();return fieldset;
}
function edit(fromCurrent){
 let initial=[];
 if(fromCurrent){
  const entered=current().filter(row=>!(kind==='medications'&&Schedule.isBlank(row))&&!blank(row));
  const reusable=entered.filter(row=>kind==='research'?row.name.trim():row.name.trim()||row.dose.trim()||row.route.trim()||row.note.trim()||row.frequency!==1||row.times.some(Boolean));
  if(reusable.length>kinds[kind].max){report('Слишком много строк для одного шаблона.');return;}
  initial=reusable.map(row=>kind==='research'?{}:{frequency:row.frequency,times:[...row.times]});
 }
 library.hidden=true;form.hidden=false;inputName.value='';container.replaceChildren();
 (initial.length?initial:[{}]).forEach(addRow);
 report(fromCurrent?'Строки подготовлены. Введите заново только обезличенные названия и другие текстовые поля.':'');inputName.focus();
}
function readRows(){
 return [...container.children].map(fieldset=>{
  const row=Object.fromEntries([...fieldset.querySelectorAll('[data-template-field]')].map(e=>[e.dataset.templateField,e.value]));
  if(kind==='medications'){row.frequency=Number(row.frequency);row.times=[...fieldset.querySelectorAll('[data-template-time]')].map(e=>e.value);}
  return row;
 });
}
function insert(){
 const item=selected();if(!item||!ready||busy)return;
 const replacing=mode.value==='replace';
 const original=current(),kept=replacing?[]:(original.length===1&&blank(original[0])?[]:original);
 if(kept.length+item.rows.length>kinds[kind].max){report('Слишком много строк. Удалите лишние строки или выберите режим замены.');return;}
 if(replacing&&!confirm(`Заменить текущие строки шаблоном «${item.name}»?`))return;
 if(kind==='medications'){
  rows=[...kept,...item.rows.map(row=>({...newRow(),...rowContent(row)}))];renderRows();
 }else{
  studies=[...kept,...item.rows.map(row=>({...newStudy(),...rowContent(row)}))];renderStudies();
 }
 dirty=true;
 document.getElementById('editor').dispatchEvent(new Event('sheet-template-applied'));
 document.getElementById('announcement').textContent=`Строк из шаблона: ${item.rows.length}. Проверьте черновик перед сохранением.`;
 dialog.close();
}
selection.onchange=refreshPreview;
apply.onclick=insert;create.onclick=()=>edit(false);capture.onclick=()=>edit(true);
add.onclick=()=>{addRow().querySelector('textarea').focus();};
el('sheet-template-close').onclick=()=>{if(!busy)dialog.close();};
el('sheet-template-back').onclick=()=>{if(!busy){report('');showLibrary();create.focus();}};
dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
form.onsubmit=async e=>{
 e.preventDefault();if(busy||!ready)return;
 const body={operation:'create',kind,name:inputName.value,rows:readRows()};
 busy=true;form.inert=true;report('Сохранение шаблона…');
 try{const result=await request(body);list=result.state[kind];showLibrary(result.templateId);report('Шаблон сохранён.');}
 catch(error){report(error.message);}finally{busy=false;form.inert=false;syncButtons();if(form.hidden)selection.focus();}
};
for(const [type,adder,id] of [['medications','add','open-medication-sheet-templates'],['research','add-research','open-research-sheet-templates']]){
 const button=document.createElement('button');button.type='button';button.id=id;button.textContent=kinds[type].label;
 button.onclick=()=>open(type);el(adder).after(button);
}
})();
