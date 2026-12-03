const {spawn} = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

module.exports = async function browserSession() {
  const browser = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--headless', '--disable-gpu', '--remote-debugging-pipe', '--no-first-run',
    '--user-data-dir=' + fs.mkdtempSync(path.join(os.tmpdir(), 'nexra-preview-')),
  ], {stdio:['ignore','ignore','ignore','pipe','pipe'], windowsHide:true});
  let buffer='', sequence=0;
  const pending=new Map();
  browser.stdio[4].on('data', chunk=>{
    buffer+=chunk;
    let end;
    while((end=buffer.indexOf('\0'))>=0) {
      const message=JSON.parse(buffer.slice(0,end)); buffer=buffer.slice(end+1);
      const request=pending.get(message.id);
      if(request) {
        clearTimeout(request.timeout); pending.delete(message.id);
        if(message.error) request.reject(new Error(message.error.message));
        else request.resolve(message.result);
      }
    }
  });
  const call=(method,params={},sessionId)=>new Promise((resolve,reject)=>{
    const id=++sequence;
    const timeout=setTimeout(()=>{pending.delete(id);reject(new Error('Browser timeout: '+method));},30000);
    pending.set(id,{resolve,reject,timeout});
    browser.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0');
  });
  const {targetId}=await call('Target.createTarget',{url:'about:blank'});
  const {sessionId}=await call('Target.attachToTarget',{targetId,flatten:true});
  const run=(method,params)=>call(method,params,sessionId);
  const evaluate=async expression=>{
    const result=await run('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result?.value;
  };
  const close=async()=>{await call('Browser.close').catch(()=>browser.kill());};
  return {run,evaluate,close};
};
