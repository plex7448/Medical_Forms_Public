"""Normalize the embedded appointment DOCX layout (development only)."""
from pathlib import Path
import json,re
from lxml import etree as E
path=Path(__file__).resolve().parents[1]/'dist/template-data.js'
data=json.loads(path.read_text().removeprefix('globalThis.DocxTemplate=').strip().removesuffix(';'))
ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
q=lambda s:'{'+ns['w']+'}'+s
doc=E.fromstring((data['prefix']+data['sheet']+data['suffix']).encode())
body=doc.find('w:body',ns)
for p in list(body.findall('w:p',ns)):
 text=''.join(p.xpath('.//w:t/text()',namespaces=ns))
 if '@@ALLERGY@@' not in text or '@@REGIME@@' not in text:continue
 label=text.split('@@ALLERGY@@')[0].strip()
 def paragraph(text,size):
  new=E.Element(q('p'));pr=E.SubElement(new,q('pPr'))
  E.SubElement(pr,q('keepNext'));E.SubElement(pr,q('keepLines'))
  spacing=E.SubElement(pr,q('spacing'));spacing.set(q('before'),'0');spacing.set(q('after'),'0');spacing.set(q('line'),'240');spacing.set(q('lineRule'),'auto')
  run=E.SubElement(new,q('r'));rpr=E.SubElement(run,q('rPr'))
  for key in ['sz','szCs']:E.SubElement(rpr,q(key)).set(q('val'),str(size))
  t=E.SubElement(run,q('t'));t.set('{http://www.w3.org/XML/1998/namespace}space','preserve');t.text=text
  return new
 index=body.index(p);body.remove(p)
 for offset,(text,size) in enumerate([(label,18),('@@ALLERGY@@',22),('Режим: @@REGIME@@       Диета: @@DIET@@',22)]):body.insert(index+offset,paragraph(text,size))
for t in body.xpath('.//w:t',namespaces=ns):
 if t.text in ['Дата отменены; подпись лечащего','Дата отмены; подпись лечащего']:t.text='Дата отмены; подпись лечащего врача'
# Preserve an entire HH:MM value even in the narrow final day column.
for cell in body.xpath('.//w:tc',namespaces=ns):
 if not any(re.search(r'@@TIME_\d+_\d+@@',text) for text in cell.xpath('.//w:t/text()',namespaces=ns)):continue
 pr=cell.find('w:tcPr',ns)
 if pr is None:pr=E.Element(q('tcPr'));cell.insert(0,pr)
 mar=pr.find('w:tcMar',ns)
 if mar is None:mar=E.SubElement(pr,q('tcMar'))
 for side in ['left','right']:
  node=mar.find('w:'+side,ns)
  if node is None:node=E.SubElement(mar,q(side))
  node.set(q('w'),'20');node.set(q('type'),'dxa')
 for r in cell.findall('.//w:r',ns):
  rp=r.find('w:rPr',ns)
  if rp is None:rp=E.Element(q('rPr'));r.insert(0,rp)
  for key in ['sz','szCs']:
   node=rp.find('w:'+key,ns)
   if node is None:node=E.SubElement(rp,q(key))
   node.set(q('val'),'16')
# Leave space for a multiline allergy and keep the signature row on the same page.
for table in body.findall('w:tbl',ns):
 # Redistribute the existing date-grid width so the last column can also hold DD.MM.YYYY.
 grid=table.findall('w:tblGrid/w:gridCol',ns)
 if len(grid)==17:
  day_grid=grid[3:]
  day_width,remainder=divmod(sum(int(col.get(q('w'))) for col in day_grid),len(day_grid))
  widths=[day_width+int(i<remainder) for i in range(len(day_grid))]
  for col,width in zip(day_grid,widths):col.set(q('w'),str(width))
  for row in table.findall('w:tr',ns):
   cells=row.findall('w:tc',ns)
   if len(cells)==len(grid):
    for cell,width in zip(cells[3:],widths):cell.find('w:tcPr/w:tcW',ns).set(q('w'),str(width))
 for cell in table.findall('.//w:tc',ns):
  cp=cell.find('w:tcPr',ns)
  if cp is None:cp=E.Element(q('tcPr'));cell.insert(0,cp)
  mar=cp.find('w:tcMar',ns)
  if mar is None:mar=E.SubElement(cp,q('tcMar'))
  is_date=any(re.fullmatch(r'@@DAY_\d+@@',text) for text in cell.xpath('.//w:t/text()',namespaces=ns))
  for side in ['top','bottom']+(['left','right'] if is_date else []):
   node=mar.find('w:'+side,ns)
   if node is None:node=E.SubElement(mar,q(side))
   node.set(q('w'),'0');node.set(q('type'),'dxa')
 for tr in table.findall('w:tr',ns):
  pr=tr.find('w:trPr',ns)
  if pr is None:pr=E.Element(q('trPr'));tr.insert(0,pr)
  if pr.find('w:cantSplit',ns) is None:E.SubElement(pr,q('cantSplit'))
  texts=''.join(tr.xpath('.//w:t/text()',namespaces=ns))
  if '@@MED_' in texts or 'контроль исполнения назначений' in texts:
   height=pr.find('w:trHeight',ns)
   if height is None:height=E.SubElement(pr,q('trHeight'))
   height.set(q('val'),'650' if 'контроль исполнения назначений' in texts else '430');height.set(q('hRule'),'atLeast')
  for p in tr.findall('.//w:p',ns):
   pp=p.find('w:pPr',ns)
   if pp is None:pp=E.Element(q('pPr'));p.insert(0,pp)
   spacing=pp.find('w:spacing',ns)
   if spacing is None:spacing=E.SubElement(pp,q('spacing'))
   for key,value in [('before','0'),('after','0'),('line','170'),('lineRule','exact')]:spacing.set(q(key),value)
   for r in p.findall('w:r',ns):
    rp=r.find('w:rPr',ns)
    if rp is None:rp=E.Element(q('rPr'));r.insert(0,rp)
    for key in ['sz','szCs']:
     node=rp.find('w:'+key,ns)
     if node is None:node=E.SubElement(rp,q(key))
     node.set(q('val'),'13' if re.search(r'@@DAY_\d+@@',texts) else '16')
data['sheet']=''.join(E.tostring(el,encoding='unicode') for el in body if el.tag!=q('sectPr'))
path.write_text('globalThis.DocxTemplate='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print('Appointment DOCX: separate allergy/regime/diet and complete cancellation heading.')
