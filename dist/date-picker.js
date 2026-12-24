(function(){
'use strict';
// Render text independently of the browser locale; existing code still reads and listens to the native controls.
const selector='input[type="date"],input[type="time"]',controls=new WeakMap();
const nativeValue=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
const dateText=value=>value.split('-').reverse().join('.');
function parseDate(value,allowISO=false){
 const match=/^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value);
 const date=match?`${match[3]}-${match[2]}-${match[1]}`:allowISO?value:'';
 return date.slice(0,4)!=='0000'&&Schedule.validDate(date)?date:null;
}
function parseTime(value){
 return /^([01]\d|2[0-3]):[0-5]\d$/.test(value)?value:null;
}
function formatTimeDraft(view,previous){
 const draft=view.value,separator=draft.indexOf(':');
 const [start,end]=[view.selectionStart,view.selectionEnd];
 let next=draft,mapCaret=position=>position;
 if(separator===-1){
  const split=Math.min(2,draft.length);
  next=draft.slice(0,split)+':'+draft.slice(split);
  mapCaret=position=>position>split?position+1:position;
 }else if(separator>2&&/^\d+$/.test(draft.slice(0,separator))){
  // A third digit typed directly before the colon goes into the minute side.
  next=draft.slice(0,2)+':'+draft.slice(2,separator)+draft.slice(separator+1);
  mapCaret=position=>position>2&&position<=separator?position+1:position;
 }else if(previous===':'&&/^:\d+$/.test(draft)){
  // The first digit starts the hours even if the empty field was clicked after the colon.
  const digits=draft.slice(1);
  const split=Math.min(2,digits.length);
  next=digits.slice(0,split)+':'+digits.slice(split);
  mapCaret=position=>position<=split+1?Math.max(0,position-1):position;
 }
 if(next!==draft){view.value=next;view.setSelectionRange(mapCaret(start),mapCaret(end));}
}
function protectTimeSeparator(event){
 const view=event.target,start=view.selectionStart,end=view.selectionEnd;
 if(event.inputType==='insertText'&&event.data===':'&&start===end){
  event.preventDefault();
  if(view.value[start]===':')view.setSelectionRange(start+1,start+1);
  return;
 }
 if(!event.inputType.startsWith('delete'))return;
 const back=event.inputType==='deleteContentBackward',forward=event.inputType==='deleteContentForward';
 if(start===end){
  if(back&&view.value[start-1]===':'){
   event.preventDefault();view.setSelectionRange(start-1,start-1);
  }else if(forward&&view.value[start]===':'){
   event.preventDefault();view.setSelectionRange(start+1,start+1);
  }
 }else if(view.value.slice(start,end)===':')event.preventDefault();
}
const constraintAttrs=['required','min','max','step','value'];
function mirrorAttr(from,to,key){if(from.hasAttribute(key))to.setAttribute(key,from.getAttribute(key));else to.removeAttribute(key);}

const dialog=document.createElement('dialog');dialog.className='date-picker-dialog';dialog.setAttribute('aria-labelledby','date-picker-title');
dialog.innerHTML='<div class="date-picker-heading"><h2 id="date-picker-title">Выберите дату</h2><button type="button" data-date-close aria-label="Закрыть календарь">×</button></div><div class="date-picker-nav"><button type="button" data-date-prev aria-label="Предыдущий месяц">‹</button><strong data-date-month aria-live="polite"></strong><button type="button" data-date-next aria-label="Следующий месяц">›</button></div><div class="date-picker-weekdays" aria-hidden="true">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>'<span>'+d+'</span>').join('')+'</div><div class="date-picker-days" role="group" aria-label="Дни месяца"></div><form class="date-picker-manual"><label>Дата (ДД.ММ.ГГГГ)<input type="text" data-date-manual placeholder="ДД.ММ.ГГГГ" autocomplete="off"></label><button type="submit">Применить</button></form><p class="date-picker-error" role="status"></p><div class="date-picker-footer"><button type="button" data-date-today>Сегодня</button><button type="button" data-date-clear>Очистить</button></div>';
document.body.appendChild(dialog);
let target=null,month='';
const find=s=>dialog.querySelector(s),localToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const makeDate=(y,m,d)=>{const v=new Date(0);v.setUTCFullYear(y,m,d);v.setUTCHours(12,0,0,0);return v;};
const iso=d=>String(d.getUTCFullYear()).padStart(4,'0')+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0');
const allowed=value=>target.control.allowed(value);
function render(focusDate){
 const [y,m]=month.split('-').map(Number),first=makeDate(y,m-1,1),offset=(first.getUTCDay()+6)%7,days=makeDate(y,m,0).getUTCDate();
 const title=first.toLocaleDateString('ru-RU',{month:'long',year:'numeric',timeZone:'UTC'}),today=localToday();
 find('[data-date-month]').textContent=title;
 find('.date-picker-days').innerHTML='<span class="date-picker-blank" aria-hidden="true"></span>'.repeat(offset)+Array.from({length:days},(_,i)=>{const date=month+'-'+String(i+1).padStart(2,'0'),selected=date===target.input.value;return '<button type="button" data-calendar-date="'+date+'" aria-label="'+dateText(date)+'" aria-pressed="'+selected+'"'+(date===today?' aria-current="date"':'')+(allowed(date)?'':' disabled')+'>'+String(i+1)+'</button>';}).join('');
 if(focusDate)find('[data-calendar-date="'+focusDate+'"]').focus();
}
function open(input){
 const control=controls.get(input);
 if(!control.editable()||dialog.open)return;
 target={input,control};
 const value=parseDate(input.value,true)||localToday();month=value.slice(0,7);
 find('[data-date-manual]').value=dateText(input.value);find('.date-picker-error').textContent='';
 render();dialog.showModal();
 const current=find('[data-calendar-date="'+value+'"]');if(current&&!current.disabled)current.focus();
}
function apply(value){
 if(!target.control.editable()||!allowed(value)){find('.date-picker-error').textContent='Проверьте дату и допустимый диапазон.';return;}
 dialog.close();target.control.applyDate(value);target.control.view.focus();
}
function shift(step){const [y,m]=month.split('-').map(Number);const d=makeDate(y,m-1+step,1);if(d.getUTCFullYear()<1||d.getUTCFullYear()>9999)return;month=iso(d).slice(0,7);render();}
find('[data-date-close]').onclick=()=>dialog.close();find('[data-date-prev]').onclick=()=>shift(-1);find('[data-date-next]').onclick=()=>shift(1);find('[data-date-today]').onclick=()=>apply(localToday());find('[data-date-clear]').onclick=()=>apply('');
find('.date-picker-days').onclick=e=>{const button=e.target.closest('[data-calendar-date]');if(button)apply(button.dataset.calendarDate);};
find('.date-picker-manual').onsubmit=e=>{e.preventDefault();const text=find('[data-date-manual]').value.trim();apply(text?parseDate(text,true):'');};
find('.date-picker-days').onkeydown=e=>{const button=e.target.closest('[data-calendar-date]');if(!button)return;const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(step===undefined)return;e.preventDefault();const [y,m,d]=button.dataset.calendarDate.split('-').map(Number),next=iso(makeDate(y,m-1,d+step));if(!allowed(next))return;month=next.slice(0,7);render(next);};
dialog.addEventListener('close',()=>{if(!dialog.open)target?.control.view.focus();});

let serial=0;
function bind(input){
 if(controls.has(input))return;
 const date=input.type==='date',format=date?'ДД.ММ.ГГГГ':'ЧЧ:ММ',formatValue=date?dateText:value=>value.slice(0,5)||':';
 const labels=Array.from(input.labels),label=labels.map(el=>el.textContent.trim()).join(' ');
 const name=input.getAttribute('aria-label')||label||(date?'Дата':'Время');
 const wrapper=document.createElement('span'),view=document.createElement('input'),error=document.createElement('span');
 wrapper.className=date?'date-picker-control':'time-entry-control';
 view.id='temporal-entry-'+(++serial);view.type='text';view.placeholder=format;view.autocomplete='off';view.spellcheck=false;
 view.className='temporal-entry';
 // Snapshot the label text before adding the calendar button and status to an implicit label.
 view.setAttribute('aria-label',name);mirrorAttr(input,view,'aria-labelledby');
 error.id=view.id+'-error';error.className='sr-only';error.setAttribute('role','status');
 view.setAttribute('aria-describedby',[input.getAttribute('aria-describedby'),error.id].filter(Boolean).join(' '));
 let button;
 wrapper.append(view);
 if(date){
  button=document.createElement('button');button.type='button';button.className='date-picker-open';button.textContent='▦';
  button.setAttribute('aria-label','Открыть календарь: '+name);button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>open(input);wrapper.append(button);
 }
 input.classList.add('temporal-value');input.tabIndex=-1;input.setAttribute('aria-hidden','true');
 for(const attr of ['aria-label','aria-labelledby','aria-describedby'])input.removeAttribute(attr);
 input.after(wrapper,error);
 for(const el of labels)el.htmlFor=view.id;

 // Use native constraint validation on a detached control without disturbing the committed value.
 const probe=document.createElement('input');probe.type=input.type;
 const editable=()=>input.isConnected&&!input.matches(':disabled')&&!input.readOnly;
 const allowed=value=>{
  if(value===null||(date&&value&&parseDate(value,true)!==value))return false;
  probe.value=value;
  return probe.value===value&&probe.validity.valid;
 };
 let lastChange=input.value;
 const fromView=()=>{const text=view.value.trim();return !text||(!date&&text===':')?'':date?parseDate(text):parseTime(text);};
 function validate(show,editing=show,value=fromView()){
  const invalid=!allowed(value),message=invalid?'Проверьте формат '+format+' и допустимый диапазон.':'';
  view.setCustomValidity(message);
  if(invalid&&editing){view.setAttribute('aria-invalid','true');view.title=message;}
  else{view.removeAttribute('aria-invalid');view.removeAttribute('title');}
  const feedback=show?message:'';
  if(error.textContent!==feedback)error.textContent=feedback;
  return !invalid;
 }
 function syncValue(){view.value=formatValue(input.value);lastChange=input.value;validate(false);}
 function syncAttrs(){
  for(const key of constraintAttrs)mirrorAttr(input,probe,key);
  for(const key of ['disabled','readonly','required','form'])mirrorAttr(input,view,key);
  const screen=input.classList.contains('screen-only');
  wrapper.classList.toggle('screen-only',screen);
  view.classList.toggle('form-relevant',input.classList.contains('form-relevant'));
  if(button)button.disabled=input.disabled||input.readOnly;
  validate(Boolean(error.textContent),view.hasAttribute('aria-invalid'));
 }
 function setValue(value){
  if(input.value===value)return;
  nativeValue.set.call(input,value);input.dispatchEvent(new Event('input',{bubbles:true}));
 }
 function notifyChange(){
  if(lastChange===input.value)return;
  lastChange=input.value;input.dispatchEvent(new Event('change',{bubbles:true}));
 }
 controls.set(input,{view,allowed,editable,syncAttrs,syncValue,applyDate(value){
  view.value=dateText(value);validate(false);setValue(value);notifyChange();
 }});
 syncAttrs();syncValue();
 Object.defineProperty(input,'value',{configurable:true,get(){return nativeValue.get.call(this);},set(value){nativeValue.set.call(this,value);syncValue();}});
 // Preserve handlers bound to the backing input and ensure the visible field is the one focused by validation.
 input.addEventListener('invalid',e=>{e.preventDefault();validate(true);});
 view.addEventListener('invalid',()=>validate(true));
 let previous='';
 if(!date)view.addEventListener('beforeinput',e=>{previous=view.value;protectTimeSeparator(e);});
 view.addEventListener('input',e=>{
  e.stopPropagation();
  if(!editable())return;
  if(!date)formatTimeDraft(view,previous);
  const value=fromView();
  if(validate(Boolean(error.textContent),true,value)&&date&&value)setValue(value);
 });
 function finish(){
  // A valid four-digit prefix may still be followed by an invalid fifth digit.
  const value=fromView();
  if(validate(true,true,value)){view.value=formatValue(value);setValue(value);}
  notifyChange();
 }
 view.addEventListener('change',e=>{e.stopPropagation();if(date&&editable())finish();});
 if(!date)view.addEventListener('blur',()=>{if(editable())finish();});
 view.addEventListener('keydown',e=>{
  if(date&&e.altKey&&e.key==='ArrowDown'){e.preventDefault();open(input);}
  else if(e.key==='Enter'&&editable()){finish();if(!view.validity.valid){e.preventDefault();view.reportValidity();}}
  else if(e.key==='Escape'&&view.hasAttribute('aria-invalid')){e.preventDefault();view.value=formatValue(input.value);validate(false);}
 });
}

function scan(node){
 if(node.matches?.(selector))bind(node);
 node.querySelectorAll?.(selector).forEach(bind);
}
scan(document.body);
new MutationObserver(records=>{
 for(const record of records){
  if(record.type==='childList')record.addedNodes.forEach(node=>{if(node.isConnected)scan(node);});
  else{
   const control=controls.get(record.target);
   if(control){control.syncAttrs();if(record.attributeName==='value')control.syncValue();}
  }
 }
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:[...constraintAttrs,'class','disabled','readonly','form']});
document.addEventListener('reset',e=>{
 const form=e.target;
 queueMicrotask(()=>{if(!e.defaultPrevented)Array.from(form.elements).forEach(input=>controls.get(input)?.syncValue());});
});
})();
