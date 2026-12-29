function levelOf(samples){
  let sum=0,power=0;
  for(const x of samples){sum+=x;power+=x*x}
  const rms=Math.sqrt(Math.max(0,power/samples.length-(sum/samples.length)**2));
  return Math.max(0,Math.min(1,Math.log1p(Math.max(0,rms-.006)*27)/1.72));
}
function audioMeter(notify){
  let generation=0,stream,ctx,input,meter,values,opening=false;
  function close(reason='off'){
    generation++;opening=false;
    try{input?.disconnect();meter?.disconnect()}catch{}
    const live=stream;stream=input=meter=values=null;
    for(const track of live?.getTracks()??[])track.stop();
    try{ctx?.close()?.catch(()=>{})}catch{}ctx=null;notify(reason);
  }
  async function toggle(){
    if(opening||stream){close();return}
    if(!navigator.mediaDevices?.getUserMedia||!window.AudioContext){notify('unavailable');return}
    const id=++generation;
    opening=true;notify('opening');
    try{
      ctx=new AudioContext();
      const audio=ctx;
      audio.resume().catch(()=>{});
      const local=await navigator.mediaDevices.getUserMedia({
        audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:false},video:false
      });
      if(id!==generation||document.hidden){
        local.getTracks().forEach(t=>t.stop());if(id===generation)close();return;
      }
      stream=local;
      for(const t of local.getAudioTracks())t.addEventListener('ended',()=>{if(generation===id)close()},{once:true});
      input=audio.createMediaStreamSource(stream);meter=audio.createAnalyser();meter.fftSize=1024;
      values=new Float32Array(meter.fftSize);input.connect(meter);
      if(audio.state==='suspended')await audio.resume();
      if(id!==generation)return;
      opening=false;notify('on');
    }catch(error){
      if(id!==generation)return;
      close(error?.name==='NotAllowedError'?'denied':'unavailable');
    }
  }
  return {toggle,close,read(){
    if(!meter||opening||ctx?.state!=='running')return 0;
    meter.getFloatTimeDomainData(values);return levelOf(values)
  }};
}

function nativeVoice(root){
  if(!root)return {reading:false,native:0};
  const reading=!!root.querySelector('button[data-read-aloud="playing"]');
  const wave=root.querySelector('svg[role="img"][viewBox="0 0 640 40"]');
  if(wave?.childElementCount!==80)return {reading,native:0};
  const bar=wave.lastElementChild;
  if(!bar?.matches('line[x1="636"][x2="636"]'))return {reading,native:0};
  const y=Number(bar.getAttribute('y2'));
  return {reading,native:Number.isFinite(y)?Math.min(1,Math.max(0,(y-21)/17)):0};
}
