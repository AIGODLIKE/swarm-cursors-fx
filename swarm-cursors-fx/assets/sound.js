// Deterministic foley: the same stereo mix feeds Web Audio and the MP4 muxer.
const rate=48000,tau=2*Math.PI;
let voices=[],audio,source,mix,mutedFX=!cfg.sound;
function scoreSound(){
  voices=[];mix=null;
  if(!cfg.sound)return;
  const rand=rng(seed^0x793beef);
  function voice(at,kind,x,hz,duration,gain){
    const pan=.12+.76*clamp(x/W);
    voices.push({offset:Math.round(rate*at),kind,hz,n:Math.round(rate*duration),
      left:gain*Math.sqrt(1-pan),right:gain*Math.sqrt(pan),noise:Math.floor(rand()*2**32)});
  }
  const end=cfg.score?.end??seconds*.93;
  const beats=cfg.score?.beats?.length?cfg.score.beats:
    Array.from({length:Math.min(80,Math.max(3,Math.round(end/3)+1))},(_,i)=>i);
  const chord=[[110,164.81,246.94,329.63],[87.31,130.81,196,293.66],
    [130.81,196,293.66,392],[98,146.83,220,329.63]];
  beats.forEach((v,i)=>{
    const at=cfg.score?.beats?.length?v:v*end/(beats.length-1);
    const harmony=chord[i===beats.length-1?0:i%4];
    harmony.forEach((hz,j)=>voice(at+j*.047,'pad',W*(.25+.18*j),hz,3.1,.065-j*.007));
    voice(at,'bass',W*.5,55,.58,.13);
  });
  // Let an existing performance breathe. No clicks after the crews exit.
  if(seconds-end>3){
    [110,164.81,246.94,329.63].forEach((hz,i)=>
      voice(end+.21*i,'tail',W*(.2+.2*i),hz,seconds-end,.041-i*.005));
  }
  // Thin crowded bursts by spatial lane; a chorus of 32 clicks isn't 32x louder.
  const lanes=[-1,-1,-1];let last=-1;
  for(const {at,x,kind,index} of cues){
    const lane=Math.min(2,Math.floor(clamp(x/W)*3));
    if(at-lanes[lane]<.078||at-last<.019)continue;
    lanes[lane]=last=at;
    const hz=770+rand()*440+(index%5)*105;
    if(kind==='pull'||kind==='finish')voice(Math.max(0,at-.17),'air',x,380,.37,.083);
    if(kind==='snap'||kind==='finish')voice(at,'bell',x,kind==='finish'?659.26:880,.4,.068);
    voice(at,'tick',x,hz,.066,kind==='release'?.13:.23);
    if(kind!=='release')voice(at+.058+rand()*.035,'tick',x,hz*1.28,.042,.095);
  }
}
function mixBlock(start,n){
  const l=new Float32Array(n),r=new Float32Array(n);
  for(const v of voices){
    if(v.offset>=start+n||v.offset+v.n<=start)continue;
    const rand=rng(v.noise);let low=0;
    // Warm up noise from the onset so a block boundary cannot change its phase.
    const noise=v.kind==='air'||v.kind==='tick';
    for(let i=noise?0:Math.max(0,start-v.offset);i<Math.min(v.n,start+n-v.offset);i++){
      const j=v.offset+i-start,t=i/rate,f=i/v.n,p=t*tau*v.hz;
      let y;
      switch(v.kind){
        case 'tail':y=Math.sin(p+.38*Math.sin(4*t))*Math.sin(Math.PI*f)**2;break;
        case 'pad':y=Math.sin(p+.23*Math.sin(p*.501))*(1-Math.exp(-35*t))*Math.exp(-1.25*t);break;
        case 'bass':y=Math.sin(p+3*(1-Math.exp(-40*t)))*Math.exp(-9*t);break;
        case 'air':low+=.14*(rand()*2-1-low);y=low*Math.sin(f*Math.PI)**2;break;
        case 'bell':y=(Math.sin(p)+.27*Math.sin(p*2.01))*Math.exp(-11*t);break;
        case 'tick':y=(.64*Math.sin(p)+.51*(rand()*2-1)+.32*Math.sin(p*2.38))*Math.exp(-7*f);break;
      }
      if(j<0)continue;
      y*=Math.min(1,(1-f)*10);l[j]+=v.left*y;r[j]+=v.right*y;
    }
  }
  for(let i=0;i<n;i++){
    const k=.84*clamp((seconds-(start+i)/rate)*6);
    l[i]=k*Math.tanh(l[i]*1.58);r[i]=k*Math.tanh(r[i]*1.58);
  }
  return [l,r];
}
window.fxPCM=second=>{
  const n=Math.min(rate,Math.round(seconds*rate)-second*rate);
  const [l,r]=mixBlock(second*rate,n),pcm=new DataView(new ArrayBuffer(n*4));
  for(let i=0;i<n;i++){
    pcm.setInt16(i*4,Math.round(l[i]*32767),true);pcm.setInt16(i*4+2,Math.round(r[i]*32767),true);
  }
  const bytes=new Uint8Array(pcm.buffer);let raw='';
  for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(raw);
};
function stopSound(){if(source){source.stop();source.disconnect();source=null}}
function startSound(offset){
  stopSound();if(mutedFX||offset>=seconds)return;
  audio??=new AudioContext();audio.resume();
  if(!mix){
    const n=Math.round(seconds*rate);
    mix=audio.createBuffer(2,n,rate);
    for(let i=0;i<n;i+=rate)mixBlock(i,Math.min(rate,n-i)).forEach((a,j)=>mix.copyToChannel(a,j,i));
  }
  source=audio.createBufferSource();source.buffer=mix;source.connect(audio.destination);source.start(0,offset);
}
