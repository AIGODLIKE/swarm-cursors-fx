// A track uses the workspace's pixel grid. No DOM geometry or frame-to-frame state.
const uiTimeline=cfg.track;
let patches, gestures;
async function loadPatches(mismatch){
  patches=await Promise.all(uiTimeline.patches.map(p=>raw(p.uri)));
  if(patches.some((im,i)=>mismatch(im,uiTimeline.patches[i].size)))throw Error(ui.ratio);
}
function planTrack(rnd){
  const [x,y,w,h]=view;
  const spots=uiTimeline.roles.map((_,i)=>{
    const angle=(i+.5)*Math.PI*2/uiTimeline.roles.length;
    if(style==='radial')return [x+w*(.5+.42*Math.cos(angle)),y+h*(.5+.39*Math.sin(angle))];
    if(style==='sweep')return [x+w*(.1+.08*rnd()),y+h*(i+.5)/uiTimeline.roles.length];
    return [x+w*(.15+.7*rnd()),y+h*(.15+.7*rnd())];
  });
  gestures=uiTimeline.actions.map(a=>{
    const [l,t,width,height]=uiTimeline.states[a.from].targets[a.target];
    const tip=[l+width/2,t+height/2];
    const path=[{at:a.at,x:tip[0],y:tip[1]},...(a.drag||[])];
    const last=path[path.length-1];
    return {...a,index:uiTimeline.roles.indexOf(a.role),tip,path,end:last.at,
      exit:[last.x,last.y],bend:(rnd()-.5)*(style==='sweep'?.16:.44)};
  });
  tracks=spots.map((home,i)=>({home,moves:gestures.filter(a=>a.index===i)}));
}
function interpolate(a,b,t,bend=0){
  const u=ease(t),side=4*u*(1-u)*bend,dx=b[0]-a[0],dy=b[1]-a[1];
  return [Math.min(W-1,Math.max(0,a[0]+dx*u-dy*side)),Math.min(H-1,Math.max(0,a[1]+dy*u+dx*side))];
}
// Rest off the control being handed over, then approach from the work area.
// A short gap within one gesture sequence should not send the cursor home.
function standby(last,next,home){
  if(!last)return home;
  if(!next||next.start-last.end<.48)return last.exit;
  const [x,y,w,h]=view;
  const [tx,ty]=next.tip;
  const side=tx<x+w/2?-1:1;
  return [Math.max(x+w*.09,Math.min(x+w*.9,tx+side*w*.12)),
    Math.max(y+h*.12,Math.min(y+h*.87,ty+h*.08))];
}
function pose({home,moves},time,index){
  let last, next;
  for(const move of moves){
    if(move.start>time){next=move;break}
    last=move;
  }
  let tip=home,phase='waiting',opacity=.58,press=0;
  const role=uiTimeline.roles[index];
  if(last && time<=last.end){
    const {start,at,path}=last;
    opacity=1;
    if(time<at){
      const previous=moves[moves.indexOf(last)-1];
      const from=standby(previous,last,home);
      const f=(time-start)/(at-start);
      phase=f<.87?'approach':'hover';
      tip=f<.87?interpolate(from,last.tip,f/.87,last.bend):last.tip;
    }else{
      phase=last.drag?'drag':'press';press=1;tip=last.tip;
      for(let i=1;i<path.length;i++){
        const p=path[i-1],q=path[i];
        if(time<=q.at){
          const u=(time-p.at)/(q.at-p.at);
          tip=[p.x+(q.x-p.x)*u,p.y+(q.y-p.y)*u];break;
        }
      }
    }
  }else if(last){
    tip=last.exit;
    const dt=time-last.end;
    phase=dt<.18?'release':'waiting';
    press=1-ease(dt/.15);opacity=.52+.48*press;
    if(!next)opacity*=1-ease((dt-.3)/.5);
    else if(next.start-last.end>=.48){
      const k=(dt-.12)/Math.min(.64,next.start-last.end-.12);
      tip=interpolate(last.exit,standby(last,next,home),k,next.bend);
      if(dt>.18 && k<1)phase='handoff';
      opacity+=.2*ease((time-next.start+.48)/.48);
    }
  }
  if(!last && next){
    const arrival=next.start>5?next.start-1.4:Math.min(next.start-1.1,.16*index);
    opacity*=ease((time-arrival)/.48);
  }
  if(!last && !next)opacity=0;
  opacity*=1-ease((time-gestures[gestures.length-1].end-.18)/.52);
  return {role,index,phase,tip,opacity,press};
}
function drawTrack(time){
  let id=uiTimeline.initial,focus=null,pulse;
  for(const a of gestures){
    if(a.start>time)break;
    focus=time<=a.end?a:null;
    if(time<a.at)break;
    pulse=a;
    for(const p of a.path)if(p.at<=time && p.state)id=p.state;
    if(time<a.end)break;
    id=a.to;
  }
  const state=uiTimeline.states[id],k=state.stage-1;
  const base=background||imgs[k];
  box(0,0,W,H,'#202020');g.drawImage(base,0,0,W,H);
  if(background && k>=0){
    // Transparent stages retain the captured grid and unpainted margins.
    g.drawImage(imgs[k],...(cfg.viewport||[0,0,...cfg.sizes[k]]),...art);
  }
  for(const rect of uiTimeline.protect||[])g.drawImage(base,...rect,...rect);
  for(const p of state.layers||[])g.drawImage(patches[p.index],p.x,p.y);
  const cursors=tracks.map((track,i)=>pose(track,time,i));
  window.fxState.ui={app:uiTimeline.app,id,stage:state.stage,object:state.object,mode:state.mode,
    selection:state.selection,panel:state.panel,popup:state.popup,focus:focus?.role??null,
    target:focus?.target??null,cursors};
  drawSwarm(time);
  if(window.fxHideCursors)return;
  if(pulse && time-pulse.at<.32){
    const f=(time-pulse.at)/.32;
    g.save();g.globalAlpha=.9*(1-f);g.strokeStyle=swatches[pulse.index%swatches.length];g.lineWidth=2.6;
    g.beginPath();g.arc(...pulse.tip,(7+20*ease(f))*W/1920,0,Math.PI*2);g.stroke();g.restore();
  }
  // The optional panel lane owns only its active cursor, not the whole swarm.
  if(focus){const q=cursors[focus.index];pointer(...q.tip,q.index,q.press,q.opacity)}
}
