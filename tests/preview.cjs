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
  // Worker budgets are independent from role names and the optional UI lane.
  for(const [preset,n] of Object.entries({minimal:7,classic:12,dense:18,chaos:32})){
    const s=await open([image,'--ui','none','--density',preset]);assert.equal(s.count,n);
    const counts=await p.evaluate(()=>[0,4,8].map(t=>{drawAt(t);return fxState.cursors.length}));
    assert.deepEqual(counts,[1,n,0]);
  }
  const score=join(dir,'score.json');
  const directed={version:1,end:6,beats:[0,1.3,5],paths:Array.from({length:20},(_,i)=>({
    role:'rig',points:[[0,.5,.5],[1,.06+i*.04,.3,'pull'],[3,.06+i*.04,.68,'snap'],[6,.5,.5]]
  }))};
  const directedArgs=[image,'--ui','none','--score',score,'--count','18'];
  for(const mutate of [s=>s.paths[0].points[1][0]=3,s=>s.paths[0].points[1][1]=-1,
    s=>s.paths[0].points[1][3]='bad',s=>s.end=4,s=>s.beats=[3,2],s=>s.protect=[[0,1,.8,.8,.5,.5]]]){
    const bad=structuredClone(directed);mutate(bad);writeFileSync(score,JSON.stringify(bad));generate(directedArgs,true);
  }
  writeFileSync(score,JSON.stringify(directed));
  const chosen=await open(directedArgs);assert.equal(chosen.events,36);
  const direct=await p.evaluate(async()=>{
    await renderAt(3);const poses=fxState.cursors;
    const audio=fxPCM(1);await renderAt(7);const retired=!fxState.cursors.length;
    await renderAt(3);
    return {poses,retired,stable:audio===fxPCM(1)&&JSON.stringify(poses)===JSON.stringify(fxState.cursors),audio};
  });
  assert.equal(direct.poses.length,18);assert.ok(direct.retired&&direct.stable);
  assert.ok(direct.poses.every(x=>x.phase==='snap'));
  const samples=Buffer.from(direct.audio,'base64');assert.equal(samples.length,48000*4);
  assert.ok(samples.some((x,i)=>i%4===0&&x!==samples[i+2]));
  await open([...directedArgs,'--silent']);
  assert.ok(await p.evaluate(()=>!fxState.sound&&document.querySelector('#volume').hidden&&!/[^A=]/.test(fxPCM(0))));
  const layers=join(dir,'parts.json');
  const part={role:'body',span:[.4,1.6],from:[0,.25,1,0],pivot:[.5,.5],grips:[[.2,.2],[.8,.2]]};
  const assemblyArgs=[image,early,'--ui','none','--seconds','3','--assembly',layers];
  writeFileSync(layers,JSON.stringify({version:1,parts:[part]}));generate(assemblyArgs,true);
  writeFileSync(layers,JSON.stringify({version:1,parts:[part,part],camera:[[0,1,0,0],[3,1,0,0]]}));
  await open(assemblyArgs);
  assert.ok(await p.evaluate(()=>{
    drawAt(.4);const y=fxState.cursors[0].tip[1];drawAt(1.5);
    return fxState.cursors.length===4&&fxState.cursors[0].tip[1]<y;
  }));
  assert.deepEqual((await draw(3)).center,[255,0,0]);
  console.log('Passed: density envelopes, concurrent roles, score limits, seeks, stereo PCM, mute, assembly');
  // A neutral fixture exercises the same path as real app captures; no host UI ships here.
  const trackPath=join(dir,'track.json');
  const spec={version:1,source:'native',app:'Paint',canvas:[960,540],initial:'empty',roles:['layout','paint'],
    protect:[[55,150,24,24]],states:{
      empty:{stage:0,targets:{show:[900,80,20,20]}},
      edit:{stage:1,object:'A',panel:'Brush',targets:{size:[880,160,30,20]}},
      drag:{stage:1,object:'A',panel:'Brush',layers:[{image:'patch.png',x:804,y:300}]},
      done:{stage:2,object:'B',panel:'Color'}},
    actions:[{start:.25,at:1,role:'layout',from:'empty',target:'show',to:'edit'},
      {start:2,at:3,role:'paint',from:'edit',target:'size',to:'done',drag:[
        {at:3.5,x:910,y:170,state:'drag'},{at:4,x:940,y:170}]}]};
  writeFileSync(join(dir,'patch.png'),Buffer.from(await p.evaluate(()=>{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=20;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,20,20);
    return canvas.toDataURL().split(',')[1];
  }),'base64'));
  const cmd=[early,image,'--ui','none','--frame',screen,'--slot','0,40,800,460',
    '--ui-track',trackPath,'--seconds','6','--lang','en','--fidelity','native'];
  for(const mutate of [s=>s.canvas[0]++,s=>s.actions[1].start=.8,s=>s.actions[0].target='size',
    s=>s.actions[0].role='missing',s=>s.actions[1].from='empty',s=>s.actions[1].drag[1].x=960,
    s=>s.states.drag.layers[0].y=530,s=>s.states.drag.layers[0].image='../patch.png',
    s=>s.states.edit.stage=3,s=>s.actions[1].drag[0].at=4,s=>s.actions[1].drag[0].state='missing',
    s=>s.protect[0][0]=-1,s=>s.source='reference',s=>s.states.empty.targets.show[0]=950]) {
    const bad=structuredClone(spec);mutate(bad);writeFileSync(trackPath,JSON.stringify(bad));generate(cmd,true);
  }
  writeFileSync(trackPath,JSON.stringify(spec));
  generate([early,'--ui','none','--workspace','blender','--fidelity','native'],true);
  generate([early,image,'--ui','none','--ui-track',trackPath,'--seconds','6'],true);
  const tracked=await open(cmd);assert.equal(tracked.count,12);assert.equal(tracked.fidelity,'native');
  async function sample(t){
    await draw(t);
    return p.evaluate(()=>{
      const c=document.querySelector('canvas'),g=c.getContext('2d');
      const at=(x,y)=>[...g.getImageData(x,y,1,1).data].slice(0,3);
      return {...fxState.ui,patch:at(809,305),protected:at(60,155),center:at(400,270),pixels:c.toDataURL()};
    });
  }
  assert.equal((await sample(.95)).cursors[0].phase,'hover');
  const hit=await sample(1);assert.deepEqual(hit.cursors[0].tip,[910,90]);assert.equal(hit.focus,'layout');
  assert.deepEqual(hit.center,[255,0,0]);assert.deepEqual(hit.protected,[0,221,153]);
  const drag=await sample(3.75);assert.deepEqual(drag.cursors[1].tip,[925,170]);
  assert.equal(drag.cursors[1].phase,'drag');assert.deepEqual(drag.patch,[255,255,255]);
  const final=await sample(6);assert.equal(final.object,'B');assert.equal(final.focus,null);
  assert.deepEqual(final.patch,[34,34,34]);assert.deepEqual(final.center,[0,221,153]);
  assert.ok(final.cursors.every(q=>!q.opacity));assert.deepEqual(await sample(3.75),drag);
  await p.evaluate(()=>window.fxHideCursors=true);
  assert.notEqual((await sample(3.75)).pixels,drag.pixels);
  delete spec.protect;spec.initial='edit';delete spec.states.empty;spec.actions.shift();
  writeFileSync(trackPath,JSON.stringify(spec));
  await open([screen,screen,...full,'--ui-track',trackPath,'--seconds','5']);
  assert.equal((await sample(4)).id,'done');
  console.log('Passed: focus, state-specific controls, drag feedback, protected overlays, source locks and seeking');
  await p.setViewportSize({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  assert.deepEqual(errors,[]);
  console.log('Passed: input gates, workspace reuse, protected pixels, stage order, locales, seed and mobile layout');
}

(async()=>{
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||undefined});
  try {await run(browser)}finally{await browser.close();rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
