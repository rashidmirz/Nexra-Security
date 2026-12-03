/* Export each topic's real vector animation as its own H.264 film. */
const fs = require("fs");
const path = require("path");
const {spawn, execFileSync} = require("child_process");
const {once} = require("events");
const {pathToFileURL} = require("url");
const browserSession = require("./browser_session.cjs");

const root=path.resolve(__dirname,"..");
const assets=path.join(root,"public/site/assets");
const topics=["home","platform","ai","automation","integrations","validation","enterprise","readiness","industries","benefits","compare","evidence"];
const requested=process.argv.slice(2);
const queue=requested.includes("all")?topics:requested.length?requested:["evidence"];
if(queue.some(topic=>!topics.includes(topic))) throw new Error("Unknown story topic");
const fps=24, seconds=24, width=1440, height=900;
const ffmpeg=execFileSync("python",["-c","import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"],{encoding:"utf8"}).trim();
const exportCss=`
html,body{width:1440px;height:900px;overflow:hidden;margin:0;background:#080808;scroll-behavior:auto!important}
.motion-demo{width:1440px;height:900px;border:0;box-shadow:none}
.motion-chrome{height:80px;padding-inline:40px}
.motion-chrome strong{font-size:22px}.motion-chrome>span{font-size:16px}
.motion-stage,.motion-scene{height:690px;min-height:690px}
.motion-scene{grid-template-columns:1.25fr 1fr;animation:none}
.motion-visual{height:690px;padding:20px 22px 40px}
.story-scene-count{left:35px;bottom:26px;font-size:14px}
.motion-narrative{padding:40px}.motion-narrative h3{font-size:43px!important}
.motion-narrative>p{font-size:24px;line-height:1.6}
.motion-narrative dt{font-size:16px}.motion-narrative dd{font-size:23px}
.motion-narrative dl{margin-top:30px;padding-top:25px}.motion-chapter-label{font-size:17px}
.motion-controls{height:127px;padding:22px 40px}.motion-tabs{width:100%;gap:14px}
.motion-tabs button{flex:1;font-size:21px;padding:12px 20px}.motion-tabs button>span{font-size:13px}
.motion-actions{display:none}.motion-tabs button:focus-visible{outline:none}
`;

async function render(browser,topic) {
  const {run,evaluate}=browser;
  const temporary=path.join(assets,topic+"-render.mp4");
  const source=topic==="evidence"?".video-source/evidence.html":"site/"+(topic==="home"?"index":topic)+".html";
  let encoder;
  try {
    await run("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false});
    await run("Page.navigate",{url:pathToFileURL(path.join(root,source)).href});
    await new Promise(resolve=>setTimeout(resolve,250));
    await evaluate("document.fonts.ready");
    await evaluate(`(() => {
      const demo=document.querySelector('[data-motion-demo]');
      document.body.replaceChildren(demo); document.body.className='';
      const style=document.createElement('style'); style.textContent=${JSON.stringify(exportCss)};
      document.head.appendChild(style); window.scrollTo(0,0);
      document.querySelector('[data-scene-tab]').click();
    })()`);
    encoder=spawn(ffmpeg,["-hide_banner","-loglevel","error","-y","-f","image2pipe","-vcodec","mjpeg","-r",String(fps),"-i","-","-an","-c:v","libx264","-preset","fast","-crf","18","-pix_fmt","yuv420p","-movflags","+faststart",temporary],{stdio:["pipe","ignore","pipe"],windowsHide:true});
    let encodingError="";
    encoder.stderr.on("data",chunk=>{encodingError+=chunk;});
    const encoded=once(encoder,"close");
    let chapter=-1;
    for(let frame=0;frame<fps*seconds;frame++) {
      const nextChapter=Math.floor(frame/(fps*6));
      if(nextChapter!==chapter) {
        chapter=nextChapter;
        await evaluate("document.querySelectorAll('[data-scene-tab]')["+chapter+"].click()");
        console.log(topic+": rendering chapter "+(chapter+1)+" / 4");
      }
      const ms=(frame%(fps*6))/fps*1000;
      await evaluate(`(() => {
        document.querySelector('.motion-demo').dataset.playing='true';
        document.querySelector('[data-motion-progress]').style.width='${frame/(fps*seconds)*100}%';
        document.getAnimations().forEach(a=>{a.pause();a.currentTime=${ms};});
      })()`);
      const {data}=await run("Page.captureScreenshot",{format:"jpeg",quality:95});
      if(frame===fps*2) {
        const poster=await run("Page.captureScreenshot",{format:"png"});
        fs.writeFileSync(path.join(assets,topic+"-poster.png"),Buffer.from(poster.data,"base64"));
      }
      if(!encoder.stdin.write(Buffer.from(data,"base64"))) await once(encoder.stdin,"drain");
    }
    encoder.stdin.end();
    const [code]=await encoded;
    if(code) throw new Error(encodingError||"Encoding failed");
    fs.renameSync(temporary,path.join(assets,topic+"-overview.mp4"));
    console.log(topic+": complete, 24 seconds / 1440 x 900 / 24 fps");
  } finally { if(encoder&&encoder.exitCode===null)encoder.kill(); }
}

async function worker(){
  const browser=await browserSession();
  try { while(queue.length) await render(browser,queue.shift()); }
  finally { await browser.close(); }
}
Promise.all(Array.from({length:Math.min(2,queue.length)},worker)).catch(error=>{console.error(error);process.exitCode=1;});
