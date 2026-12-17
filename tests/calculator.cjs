'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
for(const name of ['dist/index.html','medication-sheet.html']){
 const html=fs.readFileSync(path.join(root,name),'utf8');
 assert.match(html,/id="tab-calculator"[^>]*role="tab"/,'Calculator must have a native accessible tab: '+name);
 assert.match(html,/id="calculator-panel"[^>]*role="tabpanel"/);
 assert.match(html,/<iframe[^>]*sandbox="allow-scripts"[^>]*srcdoc="/,'Calculator must be isolated and embedded offline');
}
const app=fs.readFileSync(path.join(root,'dist/app.js'),'utf8');
assert.match(app,/const sheetKeys=\[[^\n]*'calculator'/);
assert.match(app,/calculator-mode/);
console.log('Calculator native tab / offline bundle regression: OK');
