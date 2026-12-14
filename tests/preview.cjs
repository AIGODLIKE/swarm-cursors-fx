// Run with Node + Playwright: node tests/preview.cjs
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
const {mkdtempSync, writeFileSync, rmSync} = require('node:fs');
const {tmpdir} = require('node:os');
const {join} = require('node:path');
const {pathToFileURL} = require('node:url');
const script = join(__dirname, '../swarm-cursors-fx/scripts/preview.py');
const dir = mkdtempSync(join(tmpdir(), 'swarm-preview-'));
let counter=0;

function generate(args, invalid=false) {
  const out=join(dir, `${counter++}.html`);
  const result=spawnSync('python3', [script,...args,'--seed','42','--out',out], {encoding:'utf8'});
  assert.equal(result.status,invalid?2:0, result.stderr || args.join(' '));
  return pathToFileURL(out).href+'?paused';
}

async function run(browser) {
  const p=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
    const draw=CanvasRenderingContext2D.prototype.fillText;
    window.words=[];
    CanvasRenderingContext2D.prototype.fillText=function(...args){
      window.words.push(args[0]);return draw.apply(this,args);
    };
  });
  async function open(args, failure=false) {
    await p.goto(generate(args));
    await p.waitForFunction(()=>window.fxReady||!document.querySelector('#fail').hidden,null,{timeout:5000});
    const result=await p.evaluate(()=>({ready:!!window.fxReady,msg:document.querySelector('#fail').textContent,state:window.fxState}));
    assert.equal(result.ready,!failure,`${args.join(' ')} ${result.msg}`);
    if(failure)assert.match(result.msg, /controls outside|existing interface/);
    return result.state;
  }
  async function draw(t) {
    const result=await p.evaluate(t=>{
      const c=document.querySelector('canvas'),g=c.getContext('2d');
      window.words=[];window.drawAt(t);
      const rgb=(x,y)=>Array.from(g.getImageData(x,y,1,1).data).slice(0,3);
      return {words:window.words,center:rgb(c.width/2,c.height/2),side:rgb(c.width-10,c.height/2),
        toolbar:rgb(10,10),selected:rgb(1500,130),tool:rgb(10,125)};
    },t);
    assert.equal(result.words.filter(w=>w==='This is a video effect').length,1);
    return result;
  }
  async function fixture(kind) {
    const path=join(dir,kind+'.png');
    const png=await p.evaluate(kind=>{
      const c=document.createElement('canvas');c.width=960;c.height=540;
      const g=c.getContext('2d');
      g.fillStyle=kind==='screen'?'#222222':kind==='early'?'#ff0000':'#00dd99';g.fillRect(0,0,960,540);
      if(kind==='stripes') {
        for(let x=0;x<960;x+=16) {
          g.fillStyle=`hsl(${x*7} 85% 55%)`;g.fillRect(x,0,16,540);
        }
      }
      if(kind==='screen') {
        g.fillStyle='#00dd99';g.fillRect(0,40,800,460);
        g.fillStyle='#fff';g.font='16px sans-serif';
        g.fillText('File    Edit    View    Window    Help',32,25);
        g.fillText('Timeline    1    2    3    4    5    6',32,526);
        g.fillText('Layers   Properties',808,80);
      }
      return c.toDataURL().split(',')[1];
    },kind);
    writeFileSync(path,Buffer.from(png,'base64'));return path;
  }
  const image=await fixture('plain'),screen=await fixture('screen'),early=await fixture('early');
  const full=['--ui','full','--viewport','0,40,800,460'];
  for(const args of [[],['--ui','full'],['--ui','partial'],['--ui','unknown'],
    ['--ui','full','--viewport','0,0,960,540'],['--ui','partial','--viewport','0,0,970,40'],
    [...full,'--workspace','blender'],['--ui','none','--frame',screen],['--ui','none','--viewport','0,10,40,40']]) {
    generate([image,...args],true);
  }
  await open([image,...full,'--lang','en'],true);
  await open([screen,'--ui','none','--lang','en'],true);
  const stripes=await fixture('stripes');
  await open([stripes,'--ui','none']);
  await open([stripes,...full,'--lang','en'],true);
  await open([screen,image,...full,'--lang','en'],true);
  await open([screen,...full]);
  for(const t of [0,3,8]) {
    const frame=await draw(t);
    assert.deepEqual(frame.side,[34,34,34]);assert.deepEqual(frame.toolbar,[34,34,34]);
    if(t===8)assert.deepEqual(frame.center,[0,221,153]);
    else if(t===0)assert.notDeepEqual(frame.center,[0,221,153]);
  }
  const state=await open([screen,'--ui','partial','--viewport','0,40,800,460','--frame',screen,'--slot','0,40,800,460']);
  assert.equal(state.workspace,'reference');assert.deepEqual((await draw(8)).center,[0,221,153]);
  for(const [lang,word] of Object.entries({'zh-CN':'文件','zh-TW':'檔案',en:'File',ja:'ファイル',ko:'파일'})) {
    const state=await open([early,image,'--ui','none','--workspace','blender','--lang',lang]);
    assert.equal(state.workspace,'blender');
    const start=await draw(0);assert.ok(start.words.includes(word));
    assert.notDeepEqual(start.selected,(await draw(.4)).selected);
    assert.notDeepEqual(start.tool,(await draw(.75)).tool);
    assert.deepEqual((await draw(5)).center,[255,0,0]);
    assert.deepEqual((await draw(10)).center,[0,221,153]);
  }
  const studio=await open([image,'--ui','none']);assert.equal(studio.workspace,'studio');
  assert.ok(await p.evaluate(()=>{
    const c=document.querySelector('canvas');window.drawAt(4);const before=c.toDataURL();
    window.remix(43);window.drawAt(4);const other=c.toDataURL();
    window.remix(42);window.drawAt(4);return before!==other&&before===c.toDataURL();
  }));
  await p.setViewportSize({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  assert.deepEqual(errors,[]);
  console.log('Passed: input gates, workspace reuse, protected pixels, stage order, locales, seed and mobile layout');
}

(async()=>{
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||undefined});
  try {await run(browser)}finally{await browser.close();rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
