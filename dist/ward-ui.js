(function(){
'use strict';
const M=PatientModel,store=Patients.createStore(),el=id=>document.getElementById(id),esc=escape;
let state=M.empty(),ready=false,loadError='',wardOpener=null,activeId='',loadingForms=false,formSequence=0,savedSequence=0,saveTimer=null,saving=null;
let sheetDraft=false,editorRevision=null;
let start=Schedule.addDays(today,-2),span=14,expanded=new Set(),foldedWards=new Set(),expandAll=false,patientDraft=null,eventDraft=null,viewPatientId='',viewEventId='',incoming=null,importRevision=0;
const initialProfile=profile(),globalReagents=new Set(['antiA','antiB','antiD','antiAExpiry','antiBExpiry','antiDExpiry','manufacturer']);
const getPatient=id=>state.patients.find(p=>p.id===id),getActive=()=>getPatient(activeId),dayText=Schedule.formatDate,statusText={done:'Выполнено / запись внесена',planned:'Запланировано',cancelled:'Отменено'};
const plural=(n,forms)=>forms[n%100>=11&&n%100<=14?2:n%10===1?0:n%10>=2&&n%10<=4?1:2];
const compare=(a,b)=>a.localeCompare(b,'ru',{numeric:true,sensitivity:'base'});
const profileInputs={patient:'pe-name',birth:'pe-birth',record:'pe-record',ward:'pe-ward',department:'pe-department',doctor:'pe-doctor',diagnosis:'pe-diagnosis',allergy:'pe-allergy'};
function message(text,error=false){for(const id of ['ward-status','patient-save-status','ward-feedback']){el(id).textContent=text;el(id).classList.toggle('ward-error',error);}}
function requireReady(){if(!ready)throw new Error('База пациентов недоступна. Запустите start.cmd или start.sh и нажмите «Обновить».');}
function download(text,name){const url=URL.createObjectURL(new Blob([text],{type:'application/json;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);}
function options(){
 const rooms=[...new Set(state.patients.map(p=>p.profile.ward).filter(Boolean))].sort(compare),old=el('ward-filter').value;
 el('ward-filter').innerHTML='<option value="*">Все палаты</option><option value="">Без палаты</option>'+rooms.map(w=>'<option value="'+esc(w)+'">Палата '+esc(w)+'</option>').join('');
 el('ward-filter').value=old==='*'||old===''||rooms.includes(old)?old:'*';
 el('patient-ward-names').innerHTML=rooms.map(w=>'<option value="'+esc(w)+'"></option>').join('');
 const authors=[...new Set(state.patients.flatMap(p=>[p.profile.doctor,...p.events.map(e=>e.author)]).filter(Boolean))].sort(compare);
 el('patient-author-names').innerHTML=authors.map(a=>'<option value="'+esc(a)+'"></option>').join('');
 el('patient-select').innerHTML='<option value="">Не выбран — новая форма</option>'+[...state.patients].sort((a,b)=>compare(a.profile.ward,b.profile.ward)||compare(a.profile.patient,b.profile.patient)).map(p=>'<option value="'+esc(p.id)+'">'+esc((p.profile.ward?'Палата '+p.profile.ward+' · ':'')+p.profile.patient+(p.profile.record?' · № '+p.profile.record:''))+'</option>').join('');
 el('patient-select').value=activeId;
 const current=state.patients.filter(p=>M.present(p,today));el('ward-total').textContent=current.length;el('ward-room-count').textContent=new Set(current.map(p=>p.profile.ward).filter(Boolean)).size;el('ward-day-events').textContent=current.reduce((n,p)=>n+p.events.filter(e=>e.date===today&&e.status!=='cancelled').length,0);
}
function applyState(next){state=next;options();if(!el('department-view').hidden)renderTimeline();}
async function mutate(body){requireReady();const result=await store.mutate(body);applyState(result.state);return result;}
async function mutateEvent(body){
 // Rebase only the event change this tab made, never an intervening patient edit.
 const before=getPatient(body.patientId)?.revision;
 const result=await mutate(body);
 const after=result.state.patients.find(p=>p.id===body.patientId)?.revision;
 if(activeId===body.patientId&&editorRevision===before&&after===before+1)editorRevision=after;
 return result;
}
function collectForms(){const extra={};document.querySelectorAll('[data-extra]').forEach(input=>{if(!globalReagents.has(input.id))extra[input.id]=input.value;});return {medications:rows.map(r=>({...r})),studies:studies.map(s=>({...s})),extra,viewStart,viewLength};}
const draftConflict='Карточка изменилась после открытия формы. Черновик не перезапишет её. Чтобы загрузить актуальную карточку, нажмите «Обновить» в отделении.';
const changedDraft=()=>sheetDraft&&activeId&&getActive()?.revision!==editorRevision;
const sheetDraftMessage=()=>changedDraft()?message(draftConflict,true):message('Черновик из шаблона · для записи нажмите «Сохранить формы»');
function formChanged(){if(loadingForms||!activeId)return;formSequence++;if(sheetDraft)return;message('Есть изменения · автосохранение…');clearTimeout(saveTimer);saveTimer=setTimeout(()=>flushForms().catch(e=>message(e.message,true)),800);}
async function flushForms(explicit=false){
 clearTimeout(saveTimer);if(saving)await saving;if(!activeId||savedSequence===formSequence||sheetDraft&&!explicit)return;
 const p=getActive();if(!p)throw new Error('Выбранный пациент больше не найден. Сохраните заполненную форму как нового пациента.');
 if(changedDraft())throw new Error(draftConflict);
 const id=activeId,sequence=formSequence,body={operation:'save-forms',id,expectedRevision:editorRevision,profile:profile(),forms:collectForms()};
 saving=mutate(body);try{const result=await saving;if(activeId===id){editorRevision=result.state.patients.find(patient=>patient.id===id).revision;savedSequence=sequence;if(sequence===formSequence){sheetDraft=false;dirty=false;message('Сохранено в patients.json');}else if(sheetDraft)sheetDraftMessage();}}catch(e){message('Не сохранено: '+e.message,true);throw e;}finally{saving=null;}
 if(activeId===id&&savedSequence!==formSequence&&!sheetDraft)return flushForms();
}
function fillEditor(p){
 loadingForms=true;
 try{
  const data=p?.profile||{...initialProfile,patient:'',birth:'',age:'',record:'',ward:'',diagnosis:'',allergy:'',doctor:'',address:'',workplace:'',profession:'',snils:'',doctorPhone:'',regime:'',diet:'',documentDate:today};
  for(const key of sharedIds)el(key).value=data[key]??'';OrganizationDefaults.refreshHints();
  viewStart=p?.forms.viewStart||p?.admission||today;viewLength=p?.forms.viewLength||14;el('view-start').value=viewStart;el('view-length').value=String(viewLength);
  counter=0;rows=(p?.forms.medications||[]).map(value=>Schedule.isBlank(value)?newBlankRow():({...newRow(),...value}));if(!rows.length)rows.push(newRow());
  studyCounter=0;studies=(p?.forms.studies||[]).map(value=>({...newStudy(),...value,initialAssigned:value.assigned}));if(!studies.length)studies.push(newStudy());
  document.querySelectorAll('[data-extra]').forEach(input=>{if(!globalReagents.has(input.id))input.value=p?.forms.extra[input.id]??'';});
  renderRows();renderStudies();updateShared();updateVkFields();refreshFieldHints();if(typeof updateLcarsPatient==='function')updateLcarsPatient();
  formSequence=savedSequence=0;editorRevision=p?.revision??null;sheetDraft=false;dirty=false;
 }finally{loadingForms=false;}
}
async function choosePatient(id,showForms=true){
 await flushForms();if(id&&!getPatient(id))throw new Error('Пациент не найден. Обновите базу.');
 if(sheetDraft&&id===activeId){if(showForms)returnToForms();return;}
 if((sheetDraft||!activeId&&dirty)&&!confirm('Текущая форма не сохранена в базе. Перейти к другому пациенту?')){options();return;}
 activeId=id;fillEditor(getActive());options();message(id?'Открыт пациент · изменения форм сохраняются автоматически':'Новая форма · сохраните её как пациента');if(showForms)returnToForms();
}
function returnToForms(){el('department-view').hidden=true;el('editor').hidden=false;el('result').hidden=true;delete document.body.dataset.appView;document.body.classList.remove('ward-focus-mode');el('ward-focus').setAttribute('aria-pressed','false');el('ward-focus').textContent='Фокус: таймлайн';el('show-department').setAttribute('aria-expanded','false');selectSheet(activeSheet);}
async function openDepartment(opener){await flushForms();wardOpener=opener;el('editor').hidden=true;el('result').hidden=true;el('department-view').hidden=false;document.body.dataset.appView='department';el('show-department').setAttribute('aria-expanded','true');renderTimeline();el('ward-heading-title').focus({preventScroll:true});window.scrollTo({top:0});}
async function refresh(){
 if(activeId&&savedSequence!==formSequence){try{await flushForms();}catch(e){if(!confirm('Не удалось сохранить текущие изменения. Обновление загрузит сохранённую карточку вместо текущих полей. Продолжить?'))return;}}
 loadError='';if(!ready){message('Загрузка базы пациентов…');if(!el('department-view').hidden)renderTimeline();}
 let result;try{result=await store.load();}catch(e){loadError=e.message||'Не удалось загрузить базу пациентов.';if(!el('department-view').hidden)renderTimeline();throw e;}
 ready=true;el('ward-status').dataset.loaded='true';applyState(result.state);
 if(changedDraft()&&confirm(draftConflict+' Отбросить текущий черновик и загрузить данные из базы?'))sheetDraft=false;
 if(activeId&&!sheetDraft){if(!getActive())activeId='';fillEditor(getActive());options();}
 if(sheetDraft)sheetDraftMessage();else message('База пациентов загружена · '+state.patients.length+' '+plural(state.patients.length,['карточка','карточки','карточек']));
}
function run(task){return Promise.resolve().then(task).catch(e=>message(e.message,true));}
function filteredPatients(){
 const q=el('ward-search').value.trim().toLocaleLowerCase('ru'),room=el('ward-filter').value,presence=el('ward-presence').value,last=Schedule.addDays(start,span-1);
 return state.patients.filter(p=>(room==='*'||p.profile.ward===room)&&(!q||[p.profile.patient,p.profile.record,p.profile.diagnosis,p.profile.doctor].join(' ').toLocaleLowerCase('ru').includes(q))&&(presence==='all'||presence==='current'&&M.present(p,today)||presence==='period'&&p.admission<=last&&(!p.discharge||p.discharge>=start))).sort((a,b)=>compare(a.profile.ward,b.profile.ward)||compare(a.profile.patient,b.profile.patient));
}
function eventChip(p,e){return '<button class="ward-event '+esc(e.status)+'" aria-label="'+esc([e.time||'Без времени',e.title,e.author].filter(Boolean).join(' '))+'" data-event="'+esc(e.id)+'" data-patient="'+esc(p.id)+'" data-kind="'+esc(e.kind)+'" title="'+esc([e.time,e.title,e.author,statusText[e.status]].filter(Boolean).join(' · '))+'"><span class="ward-event-time">'+esc(e.time||'Без времени')+'</span><strong>'+esc(e.title)+'</strong>'+(e.author?'<small>'+esc(e.author)+'</small>':'')+'</button>';}
function cells(p,kind,days){
 const author=el('ward-author').value.trim().toLocaleLowerCase('ru'),byDate=new Map();
 for(const e of p.events){if(e.kind!==kind||e.date<start||e.date>days.at(-1)||author&&!e.author.toLocaleLowerCase('ru').includes(author))continue;if(!byDate.has(e.date))byDate.set(e.date,[]);byDate.get(e.date).push(e);}
 return days.map(d=>{const entries=(byDate.get(d)||[]).sort((a,b)=>compare(a.time||'99:99',b.time||'99:99')||compare(a.createdAt,b.createdAt));const marker=kind==='diary'?(p.admission===d?'<span class="ward-admission">Поступление</span>':'')+(p.discharge===d?'<span class="ward-discharge">Выписка</span>':''):'';
 return '<td class="ward-cell '+(M.present(p,d)?'hospital-day ':'')+(d===today?'ward-current-day':'')+'" data-cell-patient="'+esc(p.id)+'" data-cell-date="'+d+'" data-cell-kind="'+kind+'">'+marker+entries.map(e=>eventChip(p,e)).join('')+'<button class="ward-add-event" data-add-patient="'+esc(p.id)+'" data-add-date="'+d+'" data-add-kind="'+kind+'" aria-label="Добавить: '+esc(M.kinds[kind])+', '+esc(p.profile.patient)+', '+dayText(d)+'">＋</button></td>';
 }).join('');
}
function renderTimeline(){
 const days=Schedule.days(start,span),list=filteredPatients(),groups=new Map();for(const p of list){const room=p.profile.ward;if(!groups.has(room))groups.set(room,[]);groups.get(room).push(p);}
 el('ward-period-label').textContent=dayText(start)+' — '+dayText(days.at(-1))+(ready?' · показано пациентов: '+list.length:'');
 el('ward-timeline').style.setProperty('--ward-day-width',({7:172,14:132,28:108,56:86})[span]+'px');
 el('ward-timeline-head').innerHTML='<tr><th class="ward-label-col">ПАЦИЕНТ / ДОРОЖКИ</th>'+days.map(d=>{const dt=new Date(d+'T12:00:00Z'),weekend=[0,6].includes(dt.getUTCDay());return '<th class="ward-day-head '+(weekend?'weekend ':'')+(d===today?'ward-current-day':'')+'"><strong>'+dayText(d)+'</strong><span>'+esc(dt.toLocaleDateString('ru-RU',{weekday:'short',timeZone:'UTC'}))+'</span>'+(d===today?'<small>СЕГОДНЯ</small>':'')+'</th>';}).join('')+'</tr>';
 let html='';for(const [room,patients] of groups){const folded=foldedWards.has(room);html+='<tr class="ward-room-row"><th colspan="'+(span+1)+'"><button data-room="'+esc(room)+'" aria-expanded="'+!folded+'">'+(folded?'▸':'▾')+' '+esc(room?'Палата '+room:'Без палаты')+'<span>'+patients.length+' '+plural(patients.length,['пациент','пациента','пациентов'])+'</span></button></th></tr>';if(folded)continue;
  for(const p of patients){const open=expandAll?!expanded.has(p.id):expanded.has(p.id),ongoing=M.present(p,today);html+='<tr class="ward-patient-row '+(p.id===activeId?'selected-patient':'')+'"><th class="ward-label-col"><div class="ward-patient-head"><button class="ward-fold" data-expand="'+esc(p.id)+'" aria-label="'+(open?'Свернуть':'Раскрыть')+' дорожки: '+esc(p.profile.patient)+'" aria-expanded="'+open+'">'+(open?'▾':'▸')+'</button><button class="ward-patient-name" data-patient-view="'+esc(p.id)+'">'+esc(p.profile.patient)+'</button></div><p>'+esc([p.profile.record?'№ '+p.profile.record:'',ongoing?'В отделении':p.discharge&&p.discharge<today?'Выписан':'Поступление '+dayText(p.admission)].filter(Boolean).join(' · '))+'</p><p class="ward-patient-diagnosis" title="'+esc(p.profile.diagnosis)+'">'+esc(p.profile.diagnosis||'Диагноз не указан')+'</p><span class="ward-track-kind" data-kind="diary">Дневники</span></th>'+cells(p,'diary',days)+'</tr>';
   if(open)for(const kind of Object.keys(M.kinds).filter(k=>k!=='diary'))html+='<tr class="ward-subtrack"><th class="ward-label-col"><span class="ward-track-kind" data-kind="'+kind+'">'+esc(M.kinds[kind])+'</span></th>'+cells(p,kind,days)+'</tr>';
  }
 }
 el('ward-timeline-body').innerHTML=html;el('ward-empty').hidden=!!list.length;el('ward-timeline-scroll').hidden=!list.length;
 const empty=el('ward-empty'), offline=location.protocol==='file:';
 empty.querySelector('h2').textContent=!ready?(loadError?'База пациентов недоступна':'Загрузка базы пациентов…'):state.patients.length?'Пациенты не найдены':'Пока нет пациентов';
 empty.querySelector('p').textContent=!ready?(loadError?(offline?loadError:loadError+' Нажмите «Повторить загрузку».'):'Список появится после загрузки базы.'):state.patients.length?'Измените поиск или фильтры.':'Добавьте пациента или импортируйте JSON-базу.';
 el('ward-empty-add').hidden=!ready;el('ward-empty-refresh').hidden=ready||!loadError||offline;
}
function close(id){el(id).close();}
async function patientEditor(id='',fromForms=false){
 await flushForms();requireReady();const old=getPatient(id),base=old?old.profile:fromForms?profile():{...initialProfile,patient:'',birth:'',age:'',record:'',ward:el('ward-filter').value==='*'?'':el('ward-filter').value,diagnosis:'',allergy:'',address:'',workplace:'',profession:'',snils:'',doctorPhone:'',regime:'',diet:'',documentDate:today};
 patientDraft={id,expectedRevision:old?.revision,profile:{...base},fromForms,forms:fromForms?collectForms():old?.forms||{}};
 for(const [key,input] of Object.entries(profileInputs))el(input).value=base[key]??'';
 el('pe-admission').value=old?.admission||today;el('pe-discharge').value=old?.discharge||'';el('pe-notes').value=old?.notes||'';
 el('patient-editor-title').textContent=id?'Редактировать пациента':fromForms?'Сохранить форму как нового пациента':'Новый пациент';el('patient-editor-error').textContent='';el('patient-editor-dialog').showModal();el('pe-name').focus();
}
function patientView(id){const p=getPatient(id);if(!p)return;viewPatientId=id;el('patient-view-title').textContent=p.profile.patient;const details=[['Палата',p.profile.ward||'Не указана'],['Медицинская карта',p.profile.record||'—'],['Дата рождения',p.profile.birth?dayText(p.profile.birth):'—'],['Госпитализация',dayText(p.admission)+' — '+(p.discharge?dayText(p.discharge):'продолжается')],['Отделение',p.profile.department||'—'],['Лечащий врач',p.profile.doctor||'—'],['Диагноз',p.profile.diagnosis||'—'],['Аллергия',p.profile.allergy||'—'],['Примечание',p.notes||'—'],['Записей на дорожках',String(p.events.length)]];el('patient-view-details').innerHTML=details.map(([label,value])=>'<dt>'+label+'</dt><dd>'+esc(value)+'</dd>').join('');el('patient-view-dialog').showModal();}
function eventEditor(patientId,kind='diary',date=today,eventId=''){
 requireReady();const p=getPatient(patientId);if(!p)return;const old=p.events.find(e=>e.id===eventId);eventDraft={patientId,id:eventId,expectedRevision:old?.revision,documentFields:{...(old?.document?.fields||{})}};
 el('event-editor-title').textContent=old?'Редактировать запись':'Новая запись';el('event-editor-patient').textContent=p.profile.patient+(p.profile.ward?' · палата '+p.profile.ward:'');el('ee-kind').value=old?.kind||kind;el('ee-status').value=old?.status||(date>today?'planned':'done');el('ee-date').value=old?.date||date;el('ee-time').value=old?.time||'';el('ee-title').value=old?.title||'';el('ee-author').value=old?.author||p.profile.doctor||'';el('ee-body').value=old?.body||'';el('ee-document-type').value=old?.document?.type||((old?.kind||kind)==='diary'?'diary':'plain');renderDocumentFields();EventTemplatesUI.reset();el('event-editor-error').textContent='';el('event-editor-dialog').showModal();el('ee-title').focus();
}
function captureDocumentFields(){el('ee-document-fields').querySelectorAll('[data-document-field]').forEach(input=>eventDraft.documentFields[input.dataset.documentField]=input.value);}
function renderDocumentFields(){const type=el('ee-document-type').value,keys=WardDocuments.GROUPS[type]||[];el('ee-document-details').hidden=!keys.length;el('ee-document-fields').innerHTML=keys.map(key=>'<label class="wide">'+esc(WardDocuments.FIELDS[key])+'<textarea data-document-field="'+key+'" rows="'+(['headDoctor','surgeon','admissionTime'].includes(key)?1:3)+'" maxlength="30000">'+esc(eventDraft.documentFields[key]||'')+'</textarea></label>').join('');el('ee-document-details').open=!!keys.length;}
el('ee-document-type').onchange=()=>{captureDocumentFields();renderDocumentFields();};
el('ee-kind').addEventListener('change',()=>{if(!eventDraft.id&&el('ee-document-type').value==='diary'&&el('ee-kind').value!=='diary'){captureDocumentFields();el('ee-document-type').value='plain';renderDocumentFields();}});
EventTemplatesUI.bind({read(){captureDocumentFields();return {kind:el('ee-kind').value,title:el('ee-title').value,body:el('ee-body').value,document:{type:el('ee-document-type').value,fields:{...eventDraft.documentFields}}};},apply(value){el('ee-kind').value=value.kind;el('ee-title').value=value.title;el('ee-body').value=value.body;el('ee-document-type').value=value.document.type;eventDraft.documentFields={...value.document.fields};renderDocumentFields();el('event-editor-error').textContent='';}});
function eventView(patientId,id){const p=getPatient(patientId),e=p?.events.find(x=>x.id===id);if(!e)return;viewPatientId=patientId;viewEventId=id;el('event-view-kind').textContent=M.kinds[e.kind]+' / '+statusText[e.status];el('event-view-kind').dataset.kind=e.kind;el('event-view-title').textContent=e.title;el('event-view-meta').textContent=[p.profile.patient,dayText(e.date),e.time,e.author].filter(Boolean).join(' · ');el('event-view-body').textContent=[e.body,...(WardDocuments.GROUPS[e.document?.type]||[]).filter(k=>e.document?.fields?.[k]).map(k=>WardDocuments.FIELDS[k]+': '+(k==='admissionTime'?WardDocuments.displayAdmissionTime(e.document.fields[k]):e.document.fields[k]))].filter(Boolean).join('\n\n')||'Описание не заполнено.';const updated=Schedule.formatLocalTimestamp(e.updatedAt);el('event-view-updated').textContent=updated?'Изменено: '+updated:'';el('event-view-dialog').showModal();}
async function submit(form,errorId,task){const buttons=form.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);el(errorId).textContent='';try{await task();}catch(e){el(errorId).textContent=e.message;}finally{buttons.forEach(b=>b.disabled=false);}}
el('patient-editor-form').onsubmit=e=>{e.preventDefault();submit(e.currentTarget,'patient-editor-error',async()=>{
 const draft=patientDraft;for(const [key,input] of Object.entries(profileInputs))draft.profile[key]=el(input).value;
 const patient={id:draft.id,profile:draft.profile,admission:el('pe-admission').value,discharge:el('pe-discharge').value,notes:el('pe-notes').value,forms:draft.forms};M.patient(patient);
 const result=await mutate({operation:'save-patient',patient,expectedRevision:draft.expectedRevision});close('patient-editor-dialog');
 if(draft.fromForms){activeId=result.patientId;fillEditor(getActive());options();returnToForms();}else if(activeId===draft.id&&!sheetDraft){fillEditor(getActive());}
 if(expandAll)expanded.delete(result.patientId);else expanded.add(result.patientId);renderTimeline();message('Пациент сохранён в patients.json');
 });};
el('event-editor-form').onsubmit=e=>{e.preventDefault();submit(e.currentTarget,'event-editor-error',async()=>{
 await flushForms();const value={id:eventDraft.id,kind:el('ee-kind').value,status:el('ee-status').value,date:el('ee-date').value,time:el('ee-time').value,title:el('ee-title').value,author:el('ee-author').value,body:el('ee-body').value,document:{type:el('ee-document-type').value,fields:eventDraft.documentFields}};captureDocumentFields();M.event(value);
 await mutateEvent({operation:'save-event',patientId:eventDraft.patientId,event:value,expectedRevision:eventDraft.expectedRevision});close('event-editor-dialog');message('Запись сохранена');
 });};
el('patient-view-edit').onclick=()=>{close('patient-view-dialog');run(()=>patientEditor(viewPatientId));};
el('patient-view-forms').onclick=()=>{close('patient-view-dialog');run(()=>choosePatient(viewPatientId));};
el('patient-view-event').onclick=()=>{close('patient-view-dialog');run(()=>eventEditor(viewPatientId));};
el('patient-view-delete').onclick=()=>run(async()=>{await flushForms();const p=getPatient(viewPatientId);if(!p||!confirm('Удалить пациента «'+p.profile.patient+'», все его формы и '+p.events.length+' записей таймлайна?'))return;await mutate({operation:'delete-patient',id:p.id,expectedRevision:p.revision});close('patient-view-dialog');if(activeId===p.id){activeId='';fillEditor(null);options();}message('Пациент удалён');});
el('event-view-pdf').onclick=()=>{const p=getPatient(viewPatientId),e=p?.events.find(e=>e.id===viewEventId);if(e)WardPdfUI.open({...p,profile:OrganizationDefaults.forProfile(p.profile)},e);};
el('event-view-edit').onclick=()=>{close('event-view-dialog');run(()=>eventEditor(viewPatientId,'diary',today,viewEventId));};
el('event-view-delete').onclick=()=>run(async()=>{await flushForms();const e=getPatient(viewPatientId)?.events.find(e=>e.id===viewEventId);if(!e||!confirm('Удалить запись «'+e.title+'»?'))return;await flushForms();await mutateEvent({operation:'delete-event',patientId:viewPatientId,id:e.id,expectedRevision:e.revision});close('event-view-dialog');message('Запись удалена');});
document.querySelectorAll('[data-patient-close]').forEach(b=>b.onclick=()=>close(b.dataset.patientClose));
el('ward-timeline-body').onclick=e=>run(()=>{
 const event=e.target.closest('[data-event]');if(event)return eventView(event.dataset.patient,event.dataset.event);
 const name=e.target.closest('[data-patient-view]');if(name)return patientView(name.dataset.patientView);
 const expand=e.target.closest('[data-expand]');if(expand){const id=expand.dataset.expand;expanded.has(id)?expanded.delete(id):expanded.add(id);return renderTimeline();}
 const room=e.target.closest('[data-room]');if(room){const w=room.dataset.room;foldedWards.has(w)?foldedWards.delete(w):foldedWards.add(w);return renderTimeline();}
 const add=e.target.closest('[data-add-patient]');if(add)return eventEditor(add.dataset.addPatient,add.dataset.addKind,add.dataset.addDate);
 const cell=e.target.closest('[data-cell-patient]');if(cell)return eventEditor(cell.dataset.cellPatient,cell.dataset.cellKind,cell.dataset.cellDate);
});
el('show-department').onclick=e=>{const opener=e.currentTarget;if(!el('department-view').hidden)return;return run(()=>openDepartment(opener));};
 el('ward-back').onclick=()=>{returnToForms();(wardOpener?.getClientRects().length?wardOpener:el('tab-'+activeSheet)).focus();};
el('ward-new-patient').onclick=el('ward-empty-add').onclick=()=>run(()=>patientEditor());el('patient-from-forms').onclick=()=>run(()=>patientEditor('',true));
el('patient-quick-event').onclick=()=>run(async()=>{await flushForms();if(!activeId)throw new Error('Сначала выберите пациента из базы или сохраните новую карточку.');eventEditor(activeId);});
el('patient-select').onchange=e=>{const id=e.target.value;choosePatient(id).catch(error=>{options();message(error.message,true);});};el('save-patient-forms').onclick=()=>run(async()=>{if(!activeId)return patientEditor('',true);if(savedSequence===formSequence)formSequence++;await flushForms(true);});el('ward-refresh').onclick=()=>run(refresh);
el('ward-empty-refresh').onclick=()=>run(async()=>{await refresh();if(ready&&!el('department-view').hidden&&document.activeElement===document.body)el('ward-heading-title').focus({preventScroll:true});});
for(const id of ['ward-search','ward-author'])el(id).addEventListener('input',renderTimeline);
for(const id of ['ward-filter','ward-presence'])el(id).onchange=renderTimeline;
el('ward-start').value=start;el('ward-start').onchange=e=>{if(Schedule.validDate(e.target.value)){start=e.target.value;renderTimeline();}};
el('ward-span').onchange=e=>{span=Number(e.target.value);renderTimeline();};
function movePeriod(n){start=Schedule.addDays(start,n*span);el('ward-start').value=start;renderTimeline();el('ward-timeline-scroll').scrollLeft=0;}
el('ward-focus').onclick=()=>{const on=document.body.classList.toggle('ward-focus-mode');el('ward-focus').setAttribute('aria-pressed',String(on));el('ward-focus').textContent=on?'Полный интерфейс':'Фокус: таймлайн';window.scrollTo({top:0});};
el('ward-prev').onclick=()=>movePeriod(-1);el('ward-next').onclick=()=>movePeriod(1);el('ward-today').onclick=()=>{start=Schedule.addDays(today,-2);el('ward-start').value=start;renderTimeline();el('ward-timeline-scroll').scrollLeft=0;};
el('ward-expand').onclick=()=>{expandAll=true;expanded.clear();foldedWards.clear();renderTimeline();};el('ward-collapse').onclick=()=>{expandAll=false;expanded.clear();renderTimeline();};
el('ward-timeline-scroll').addEventListener('wheel',e=>{if(e.shiftKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();el('ward-timeline-scroll').scrollLeft+=e.deltaY;}},{passive:false});
el('ward-export').onclick=()=>run(async()=>{await flushForms();requireReady();await store.load();applyState(store.snapshot());download(store.exportJSON(),'patients_'+today+'.json');message('Экспортирована вся база пациентов');});
el('ward-import').onclick=()=>{el('patient-import-file').value='';el('patient-import-file').click();};
el('patient-import-file').onchange=e=>run(async()=>{
 const file=e.target.files[0];if(!file)return;if(file.size>128*1024*1024)throw new Error('Файл базы пациентов должен быть не более 128 МБ.');await flushForms();requireReady();incoming=M.state(JSON.parse(await file.text()));const r=await store.load();applyState(r.state);importRevision=state.revision;
 const known=new Set(state.patients.map(p=>p.id)),matches=incoming.patients.filter(p=>known.has(p.id)).length;el('patient-import-summary').textContent='В файле: '+incoming.patients.length+' пациентов, '+incoming.patients.reduce((n,p)=>n+p.events.length,0)+' записей. Новых карточек: '+(incoming.patients.length-matches)+', совпадающих ID: '+matches+'.';el('patient-import-mode').value='add';el('patient-import-error').textContent='';el('patient-import-dialog').showModal();
});
el('patient-import-form').onsubmit=e=>{e.preventDefault();submit(e.currentTarget,'patient-import-error',async()=>{
 const mode=el('patient-import-mode').value;if(mode==='replace'&&!confirm('Заменить все '+state.patients.length+' карточек базой из файла? Перед заменой будет сохранена резервная копия.'))return;
 const r=await mutate({operation:'import',state:incoming,mode,expectedRevision:importRevision});close('patient-import-dialog');incoming=null;if(activeId&&!sheetDraft){if(!getActive())activeId='';fillEditor(getActive());options();}if(sheetDraft){sheetDraftMessage();return;}message(r.backup?'Импорт выполнен. Резервная копия: data/'+r.backup:'Импорт выполнен; совпадающие ID сохранены без изменений');
 });};
for(const type of ['input','change'])el('editor').addEventListener(type,e=>{if(e.target.closest('.patient-panel,[role="tabpanel"]')&&e.target.matches('input,textarea,select'))formChanged();});
el('editor').addEventListener('sheet-template-applied',()=>{sheetDraft=true;clearTimeout(saveTimer);formSequence++;sheetDraftMessage();});
el('editor').addEventListener('click',e=>{if(e.target.closest('#add,#add-blank-medication,#add-research,[data-delete],[data-delete-study]'))formChanged();});
window.addEventListener('beforeunload',e=>{if(activeId&&(savedSequence!==formSequence||saving)){e.preventDefault();e.returnValue='';}});
run(refresh);
})();
