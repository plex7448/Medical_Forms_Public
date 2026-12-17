(function(root){
'use strict';
const T=EventTemplates,D=WardDocuments,M=PatientModel,el=id=>document.getElementById(id),store=T.createStore(),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state=T.empty(),category='*',selected='',editor=null,categoryEditor=null,context=null,ready=false,busy=false;
const compare=(a,b)=>a.localeCompare(b,'ru',{numeric:true,sensitivity:'base'}),find=()=>state.templates.find(t=>t.id===selected),getCategory=()=>state.categories.find(c=>c.id===category);
const error=(id,e)=>el(id).textContent=e?.message||e||'';
function categoryOptions(skip=new Set()){return '<option value="">Без категории</option>'+[...state.categories].sort((a,b)=>compare(T.categoryPath(state,a.id),T.categoryPath(state,b.id))).filter(c=>!skip.has(c.id)).map(c=>'<option value="'+esc(c.id)+'">'+esc(T.categoryPath(state,c.id))+'</option>').join('');}
function content(t){return [t.title,t.body,...(D.GROUPS[t.document?.type]||[]).filter(k=>t.document.fields[k]).map(k=>D.FIELDS[k]+': '+t.document.fields[k])].filter(Boolean).join('\n\n');}
function render(){
 if(category!=='*'&&category&&!getCategory())category='*';
 const counts=id=>{const ids=id?T.descendants(state,id):new Set(['']);return state.templates.filter(t=>ids.has(t.categoryId)).length;};
 let html='<button type="button" data-rt-category="*" aria-pressed="'+(category==='*')+'">Все шаблоны <span>'+state.templates.length+'</span></button><button type="button" data-rt-category="" aria-pressed="'+(category==='')+'">Без категории <span>'+counts('')+'</span></button>';
 function branch(parent,depth){for(const c of state.categories.filter(c=>c.parentId===parent).sort((a,b)=>compare(a.name,b.name))){html+='<button type="button" data-rt-category="'+esc(c.id)+'" aria-pressed="'+(category===c.id)+'" style="--category-depth:'+depth+'"><span>'+esc(c.name)+'</span><small>'+counts(c.id)+'</small></button>';branch(c.id,depth+1);}}branch('',0);el('rt-categories').innerHTML=html;
 const hasCategory=!!getCategory();for(const id of ['rt-add-child','rt-edit-category','rt-delete-category'])el(id).disabled=!hasCategory||busy;
 const q=el('rt-search').value.trim().toLocaleLowerCase('ru'),kind=el('rt-kind-filter').value,ids=category==='*'?null:category?T.descendants(state,category):new Set(['']);
 const list=state.templates.filter(t=>(!ids||ids.has(t.categoryId))&&(kind==='*'||t.kind===kind)&&(!q||[t.name,t.title,t.body,...Object.values(t.document.fields)].join(' ').toLocaleLowerCase('ru').includes(q))).sort((a,b)=>compare(a.name,b.name));
 if(!list.some(t=>t.id===selected))selected=list[0]?.id||'';
 el('rt-items').innerHTML=list.length?list.map(t=>'<button type="button" class="record-template-item" data-rt-template="'+esc(t.id)+'" aria-pressed="'+(selected===t.id)+'"><strong>'+esc(t.name)+'</strong><small>'+esc(T.categoryPath(state,t.categoryId)||'Без категории')+' · '+esc(D.TYPES[t.document.type])+'</small></button>').join(''):'<p class="utility-note">'+(state.templates.length?'Подходящих шаблонов нет.':'Справочник пуст. Сохраните текущую запись как шаблон или создайте новый.')+'</p>';
 const t=find();el('rt-preview-title').textContent=t?.name||'Выберите шаблон';el('rt-preview-meta').textContent=t?[T.categoryPath(state,t.categoryId)||'Без категории',M.kinds[t.kind],D.TYPES[t.document.type]].join(' · '):'';el('rt-preview-body').textContent=t?content(t)||'Текст не заполнен.':'';
 for(const id of ['rt-insert','rt-edit','rt-delete'])el(id).disabled=!t||busy;el('rt-insert-mode').disabled=!t||busy;
 el('rt-status').textContent=ready?'Шаблонов: '+state.templates.length+' · категорий: '+state.categories.length+' · локальный JSON':'Справочник загружается…';
}
async function load(){const r=await store.load();state=r.state;ready=true;render();}
async function run(task){if(busy)return;busy=true;error('rt-library-error','');render();try{await task();}catch(e){error('rt-library-error',e);}finally{busy=false;render();}}
async function mutate(body){const r=await store.mutate(body);state=r.state;ready=true;return r;}
async function openLibrary(){el('rt-library-error').textContent='';el('record-template-library').showModal();await run(load);}
function captureFields(){el('rt-fields').querySelectorAll('[data-rt-field]').forEach(input=>editor.document.fields[input.dataset.rtField]=input.value);}
function renderFields(){const type=el('rt-document-type').value,keys=(D.GROUPS[type]||[]).filter(k=>k!=='admissionTime');el('rt-fields-details').hidden=!keys.length;el('rt-fields-details').open=!!keys.length;el('rt-fields').innerHTML=keys.map(k=>'<label class="wide">'+esc(D.FIELDS[k])+'<textarea data-rt-field="'+k+'" rows="2" maxlength="30000">'+esc(editor.document.fields[k]||'')+'</textarea></label>').join('');}
async function openEditor(t,fromRecord=false){
 try{await load();const value=t?T.template(t):fromRecord?context.read():{kind:'diary',title:'',body:'',document:{type:'diary',fields:{}}};
  editor={id:t?.id||'',expectedRevision:t?.revision,name:t?.name||value.title||'',categoryId:t?.categoryId||(getCategory()?category:''),kind:value.kind,title:value.title,body:value.body,document:JSON.parse(JSON.stringify(value.document))};delete editor.document.fields.admissionTime;
  el('record-template-editor-title').textContent=t?'Редактировать шаблон':fromRecord?'Сохранить запись как шаблон':'Новый шаблон';el('rt-name').value=editor.name;el('rt-category').innerHTML=categoryOptions();el('rt-category').value=editor.categoryId;el('rt-kind').value=editor.kind;el('rt-document-type').value=editor.document.type;el('rt-title').value=editor.title;el('rt-body').value=editor.body;renderFields();error('rt-editor-error','');el('record-template-editor').showModal();el('rt-name').focus();
 }catch(e){error(el('record-template-library').open?'rt-library-error':'event-editor-error',e);}
}
function openCategory(id='',parentId=''){
 const c=state.categories.find(c=>c.id===id);categoryEditor={id,expectedRevision:c?.revision,returnToTemplate:el('record-template-editor').open};el('record-category-editor-title').textContent=c?'Изменить категорию':'Новая категория';el('rc-name').value=c?.name||'';const skip=c?T.descendants(state,c.id):new Set();el('rc-parent').innerHTML=categoryOptions(skip).replace('Без категории','Верхний уровень');el('rc-parent').value=c?.parentId||parentId;error('rc-editor-error','');el('record-category-editor').showModal();el('rc-name').focus();
}
async function submit(form,errorId,task){const buttons=form.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);error(errorId,'');try{await task();}catch(e){error(errorId,e);}finally{buttons.forEach(b=>b.disabled=false);render();}}
el('rt-editor-form').onsubmit=e=>{e.preventDefault();submit(e.currentTarget,'rt-editor-error',async()=>{captureFields();const template={id:editor.id,name:el('rt-name').value,categoryId:el('rt-category').value,kind:el('rt-kind').value,title:el('rt-title').value,body:el('rt-body').value,document:{type:el('rt-document-type').value,fields:editor.document.fields}};T.template(template);const r=await mutate({operation:'save-template',template,expectedRevision:editor.expectedRevision});selected=r.templateId;category=template.categoryId;el('rt-search').value='';el('rt-kind-filter').value='*';el('record-template-editor').close();el('event-editor-error').textContent='';el('ee-template-feedback').textContent='Шаблон сохранён в локальный справочник.';});};
el('rc-editor-form').onsubmit=e=>{e.preventDefault();submit(e.currentTarget,'rc-editor-error',async()=>{const r=await mutate({operation:'save-category',category:{id:categoryEditor.id,name:el('rc-name').value,parentId:el('rc-parent').value},expectedRevision:categoryEditor.expectedRevision});category=r.categoryId;if(categoryEditor.returnToTemplate){el('rt-category').innerHTML=categoryOptions();el('rt-category').value=r.categoryId;}el('record-category-editor').close();});};
el('rt-document-type').onchange=()=>{captureFields();editor.document.type=el('rt-document-type').value;renderFields();};
el('rt-categories').onclick=e=>{const b=e.target.closest('[data-rt-category]');if(b){category=b.dataset.rtCategory;render();}};
el('rt-items').onclick=e=>{const b=e.target.closest('[data-rt-template]');if(b){selected=b.dataset.rtTemplate;render();}};
el('rt-search').oninput=el('rt-kind-filter').onchange=render;
el('rt-refresh').onclick=()=>run(load);el('rt-new').onclick=()=>openEditor(null);el('rt-edit').onclick=()=>{const t=find();if(t)openEditor(t);};
el('rt-editor-add-category').onclick=()=>openCategory('',el('rt-category').value);el('rt-add-category').onclick=()=>openCategory();el('rt-add-child').onclick=()=>{if(getCategory())openCategory('',category);};el('rt-edit-category').onclick=()=>{if(getCategory())openCategory(category);};
el('rt-delete-category').onclick=()=>run(async()=>{const c=getCategory();if(!c)return;if(!confirm('Удалить пустую категорию «'+c.name+'»?'))return;await mutate({operation:'delete-category',id:c.id,expectedRevision:c.revision});category=c.parentId||'*';});
el('rt-delete').onclick=()=>run(async()=>{const t=find();if(!t||!confirm('Удалить шаблон «'+t.name+'» из справочника? Сохранённые записи пациентов останутся.'))return;await mutate({operation:'delete-template',id:t.id,expectedRevision:t.revision});selected='';});
el('rt-insert').onclick=()=>{error('rt-library-error','');try{const t=find();if(!t||!context)return;const current=context.read(),mode=el('rt-insert-mode').value;
 if(mode==='replace'&&(current.title.trim()||current.body.trim()||Object.values(current.document.fields).some(v=>v.trim()))&&!confirm('Заменить название, дорожку, текст и разделы текущей записи шаблоном «'+t.name+'»? Дата, время, автор и статус сохранятся.'))return;
 context.apply(T.apply(current,t,mode));el('record-template-library').close();el('ee-template-feedback').textContent='Вставлен шаблон «'+t.name+'». Проверьте текст и сохраните запись.';
 }catch(e){error('rt-library-error',e);}};
document.querySelectorAll('[data-template-close]').forEach(b=>b.onclick=()=>el(b.dataset.templateClose).close());
root.EventTemplatesUI={bind(callbacks){context=callbacks;el('ee-open-templates').onclick=openLibrary;el('ee-save-template').onclick=()=>openEditor(null,true);},reset(){el('ee-template-feedback').textContent='';}};
load().catch(()=>{});
})(window);
