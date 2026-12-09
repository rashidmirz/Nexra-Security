const fs=require('fs'),ts=require('typescript'),vm=require('vm'),assert=require('node:assert/strict');
const sent=[];let fail=false;
const fakeProcess={env:{NODE_ENV:'production'}};
const exportsObject={};
const context={exports:exportsObject,require:name=>name==='nodemailer'?{createTransport:()=>({sendMail:async message=>{if(fail)throw Error('smtp unavailable');sent.push(message);return {accepted:[message.to]};},close(){}})}:require(name),process:fakeProcess,Response,Request,URL,URLSearchParams,Buffer,Date,Map,Set};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('app/api/newsletter/route.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true}}).outputText,context);
const consent='I agree to receive Nexra product news and cybersecurity updates.';
const req=(fields={},headers={})=>new Request('https://www.nexrasecurity.com/api/newsletter/',{method:'POST',headers:{origin:'https://www.nexrasecurity.com',accept:'application/json','content-type':'application/x-www-form-urlencoded',...headers},body:new URLSearchParams({email:'test@example.com',consent,...fields})});
(async()=>{
 for(const [request,code] of [[req({}, {origin:'https://evil.example'}),403],[req({email:'bad'}),400],[req({email:'test@example.com\r\nBcc:other@example.com'}),400],[req({consent:''}),400],[req({_honey:'bot'}),400],[req({email:'x'.repeat(3000)}),413],[req(),503]]) assert.equal((await exportsObject.POST(request)).status,code);
 fakeProcess.env.SMTP_PASSWORD='test-only-placeholder';
 assert.equal((await exportsObject.POST(req({to:'other@example.com'}))).status,200);
 assert.equal(sent.length,1);assert.equal(sent[0].to,'security@nexrasecurity.com');assert.equal(sent[0].from.address,'security@nexrasecurity.com');assert.match(sent[0].text,/Consent version/);
 fail=true;assert.equal((await exportsObject.POST(req())).status,502);fail=false;
 for(let i=0;i<3;i++)assert.equal((await exportsObject.POST(req())).status,200);
 assert.equal((await exportsObject.POST(req())).status,429);
 console.log('PASS: origin, email/header injection, consent, honeypot, body limit, missing secret, fixed recipient, SMTP failure and rate limiting. No emails sent.');
})().catch(e=>{console.error(e);process.exitCode=1});
