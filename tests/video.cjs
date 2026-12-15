// End-to-end movie tests. Requires the same Node/Chromium/FFmpeg setup as export.cjs.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {join}=require('node:path');
const {tmpdir}=require('node:os');
const {spawnSync}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const dir=fs.mkdtempSync(join(tmpdir(),'swarm-movie-'));
const scripts=join(__dirname,'../swarm-cursors-fx/scripts');
const ff=process.env.FFMPEG||'ffmpeg';
function run(program,args,invalid=false){
  const result=spawnSync(program,args,{cwd:dir,timeout:90000,maxBuffer:8*1024*1024});
  assert.equal(result.error,undefined);
  assert.equal(result.status===0,!invalid,result.stderr.toString());return result;
}
async function test(){
  run(ff,['-v','error','-f','lavfi','-i','testsrc2=size=480x270:duration=2:rate=24',
    '-c:v','libx264','-pix_fmt','yuv420p','plate.mp4']);
  const motion={version:1,end:1.7,paths:[{role:'paint',points:[
    [0,.12,.2],[.4,.21,.42,'pull'],[1.4,.83,.58,'snap'],[1.7,.9,.6]]}]};
  fs.writeFileSync(join(dir,'score.json'),JSON.stringify(motion));
  const make=(out,extra=[])=>run('python3',[join(scripts,'preview.py'),'plate.mp4',
    '--ui','none','--seconds','2','--seed','42','--lang','en','--out',out,...extra]);
  make('auto.html');make('direct.html',['--score','score.json']);
  make('silent.html',['--silent','--score','score.json']);
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||undefined});
  try {
    const p=await browser.newPage();
    for(const [name,count] of [['auto',12],['direct',1]]){
      await p.goto(pathToFileURL(join(dir,name+'.html')).href+'?paused');
      await p.waitForFunction(()=>window.fxReady||!document.querySelector('#fail').hidden);
      const result=await p.evaluate(async()=>{
        if(!window.fxReady)throw Error(document.querySelector('#fail').textContent);
        const canvas=document.querySelector('canvas');
        await renderAt(1);const n=fxState.cursors.length,first=canvas.toDataURL();
        await renderAt(1.95);const diff=first!==canvas.toDataURL();
        await renderAt(1);return [n,diff,first===canvas.toDataURL()];
      });
      assert.deepEqual(result,[count,true,true]);
    }
  } finally {await browser.close()}
  for(const name of ['direct','silent']){
    const args=[join(scripts,'export.cjs'),name+'.html',name+'.mp4','24'];
    run(process.execPath,args);run(process.execPath,args,true); // Never overwrite a movie.
    const probe=run(ff,['-hide_banner','-i',name+'.mp4','-f','null','-']).stderr.toString();
    assert.match(probe,/frame=\s*48\s/);
    if(name==='silent'){assert.doesNotMatch(probe,/Audio:/);continue}
    assert.match(probe,/Audio: aac.*48000 Hz, stereo/);
    const {stdout}=run(ff,['-v','error','-i',name+'.mp4','-vn','-f','s16le','-']);
    assert.ok(stdout.some(x=>x!==0));
  }
  console.log('Passed: moving plate, authored score, backward seeks, MP4, stereo AAC, silent export and no overwrite');
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
