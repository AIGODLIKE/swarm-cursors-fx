// A role can have many simultaneous paths. Arrival, contact and release all use
// source time, never an integration step, so scrubbing and offline renders agree.
let flights, cues, motionSamples=[];
const swatches=['#ff8436','#36afff','#b286ff','#26cca2','#ff558b','#ffd047',
  '#46dce5','#ff6660','#89cf48','#797cff','#f783db','#e4b272'];
function pointer(x,y,index,press,opacity,tilt=0){
  g.save();g.globalAlpha=opacity;g.translate(x,y);g.rotate(tilt-.07);
  const s=Math.max(W,H)/1920*(index===0?1.14:index>=6?.93:1)*(1-.23*press);
  g.scale(s,s);g.lineJoin='round';g.fillStyle=swatches[index%swatches.length];
  g.strokeStyle='#fff';g.lineWidth=2.5;g.shadowColor='#000a';g.shadowBlur=4*s;g.shadowOffsetY=2*s;
  g.beginPath();g.moveTo(0,0);g.lineTo(8.7,29.8);g.lineTo(14.5,16.6);g.lineTo(28,12.7);
  g.closePath();g.fill();g.stroke();g.restore();
}
function project(rect,u,v){return [rect[0]+rect[2]*u,rect[1]+rect[3]*v]}
function atPath(path,time){
  const p=path.points;
  let l=0,r=p.length-1;
  while(r-l>1){const m=(l+r)>>1;if(p[m][0]<=time)l=m;else r=m}
  const [t,x,y]=p[l],[next,X,Y]=p[r], f=clamp((time-t)/(next-t));
  const u=path.sampled?f:ease(f),arc=path.sampled?0:Math.sin(u*Math.PI)*path.bend*(l%2?-1:1);
  return [x+(X-x)*u-(Y-y)*arc,y+(Y-y)*u+(X-x)*arc];
}
// Downsample only the work area. Transparent backgrounds and unchanged pixels
// aren't jobs. No scene semantics are inferred from these 2D samples.
const cols=64,rows=40;
function thumbnail(source,rect){
  const probe=document.createElement('canvas');probe.width=cols;probe.height=rows;
  const ctx=probe.getContext('2d');ctx.drawImage(source,...rect,0,0,cols,rows);
  return ctx.getImageData(0,0,cols,rows).data;
}
function changed(before,after){
  const list=[];
  for(let i=0;i<after.length;i+=4){
    const v=before?Math.max(...[0,1,2,3].map(j=>Math.abs(after[i+j]-before[i+j]))):after[i+3];
    if(v>20)list.push([(i/4%cols+.5)/cols,(Math.floor(i/4/cols)+.5)/rows]);
  }
  return list;
}
function regions(){
  if(movie)return motionSamples;
  let prior;
  return imgs.map((im,k)=>{
    const now=thumbnail(im,cfg.viewport||[0,0,...cfg.sizes[k]]),jobs=changed(prior,now);
    prior=now;return jobs;
  });
}
function autoPaths(rand,budget){
  const stages=regions(),paths=[];
  // For a movie, follow moving image regions from one sample to the next.
  // For stills, split the changes into spatial crews and trace each region.
  const n=movie?1:stages.length,span=seconds/n;
  for(let k=0;k<n;k++){
    const work=stages[k],base=k*span;
    const count=movie?budget:Math.min(budget,Math.max(1,Math.ceil(work.length/18)));
    const tasks=movie?stages:[work];
    const sorted=tasks.map(points=>[...points].sort((a,b)=>a[0]-b[0]||a[1]-b[1]));
    for(let i=0;i<count;i++){
      const lane=(i%2?count-1-(i>>1):i>>1),side=i%2?1:-1;
      const start=base+span*(i===0?0:.035+.24*i/count),end=base+span*(.96-.18*i/count);
      const keys=[[start,...project(art,.5,.53)]],group=Math.floor(i/2);
      if(builtIn&&i===0){
        const [a,b]=workspaceTargets(k);
        keys.push([base+.055*span,...a,'tap'],[base+.14*span,...b,'tap']);
      }
      const begin=Math.max(start+.065*span,base+.18*span),finish=end-.065*span;
      const steps=Math.max(3,Math.ceil((finish-begin)*1.8));
      for(let j=0;j<=steps;j++){
        const f=j/steps,t=begin+(finish-begin)*f;
        const pool=sorted[Math.min(sorted.length-1,Math.floor(t/seconds*sorted.length))];
        const slice=pool.slice(Math.floor(lane*pool.length/count),Math.ceil((lane+1)*pool.length/count));
        if(!slice.length)continue;
        const rank=([x,y])=>style==='radial'?Math.hypot(x-.5,y-.5):side*y;
        slice.sort((a,b)=>rank(a)-rank(b));
        const u=movie||style==='scatter'?rand():clamp(f+(rand()-.5)*.16);
        const [x,y]=slice[Math.floor(u*(slice.length-1))];
        keys.push([t,...project(art,x,y),j===steps?'release':j%3===0?'pull':'snap']);
      }
      if(keys.length<2)continue;
      keys.push([end,...project(art,.5+side*.12,.7)]);
      paths.push({role:['shape','trace','finish'][group%3],points:keys,index:i,stage:k});
    }
  }
  return paths;
}
function planSwarm(rand){
  const budget=cfg.count-(cfg.track?1:0),score=cfg.score;
  const rect=score?.space==='canvas'?[0,0,W,H]:art;
  const candidates=score?score.paths.map((p,i)=>({...p,index:i,points:p.points.map(([t,x,y,kind])=>
    [t,...project(rect,x,y),kind])})):cfg.assembly?assemblyPaths():autoPaths(rand,budget);
  flights=[];cues=[];
  // Admit whole flights in priority order. Do not cut a drag in half when
  // reinforcements arrive. A short path frees its slot for a later squad.
  for(const path of candidates){
    path.start=path.points[0][0];path.end=path.points.at(-1)[0];
    if(score||cfg.assembly){
      const overlapping=flights.filter(p=>p.start<path.end&&p.end>path.start);
      if([path.start,...overlapping.map(p=>p.start)].some(t=>t>=path.start&&
        overlapping.filter(p=>p.start<=t&&p.end>t).length>=budget))continue;
    }
    path.bend=(rand()*.11+.035)*(path.index%2?-1:1);
    flights.push(path);
    for(const [at,x,y,kind] of path.points)if(kind)cues.push({at,x,y,kind,index:path.index});
  }
  if(cfg.track)for(const a of gestures)cues.push({at:a.at,x:a.tip[0],y:a.tip[1],kind:'tap',index:a.index});
  cues.sort((a,b)=>a.at-b.at);
}
function poses(t){
  const result=[];
  for(const p of flights){
    if(t<p.start||t>=p.end)continue;
    const tip=atPath(p,t),prev=atPath(p,t-1/24),fade=Math.min(.26,(p.end-p.start)/4);
    let alpha=(p.start===0&&p.index===0?1:ease((t-p.start)/fade))*ease((p.end-t)/fade);
    if(!alpha)continue;
    // Keep authored contacts fixed. Separate only free-flight pointers.
    const hit=p.points.findLast(k=>k[3]&&k[0]<=t),age=hit?t-hit[0]:Infinity;
    if(!p.sampled&&age>.18){
      for(const other of result){
        const d=Math.hypot(tip[0]-other.tip[0],tip[1]-other.tip[1]);
        tip[1]+=(p.index%2?-1:1)*W*.016*(1-ease(d/(W*.03)));
      }
    }
    tip[0]=Math.max(0,Math.min(W-1,tip[0]));tip[1]=Math.max(0,Math.min(H-1,tip[1]));
    if(cfg.assembly){
      const [x,y,w,h]=view;
      alpha*=ease(Math.min(tip[0]-x,tip[1]-y,x+w-tip[0],y+h-tip[1])/(W*.018));
    }
    for(const [a,b,x,y,w,h] of cfg.score?.protect||[]){
      if(t<a||t>b)continue;
      const r=cfg.score.space==='canvas'?[0,0,W,H]:art,[l,top]=project(r,x,y);
      const d=Math.max(l-tip[0]-W*.018,tip[0]-l-w*r[2],top-tip[1]-W*.018,tip[1]-top-h*r[3]);
      alpha*=ease(d/(W*.02));
    }
    if(alpha)result.push({tip,index:p.index,role:p.role,opacity:alpha,phase:age<.3?hit[3]:'move',
      press:age<.21?Math.sin(Math.PI*age/.21):0,tilt:Math.min(.14,Math.max(-.14,(tip[0]-prev[0])*.0013)),
      pulse:age<.39?[hit[1],hit[2],age/.39]:null});
  }
  return result;
}
function drawSwarm(t){
  const active=window.fxState.cursors=poses(t);
  if(window.fxHideCursors)return;
  for(const q of [...active].reverse()){
    if(q.pulse){
      const [x,y,u]=q.pulse;
      g.save();g.globalAlpha=q.opacity*(1-u);g.strokeStyle=swatches[q.index%swatches.length];
      g.lineWidth=2.6*W/1920;g.beginPath();g.arc(x,y,(5+34*u)*W/1920,0,2*Math.PI);g.stroke();g.restore();
    }
    pointer(...q.tip,q.index,q.press,q.opacity,q.tilt);
  }
}
