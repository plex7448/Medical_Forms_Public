'use strict';
// The batch file stays ASCII. UTF-8 diagnostics and logging live here.
const fs=require('node:fs'),path=require('node:path'),util=require('node:util');
const logPath=path.join(__dirname,'startup.log');
let logAvailable=true;
function record(message){
 if(!logAvailable)return;
 try{fs.appendFileSync(logPath,message+'\r\n','utf8');}
 catch(e){logAvailable=false;process.stderr.write('Cannot write startup.log: '+e.message+'\n');}
}
for(const method of ['log','error','warn']){
 const original=console[method].bind(console);
 console[method]=(...args)=>{record(util.format(...args));original(...args);};
}
record('\n=== '+new Date().toISOString()+' ===');
record('Runtime: '+process.version+'; '+process.platform+'/'+process.arch);
record('Project: '+__dirname);
process.on('uncaughtException',e=>{console.error(e.stack||e.message);process.exitCode=1;process.exit(1);});
process.on('unhandledRejection',e=>{console.error(e?.stack||String(e));process.exitCode=1;process.exit(1);});
require('./update-supervisor.cjs').supervise().then(code=>{process.exitCode=code;}).catch(e=>{console.error(e.message);if(e.cause)console.error(e.cause.message);process.exitCode=1;});
