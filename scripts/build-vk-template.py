"""Build the sanitized VK template used by the browser (development only)."""
from pathlib import Path
from zipfile import ZipFile
import base64, json, sys
from docx import Document
from docx.shared import Mm, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

root=Path(__file__).resolve().parents[1]
target=Path(sys.argv[1]) if len(sys.argv)>1 else root/'vk-template.docx'
parts=[
 ('title','ПРЕДСТАВЛЕНИЕ НА ВРАЧЕБНУЮ КОМИССИЮ'),
 ('line','Дата: @@DOCUMENT_DATE@@ г.'),
 ('line','Ф.И.О. @@PATIENT@@  Дата рождения @@BIRTH@@ г.р.'),
 ('line','Домашний адрес: @@ADDRESS@@'),
 ('line','Место работы*: @@WORKPLACE@@  Профессия*: @@PROFESSION@@'),
 ('line','СНИЛС*: @@SNILS@@  № медицинской карты*: @@RECORD@@'),
 ('line','Отделение: @@DEPARTMENT@@  Всего дней нетрудоспособности: @@VK_DAYS@@'),
 ('line','В стационаре: с @@VK_HOSPITAL_FROM@@ по* @@VK_HOSPITAL_TO@@'),
 ('line','Освобождение от работы с: @@VK_LEAVE_START@@ г.'),
 ('line','Имеет первичный ЛН с @@VK_PRIMARY_FROM@@ (выданный амбулаторно, в другом ЛПУ: @@VK_PRIMARY_ISSUER@@)'),
 ('line','Дата ВК (если проводилась): @@VK_PREVIOUS_DATE@@'),
 ('line','Жалобы на момент направления на комиссию: @@VK_COMPLAINTS@@'),
 ('line','Объективные данные: @@VK_OBJECTIVE@@'),
 ('diagnosis','Диагноз (в соответствии с МКБ-10): @@DIAGNOSIS@@'),
 ('capacity','@@VK_CAPACITY@@'),
 ('heading','Разрешить выдачу ЛВН (нужное подчеркнуть):'),
 ('issue','- выдача ЛВН № @@ISSUE_NUMBER@@ с* @@ISSUE_FROM@@ по* @@ISSUE_TO@@ за время стационарного лечения и продление ЛВН с* @@OUTPATIENT_FROM@@ по* @@OUTPATIENT_TO@@ для продолжения амбулаторного лечения.'),
 ('prolong','- продление ЛВН № @@PROLONG_NUMBER@@ с* @@PROLONG_FROM@@ по* @@PROLONG_TO@@ для продолжения @@VK_TREATMENT_TEXT@@.'),
 ('duplicate','- выдача дубликата ЛВН № @@DUPLICATE_NUMBER@@ с @@DUPLICATE_FROM@@ по @@DUPLICATE_TO@@ взамен испорченного № @@VK_DAMAGED_NUMBER@@, техническая ошибка: @@VK_TECHNICAL_ERROR@@'),
 ('past','- выдача за прошедшие дни ЛВН № @@PAST_NUMBER@@ с @@PAST_FROM@@ по @@PAST_TO@@ на основании @@VK_BASIS@@'),
 ('prognosis','Трудовой прогноз (подчеркнуть): благоприятный, неблагоприятный, сомнительный.'),
 ('signature','Ф.И.О. лечащего врача: @@DOCTOR@@  телефон: @@DOCTOR_PHONE@@'),
]
d=Document();s=d.sections[0]
s.page_width=Mm(210);s.page_height=Mm(297)
s.top_margin=Mm(20);s.bottom_margin=Mm(20);s.left_margin=Mm(30);s.right_margin=Mm(15)
normal=d.styles['Normal'];normal.font.name='Times New Roman';normal.font.size=Pt(12)
normal.font.color.rgb=RGBColor(0,0,0)
normal.paragraph_format.space_after=Pt(5);normal.paragraph_format.line_spacing=1
title=d.styles['Title'];title.font.name='Calibri';title.font.size=Pt(12);title.font.color.rgb=RGBColor(0,0,0)
# The default document styles may contain a decorative heading rule.
for border in d.styles.element.xpath('.//w:pBdr'):
 border.getparent().remove(border)
for typ,text in parts:
 p=d.add_paragraph();p.paragraph_format.keep_together=True
 if typ=='title':p.style=title;p.paragraph_format.space_after=Pt(12);p.paragraph_format.keep_with_next=True
 if typ=='prognosis':
  p.add_run('Трудовой прогноз (подчеркнуть): ').bold=True
  for key,label,sep in [('FAVORABLE','благоприятный',', '),('UNFAVORABLE','неблагоприятный',', '),('DOUBTFUL','сомнительный','.')]:
   r=p.add_run(label);u=OxmlElement('w:u');u.set(qn('w:val'),'@@VK_PROGNOSIS_'+key+'_UNDERLINE@@');r._r.get_or_add_rPr().append(u);p.add_run(sep)
 else:
  r=p.add_run(text)
  if typ in ['heading','capacity']:r.bold=True
  if typ=='heading':p.paragraph_format.keep_with_next=True
  if typ in ['issue','prolong','duplicate','past']:
   u=OxmlElement('w:u');u.set(qn('w:val'),'@@VK_'+typ.upper()+'_UNDERLINE@@');r._r.get_or_add_rPr().append(u)
 if typ=='signature':p.paragraph_format.space_before=Pt(7)
d.core_properties.author='';d.core_properties.last_modified_by='';d.core_properties.title='Представление на врачебную комиссию'
target.parent.mkdir(parents=True,exist_ok=True);d.save(target)
with ZipFile(target) as z:
 data={'document':z.read('word/document.xml').decode(),'entries':[{'name':n,'data':base64.b64encode(z.read(n)).decode()} for n in z.namelist() if n!='word/document.xml'],'parts':parts}
(root/'dist/vk-template-data.js').write_text('globalThis.VkTemplate='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print('VK template prepared without sample patient data.')
