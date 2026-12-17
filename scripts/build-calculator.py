"""Embed calculator offline, then rebuild the single-file application."""
from pathlib import Path
import html
import re

ROOT = Path(__file__).resolve().parents[1]
index = ROOT / 'dist/index.html'
source = (ROOT / 'calculator.html').read_text(encoding='utf-8')
frame = '<iframe id="calculator-frame" title="Калькулятор дней нетрудоспособности" sandbox="allow-scripts" srcdoc="' + html.escape(source, quote=True) + '"></iframe>'
page, count = re.subn(r'<!-- calculator:start -->.*?<!-- calculator:end -->', lambda _: '<!-- calculator:start -->' + frame + '<!-- calculator:end -->', index.read_text(encoding='utf-8'), flags=re.S)
assert count == 1, 'Calculator placeholder missing or duplicated'
index.write_text(page, encoding='utf-8')
page = re.sub(r'<link rel="stylesheet" href="([^"]+)"( id="[\w-]+")?>', lambda m: '<style' + (m[2] or '') + '>' + (ROOT / 'dist' / m[1]).read_text(encoding='utf-8') + '</style>', page)
page = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>' + (ROOT / 'dist' / m[1]).read_text(encoding='utf-8') + '</script>', page)
(ROOT / 'medication-sheet.html').write_text(page, encoding='utf-8')
print('Built dist/index.html and medication-sheet.html with embedded calculator')
