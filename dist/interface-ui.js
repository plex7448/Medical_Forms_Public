'use strict';
function updateLcarsSection(sheet){
 const sections={medications:['01','Лист назначений','Препараты, дозировки и расписание приёмов'],research:['02','Назначения исследований','Исследования, вмешательства и даты выполнения'],consent:['03','ИДС на операцию','Информированное добровольное согласие'],blood:['04','Группа крови','Группа крови, резус-принадлежность и реагенты'],vk:['05','Врачебная комиссия','Представление на комиссию для работающего пациента'],calculator:['07','Калькулятор дней нетрудоспособности','Даты открытия и закрытия · оба дня включительно']};
 const [number,title,description]=sections[sheet];
 document.getElementById('lcars-section-title').textContent=title;
 document.getElementById('lcars-section-description').textContent=description;
 document.querySelector('.eyebrow').textContent='МЕДИЦИНСКИЕ ФОРМЫ';
}
updateLcarsSection(activeSheet);
const patientSummary=document.getElementById('lcars-patient-summary');
function updateLcarsPatient(){const name=document.getElementById('patient').value.trim();patientSummary.textContent=name||'Заполните один раз — используются во всех формах';}
document.getElementById('patient').addEventListener('input',updateLcarsPatient);
updateLcarsPatient();
document.querySelector('.sheet-tabs').setAttribute('aria-orientation','horizontal');
