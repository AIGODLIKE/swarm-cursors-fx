// The workspace is part of the exported canvas, not the HTML controls.
const blender = cfg.workspace === 'blender';
const builtIn = blender || cfg.workspace === 'studio';
const studioView = [52, 64, 1220, 704];
const ink = '#e1e1e1', muted = '#b5b5b5', selected = '#365779';

function box(x, y, w, h, color, radius = 0) {
  g.fillStyle = color;
  if (!radius) return g.fillRect(x, y, w, h);
  g.beginPath(); g.roundRect(x, y, w, h, radius); g.fill();
}
function label(text, x, y, width, color = ink, size = 14) {
  g.font = `${size}px system-ui,sans-serif`;
  g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = color;
  g.fillText(text, x, y, width);
}
function dot(x, y, radius, color) {
  g.fillStyle = color; g.beginPath(); g.arc(x, y, radius, 0, 2 * Math.PI); g.fill();
}
function shape(x, y, points, color = ink) {
  g.beginPath();
  for (const [dx, dy] of points) g.lineTo(x + dx, y + dy);
  g.closePath(); g.fillStyle = color; g.fill();
}
function arrow(x, y, open = true) {
  shape(x,y,open ? [[-5,-3],[5,-3],[0,3]] : [[-3,-5],[-3,5],[3,0]], muted);
}
function tools(active) {
  box(0,64,51,704,'#303030');
  box(6,72+active*43,39,39,'#4779b3',4);
  shape(18,80,[[0,0],[21,10],[11,13],[7,23]]);
  for(let i=0;i<4;i++) {
    g.save(); g.translate(25,134); g.rotate(i*Math.PI/2);
    box(-2,0,4,9,ink); shape(0,8,[[-6,0],[0,6],[6,0]]); g.restore();
  }
  dot(25,177,12,ink); dot(25,177,8,'#303030');
  shape(35,174,[[-6,0],[5,0],[0,7]]);
  box(14,216,15,15,ink,1); box(24,208,13,13,ink,1);
  box(9,244,32,1,'#1e1e1e');
  shape(15,279,[[0,0],[2,-7],[18,-23],[24,-17],[7,-1]]);
  box(14,301,6,22,ink); box(14,317,22,6,ink);
  for(let i=0;i<3;i++)box(22+5*i,317,2,3,'#303030');
}
function menus() {
  box(0,0,1600,31,'#222');
  let x=14;
  const items=blender ? ['Blender',ui.file,ui.edit,ui.render,ui.window,ui.help] : [ui.file,ui.edit,ui.view,ui.layer,ui.window,ui.help];
  for(const item of items) {
    label(item,x,16,110); x+=Math.min(110,g.measureText(item).width)+21;
  }
  x+=15;
  for (const item of (blender ? [ui.layout,ui.model,ui.sculpt,ui.shading] : [ui.paint,ui.layout])) {
    const w=Math.min(128,g.measureText(item).width)+26;
    if(item===(blender?ui.layout:ui.paint))box(x,4,w,27,'#414141',4);
    label(item,x+13,17,w-26); x+=w+3;
  }
  box(1290,5,207,21,'#383838',4); label(blender?ui.scene:ui.canvasName,1301,16,180); arrow(1480,16);
  label('100%',1530,16,52);
  box(0,32,1272,31,'#393939'); box(9,36,162,23,'#252525',4);
  label(blender?ui.objectMode:ui.paint,20,48,125); arrow(156,48);
  x=186;
  for (const item of [ui.view,ui.select,ui.add,blender?ui.object:ui.layer]) {
    label(item,x,48,110); x+=Math.min(110,g.measureText(item).width)+20;
  }
  if(blender) {
    box(1181,36,24,23,'#4779b3',4);
    for(let i=0;i<4;i++) {
      dot(1170+23*i,47,8,['#aaa','#eee','#d4d4d4','#bababa'][i]);
      if(i!==1)dot(1170+23*i,47,6,['#424242','','#717171','#373737'][i]);
    }
    arrow(1257,47);
  }
}
function layerNames() {
  return blender ? [ui.camera,ui.object,ui.light] : [ui.layer+' 03',ui.layer+' 02',ui.layer+' 01'];
}
function inspector(current) {
  const panel='#303030';
  box(1275,32,325,245,'#282828'); box(1275,32,325,32,'#3b3b3b');
  label(blender?ui.scene:ui.layers,1292,48,128);
  box(1436,37,150,22,'#242424',4); dot(1449,47,6,muted); dot(1449,47,4,'#242424');
  shape(1452,52,[[0,0],[2,-2],[6,2],[4,4]],muted);label(ui.search,1466,48,108,muted,13);
  arrow(1290,81); box(1305,74,14,13,muted,2); box(1305,72,7,4,muted);
  label(blender?ui.collection:ui.layers,1329,81,220);
  box(1309,97,1,74,'#535353');
  layerNames().forEach((name,i)=>{
    const y=110+28*i;
    if(current===i)box(1275,y-14,325,28,selected);
    arrow(1326,y,false);
    if(!blender)box(1342,y-8,21,16,['#cacaca','#999','#676767'][i],2);
    else if(i===0){box(1342,y-6,12,12,'#ffac53',2);shape(1354,y,[[0,-3],[6,-6],[6,6],[0,3]],'#ffac53')}
    else if(i===1)shape(1351,y,[[-9,-7],[9,-7],[0,8]],'#ffac53');
    else {dot(1351,y-2,7,'#ffc667');box(1348,y+5,6,3,'#ffc667')}
    label(name,1374,y,156);
    g.beginPath();g.ellipse(1568,y,9,6,0,0,Math.PI*2);g.fillStyle=ink;g.fill();dot(1568,y,3,panel);
  });
  box(1275,280,325,596,'#252525');box(1275,280,325,34,'#383838');
  label(ui.properties,1290,297,140); label(layerNames()[Math.max(0,current)],1450,297,130,muted);
  for(let i=0;i<9;i++){
    if(i===3)box(1278,420,32,31,'#414141',4);
    const y=336+i*33, tint=['#bababa','#bababa','#80b4e7','#ff9844','#80b4e7','#80b4e7','#7dcc8c','#7dcc8c','#e46c62'][i];
    if(i%3===0)box(1287,y-7,14,14,tint,2);
    if(i%3===1)dot(1294,y,8,tint);
    if(i%3===2)shape(1294,y,[[-9,-6],[9,-6],[0,8]],tint);
  }
  box(1311,317,289,559,panel); box(1319,325,273,309,'#393939',4);
  arrow(1336,343); label(ui.transform,1350,343,205);
  [ui.location,ui.rotation,ui.scale].forEach((name,i)=>{
    const y=378+i*87;
    label(name,1329,y,82,ink,13);
    for(let j=0;j<(blender?3:2);j++){
      const dy=y+25*j;
      box(1420,dy-12,157,24,'#505050',3);
      label('XYZ'[j],1433,dy,16,muted,13);
      label(['0.000','0°','1.000'][i],1501,dy,70,ink,13);
    }
  });
  [ui.visibility,ui.display,ui.custom].forEach((name,i)=>{
    const y=657+i*39;box(1319,y-17,273,34,'#393939',4); arrow(1336,y,false); label(name,1350,y,222);
  });
}
function timeline(t) {
  const end=Math.round(seconds*24),frame=Math.max(1,Math.round(t*end));
  box(0,771,1272,105,'#303030'); box(0,771,1272,31,'#393939');
  label(ui.progress,16,787,136); label(ui.view,170,787,88);
  for(let i=0;i<4;i++){
    const x=578+32*i,d=i<2?-1:1;
    shape(x,787,[[6*d,0],[-5*d,-7],[-5*d,7]]);if(i===0||i===3)box(x+6*d,780,2,14,ink);
  }
  box(1020,775,80,23,'#555',4);label(String(frame),1042,787,50);label(`${ui.end}  ${end}`,1130,787,125);
  for(let i=0;i<=12;i++){
    const x=22+101*i;box(x,803,1,73,'#474747');label(String(Math.max(1,Math.round(end*i/12))),x-4,815,42,muted,12);
  }
  for(let i=0;i<=imgs.length;i++)shape(22+1212*i/imgs.length,849,[[0,-6],[6,0],[0,6],[-6,0]],'#f6b651');
  const x=22+t*1212;box(x,802,2,74,'#5594dc');box(x-20,802,42,23,'#396cac',3);label(String(frame),x-14,814,32);
  label('24 fps',1517,888,70,muted,12);
}
function workspaceAt(k,u) {
  const index=blender?1:2-k%3;
  const active=u>=.055;
  box(0,0,W,H,'#181818');menus();tools(u>=.14?1:0);
  inspector(active?index:k?(blender?1:2-(k-1)%3):-1);timeline(clock/seconds);
  // Select an object/layer, then move to the transform tool before the reveal.
  const from=[1410,110+index*28], to=[25,134];
  const mix=ease((u-.075)/.055);
  const at=[from[0]+(to[0]-from[0])*mix,from[1]+(to[1]-from[1])*mix];
  const press=Math.max(0,1-Math.abs(u-.055)/.02,1-Math.abs(u-.14)/.02);
  return {at,press,opacity:ease(u/.035),to};
}
