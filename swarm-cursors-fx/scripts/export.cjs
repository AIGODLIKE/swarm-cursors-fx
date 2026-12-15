// Render a locally generated player, never an arbitrary third-party page.
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const {chromium} = require('playwright');

async function render(input, output, fps) {
  if (!input || !output || !/\.html$/i.test(input) || !/\.mp4$/i.test(output) ||
      !Number.isInteger(fps) || fps < 1 || fps > 120) {
    throw Error('Usage: node scripts/export.cjs preview.html output.mp4 [fps=24]');
  }
  if (fs.existsSync(output)) throw Error('Choose a new output path.');
  const dir=fs.mkdtempSync(path.join(path.dirname(output),'.swarm-'));
  const audio=path.join(dir,'mix.pcm'),video=path.join(dir,'movie.mp4');
  let browser,encoder;
  try {
    browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||undefined});
    const page=await browser.newPage();
    const url=pathToFileURL(input).href+'?paused';
    await page.route('**/*',r=>r.request().url()===url?r.continue():r.abort());
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url,{timeout:90000});
    await page.waitForFunction(()=>window.fxReady||!document.querySelector('#fail')?.hidden,null,{timeout:90000});
    const {seconds,sound}=await page.evaluate(()=>{
      if(!window.fxReady)throw Error(document.querySelector('#fail')?.textContent||'Not a swarm preview');
      return window.fxState;
    });
    const args=['-hide_banner','-loglevel','error','-n','-f','image2pipe','-framerate',String(fps),'-i','pipe:0'];
    if(sound){
      let peak=0;
      for(let i=0;i<Math.ceil(seconds);i++){
        const pcm=Buffer.from(await page.evaluate(i=>window.fxPCM(i),i),'base64');
        for(let j=0;j<pcm.length;j+=2)peak=Math.max(peak,Math.abs(pcm.readInt16LE(j)));
        fs.appendFileSync(audio,pcm);
      }
      if(peak<32)throw Error('Empty or silent soundtrack');
      args.push('-f','s16le','-ar','48000','-ac','2','-i',audio,'-c:a','aac','-b:a','224k');
    }
    args.push('-c:v','libx264','-preset','fast','-crf','16','-vf',
      'pad=ceil(iw/2)*2:ceil(ih/2)*2,scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
      '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',video);
    encoder=spawn(process.env.FFMPEG||'ffmpeg',args,{stdio:['pipe','ignore','inherit']});
    const done=once(encoder,'close').catch(e=>{errors.push(e.message);return [-1]});
    encoder.stdin.on('error',e=>errors.push(e.message));
    const total=Math.max(1,Math.round(seconds*fps));
    for(let i=0;i<total;i++){
      const frame=await page.evaluate(async t=>{
        await window.renderAt(t);
        return document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1];
      },i/fps);
      if(errors.length||encoder.exitCode!==null)throw Error(errors.join('; ')||'FFmpeg exited early');
      await new Promise((resolve,reject)=>encoder.stdin.write(Buffer.from(frame,'base64'),e=>e?reject(e):resolve()));
      if((i+1)%(fps*5)===0)console.log(`${i+1}/${total}`);
    }
    encoder.stdin.end();
    if((await done)[0]!==0||errors.length)throw Error(errors.join('; ')||'FFmpeg failed');
    fs.copyFileSync(video,output,fs.constants.COPYFILE_EXCL);
    console.log(`${output}: ${total} frames at ${fps} fps, ${sound?'48 kHz stereo':'silent'}`);
  } finally {
    if(encoder?.exitCode===null)encoder.kill();
    await browser?.close();
    fs.rmSync(dir,{recursive:true,force:true});
  }
}
render(process.argv[2],process.argv[3],Number(process.argv[4]??24))
  .catch(e=>{console.error(e.message);process.exitCode=1});
