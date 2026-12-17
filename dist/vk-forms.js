(function(root){
'use strict';
const S=root.Schedule, escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const date=s=>S.validDate(s)?s.slice(8)+'.'+s.slice(5,7)+'.'+s.slice(0,4):'';
const requests=['issue','prolong','duplicate','past'];
const dateKeys=['vkHospitalFrom','vkHospitalTo','vkLeaveStart','vkPrimaryFrom','vkPreviousDate'];
function values(p,f){const v=root.ExtraForms.fieldValues(p,f);
 for(const key of [...dateKeys,'vkRequestFrom','vkRequestTo','vkOutpatientFrom','vkOutpatientTo'])v[key.replace(/[A-Z]/g,c=>'_'+c).toUpperCase()]=date(f[key]);
 for(const choice of requests){const upper=choice.toUpperCase(),selected=f.vkRequest===choice;v['VK_'+upper+'_UNDERLINE']=selected?'single':'none';for(const k of ['NUMBER','FROM','TO'])v[upper+'_'+k]=selected?(k==='NUMBER'?f.vkLNNumber||'':k==='FROM'?date(choice==='issue'?f.vkHospitalFrom:f.vkRequestFrom):date(choice==='issue'?f.vkHospitalTo:f.vkRequestTo)):'';}
 v.OUTPATIENT_FROM=f.vkRequest==='issue'?date(f.vkOutpatientFrom):'';v.OUTPATIENT_TO=f.vkRequest==='issue'?date(f.vkOutpatientTo):'';
 v.VK_TREATMENT_TEXT=f.vkRequest==='prolong'?({inpatient:'стационарного лечения',outpatient:'амбулаторного долечивания'}[f.vkTreatment]||'стационарного лечения / амбулаторного долечивания'):'стационарного лечения / амбулаторного долечивания';
 for(const key of ['VK_DAMAGED_NUMBER','VK_TECHNICAL_ERROR'])if(f.vkRequest!=='duplicate')v[key]='';if(f.vkRequest!=='past')v.VK_BASIS='';
 for(const key of ['favorable','unfavorable','doubtful'])v['VK_PROGNOSIS_'+key.toUpperCase()+'_UNDERLINE']=f.vkPrognosis===key?'single':'none';
 return v;
}
function filled(text,v){return text.replace(/@@([A-Z0-9_]+)@@/g,(_,key)=>v[key]===undefined||v[key]===''?'________________':String(v[key]));}
function renderForm(p,f){const v=values(p,f);return '<section class="official-page portrait-page vk-page"><div class="official-page-content">'+root.VkTemplate.parts.map(([type,text])=>{if(type==='prognosis')return '<p class="vk-prognosis"><b>Трудовой прогноз (подчеркнуть): </b>'+[['favorable','благоприятный'],['unfavorable','неблагоприятный'],['doubtful','сомнительный']].map(([key,label])=>'<span class="'+(f.vkPrognosis===key?'vk-selected':'')+'">'+label+'</span>').join(', ')+'.</p>';return '<p class="vk-'+type+(requests.includes(type)&&f.vkRequest===type?' vk-selected':'')+'">'+escape(filled(text,v)).replace(/\r?\n/g,'<br>')+'</p>';}).join('')+'</div></section>';}
function validate(p,f){if(!requests.includes(f.vkRequest))return 'Выберите обращение к врачебной комиссии.';const activeDates=[...dateKeys,...(f.vkRequest==='issue'?['vkOutpatientFrom','vkOutpatientTo']:['vkRequestFrom','vkRequestTo'])];if(activeDates.some(k=>f[k]&&!S.validDate(f[k])))return 'Проверьте даты в форме ВК.';for(const [from,to]of [['vkHospitalFrom','vkHospitalTo'],...(f.vkRequest==='issue'?[['vkOutpatientFrom','vkOutpatientTo']]:[['vkRequestFrom','vkRequestTo']])]){if(Boolean(f[from])!==Boolean(f[to]))return 'Укажите обе даты периода в форме ВК.';if(f[from]&&f[to]<f[from])return 'Конец периода в форме ВК не может быть раньше начала.';}if(f.vkDays!==''&&f.vkDays!==undefined&&(!Number.isInteger(Number(f.vkDays))||Number(f.vkDays)<0||Number(f.vkDays)>36500))return 'Проверьте число дней нетрудоспособности.';if(f.vkRequest==='prolong'&&!['inpatient','outpatient'].includes(f.vkTreatment))return 'Выберите вид лечения для продления ЛВН.';return '';}
function generateDocx(p,f){const error=validate(p,f);if(error)throw new Error(error);const t=root.VkTemplate,v=values(p,f),document=t.document.replace(/@@([A-Z0-9_]+)@@/g,(_,key)=>escape(filled('@@'+key+'@@',v)).replace(/\r?\n/g,'</w:t><w:br/><w:t xml:space="preserve">'));const entries=t.entries.map(e=>({name:e.name,data:Uint8Array.from(atob(e.data),c=>c.charCodeAt(0))}));entries.push({name:'word/document.xml',data:new TextEncoder().encode(document)});return root.FormExport.zip(entries);}
root.VkForms={values,renderForm,validate,generateDocx};if(typeof module!=='undefined')module.exports=root.VkForms;
})(globalThis);
