// Artwork and grips sample exactly the same affine motion, including the camera.
function cameraAt(t){
  const keys=cfg.assembly.camera;
  if(!keys?.length)return [1,0,0];
  const i=keys.findIndex(k=>k[0]>t);
  if(i<=0)return keys[i<0?keys.length-1:0].slice(1);
  const a=keys[i-1],b=keys[i],u=ease((t-a[0])/(b[0]-a[0]));
  return a.slice(1).map((v,j)=>v+(b[j+1]-v)*u);
}
function partRect(part,t){
  const [start,end]=part.span,[px,py]=part.pivot,[dx,dy,sx,sy]=part.from;
  const [zoom,panX,panY]=cameraAt(t);
  const u=clamp((t-start)/(end-start));
  const inverse=1-ease(u)-.045*Math.sin(Math.PI*clamp((u-.62)/.38));
  const w=1+(sx-1)*inverse,h=1+(sy-1)*inverse;
  const left=px*(1-w)+dx*inverse,top=py*(1-h)+dy*inverse;
  const origin=project(art,.5+(left-.5)*zoom+panX,.5+(top-.5)*zoom+panY);
  return [...origin,w*zoom*art[2],h*zoom*art[3]];
}
function assemblyPaths(){
  const out=[];
  // First anchors of all parts precede extra hands. A low budget still spreads
  // efforts across the scene instead of spending everything on one part.
  const parts=cfg.assembly.parts;
  const most=Math.max(...parts.map(p=>p.grips.length));
  for(let i=0;i<most;i++)for(const p of parts){
    const grip=p.grips[i];if(!grip)continue;
    const [start,end]=p.span,index=out.length;
    const contact=t=>project(partRect(p,t),...grip);
    const enter=Math.max(0,start-.55+i*.04),exit=Math.min(seconds,end+.44+i*.032);
    const keys=[];
    if(enter<start)keys.push([enter,...project(art,.5,.52)]);
    keys.push([start,...contact(start),'pull']);
    for(let n=1;n<(end-start)*30;n++){
      const at=start+n/30;if(at<end)keys.push([at,...contact(at)]);
    }
    keys.push([end,...contact(end),'snap']);
    if(end<exit){
      const [x,y]=contact(exit);
      keys.push([exit,x+(grip[0]-.5)*art[2]*.36,y+art[3]*.06]);
    }
    out.push({points:keys,role:p.role,index,sampled:true});
  }
  return out;
}
function drawAssembly(t){
  g.save();g.beginPath();g.rect(...view);g.clip();
  if(!background)box(...view,'#303030');
  cfg.assembly.parts.forEach((part,i)=>{
    if(t<=part.span[0])return;
    g.globalAlpha=ease((t-part.span[0])/Math.min(.25,(part.span[1]-part.span[0])*.45));
    g.drawImage(imgs[i],...partRect(part,t));
  });
  g.restore();
}
