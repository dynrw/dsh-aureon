function createPulse(){
  let pass=0,seq=-1,serial=0,sent=0,back=0,errors=0,pieces=0,step=0;
  let phase='idle',active=false,finishedAt=-Infinity,tick=-Infinity,span=-Infinity;
  let finishing='idle',accent=-Infinity,reply=0,route=0,attention=false;
  let stream=0,lastDelta=-Infinity,lastSpeech=0,lastLevel=0,echo=0;
  let dispatch=-Infinity,receipt=-Infinity;
  const lanes=new Map(),jobs=new Map();
  function turn(){
    pass++; serial=sent=back=errors=step=pieces=reply=route=0;
    active=true; phase='thinking'; attention=false;
    lanes.clear();jobs.clear();lastDelta=span=finishedAt=dispatch=receipt=-Infinity;stream=0;
  }
  function end(kind,now){
    active=false;finishing=kind;finishedAt=now;phase='idle';attention=false;
    lanes.clear();jobs.clear();
  }
  function accept(entry,now){
    const event=entry?.event??entry;if(!event)return;
    const {type,data:d={}}=event;
    if(Number.isFinite(event.seq)){
      if(event.seq<=seq)return;
      seq=event.seq;
    }
    switch(type){
      case 'turn/start':turn();break;
      case 'turn/end':
        if(!active)return;
        end(d.reason?.kind==='error'?'error':d.reason?.kind==='completed'?'done':'idle',now);break;
      case 'step/start':active=true;step++; phase='thinking';break;
      case 'step/end':phase='thinking';break;
      case 'approval/asked':attention=true;break;
      case 'approval/decided':attention=false;break;
      case 'assistant/live-chunk':{
        const kind=d.chunk?.type;
        if(!['reasoning-delta','text-delta','tool-call-delta'].includes(kind))return;
        active=true;pieces++;
        phase=kind==='reasoning-delta'?'thinking':kind==='text-delta'?'writing':'planning';
        stream=Math.min(1,stream*Math.exp(-Math.max(0,now-lastDelta)/260)+.16);
        lastDelta=now;break;
      }
      case 'assistant/message': if(active&&phase!=='writing')phase='thinking';else return;break;
      case 'tool/call':
      case 'job/registered':{
        const id=d.callId??d.toolCall?.callId??d.jobId??'tool';
        if(d.jobId!=null&&jobs.size<256)jobs.set(d.jobId,id);
        if(lanes.has(id))return;
        active=true;route=sent++%10;dispatch=now;receipt=-Infinity;
        if(lanes.size<256)lanes.set(id,route);
        phase='tool';break;
      }
      case 'job/settled':
      case 'tool/result':{
        const id=d.message?.toolCallId??d.message?.source?.callId??d.callId??jobs.get(d.jobId)??d.toolCall?.callId??'tool';
        if(!active)return;
        if(d.jobId!=null)jobs.delete(d.jobId);
        if(lanes.has(id)){reply=lanes.get(id);lanes.delete(id);back++}
        else if(type==='job/settled')return;
        if(d.error!=null||d.message?.isError===true||d.isError===true){errors++;phase='error';span=now+1020}
        else {phase='returning';span=now+485;receipt=now}
        break;
      }
      case 'llm/retry':errors++;phase='error';span=now+1100;break;
      case 'llm/retry-started': phase='thinking';break;
      default:return;
    }
    if(type!=='assistant/live-chunk'||now-tick>95)accent=now;
    tick=now;serial++;
  }
  function read(now,status,inputs){
    const {mic=0,native=0,reading=false}=inputs;
    const running=status?.running??active;

    const pending=status?.pendingInteraction!=null||attention;
    let mode=pending?'hold':running?(lanes.size?'tool':phase==='idle'?'thinking':phase):
      now-finishedAt<1780?finishing:'idle';
    if((mode==='error'||mode==='returning')&&running&&now>span)mode='thinking';
    if((mode==='writing'||mode==='planning')&&now-lastDelta>1750)mode='thinking';
    if(!running&&!pending&&active&&now-tick<165&&now>0)mode=lanes.size?'tool':phase;

    if(running&&!pending&&mode!=='error'&&mode!=='writing'&&!lanes.size){
      if(now-dispatch<660)mode='tool';
      else if(now-Math.max(receipt,dispatch+660)<490&&Number.isFinite(receipt))mode='returning';
    }
    const spoken=Math.min(1,Math.max(Number.isFinite(native)?native:0,Number.isFinite(mic)?mic:0,0));
    if(spoken>.072)lastSpeech=now+320;
    const speaking=spoken>.072||now<lastSpeech;
    const listening=speaking||reading;

    const voice=Math.max(spoken, reading ? .37+.18*Math.sin(now*.012)+.12*Math.sin(now*.022) : 0);
    echo=Math.max(0,Math.min(1,(voice-lastLevel)*2.1)); lastLevel=voice;
    const strength=stream*Math.exp(-Math.max(0,now-lastDelta)/370);
    const idle=mode==='idle'||mode==='done'||mode==='hold';
    const work=+(mode==='tool'), report=+(mode==='writing'), fault=+(mode==='error');
    const thinking=mode==='thinking'?1:mode==='planning'?.71:0;
    const scene=({idle:0,thinking:1,tool:2,writing:3,error:4,returning:5,planning:6,hold:12,done:5})[mode]??0;
    const label=pending?'hold':speaking?'voice':reading?'read':mode;
    let bits=0;if(work)for(const lane of lanes.values())bits|=1<<lane;
    if(work&&!bits)bits=1<<route;
    const hit=Math.max(echo,Math.max(0,1-(now-accent)/510));
    return {mode,label,level:voice,calls:work?lanes.size:0,step,

      frame:{scene:idle&&listening&&!pending?3:scene,turn:pass,serial,sent,back,errors,chunks:pieces,
        lanes:bits,route,reply,calls:work*Math.min(6,Math.max(1,lanes.size)),waiting:idle&&!listening?1:0,
        fault,thought:thinking,opening:work?1:listening?.48+.52*voice:idle?.14:report?.78:.56,
        script:work?(jobs.size?1:.63):0,slow:idle&&!listening,work,textFlow:report||+reading,
        heat:Math.min(1,strength*.71+voice*.76+.33*work+.14*thinking),hit,voice,syllable:echo,
        velocity:Math.min(1.91,.54+thinking*.37+report*.52+work*.73+strength*.42+voice*.46),
        beats:.16+thinking*.31+work*.71+strength*.82+voice*.56}
    };
  }
  return {accept,read};
}

function hookSession(ctx,id,now){
  let pulse=createPulse(),off,source,revision,ended=false;
  const readStatus=()=>{try{return id?ctx.uiSession.sessionStatus.getSnapshot().get(id):undefined}catch{return undefined}};
  function bind(){
    if(!id||ended)return;
    let next;try{next=ctx.sessions.binding(id)?.eventSource}catch{return}
    if(source===next)return;
    off?.();off=undefined;source=next;pulse=createPulse();
    if(!source)return;
    revision=source.getSnapshot()?.revision;
    const callback=()=>{
      if(ended)return;
      let snap;
      try{snap=source.getSnapshot()}catch{return}
      if(!snap||snap.revision!=null&&snap.revision===revision)return;
      revision=snap.revision;
      if(snap.change?.kind==='replace'){pulse=createPulse();return}
      if(snap.change?.kind!=='append')return;
      const t=now();
      for(const entry of snap.change.entries??[])pulse.accept(entry,t);
    };
    off=source.subscribe(callback);
  }
  bind();
  return {measure(t,audio,child=false){
      const status=readStatus();
      return pulse.read(t,child&&status?.running==null?{running:true}:status,audio);
    },
    bind,stop(){ended=true;off?.();source=off=undefined}};
}

function workLoad(seconds,children,other){
  const t=Math.max(0,Math.min(1,(seconds-6)/44));
  const duration=t*t*(3-2*t);
  return Math.min(1,.62*duration+.22*Math.min(5,children)+.05*Math.min(2,Math.max(0,other-1)));
}

function activeChildren(sessions,statuses,list){
  const children=new Set();
  const byId=list?.byId;
  if(byId)for(const id of Object.keys(byId)){
    const item=byId[id],status=statuses.get(id);
    if(item?.origin==='subagent'&&status?.pendingInteraction==null&&(status?.running??item.running))children.add(id);
  }
  for(const [id,status]of statuses){
    if(byId?.[id]?.origin||status?.pendingInteraction!=null||!status?.running)continue;
    const address=sessions?.subagentAddress?.(id);
    if(address&&address.mode!=='external')children.add(id);
  }
  return children;
}

function activityBus(ctx,now){
  const table=ctx.uiSession.sessionStatus,rows=new Map(),quiet=createPulse(),audio=createPulse();
  const weights={error:9,tool:8,returning:7,planning:6,writing:5,thinking:4,hold:3,done:2,idle:0};
  let focus,closed=false,elected,pass,epoch=0,lastMap,lastBind=-Infinity,completion=0,failed=false;
  let lastList,children=new Set();
  const live=s=>!!(s?.running||s?.pendingInteraction!=null);
  function refresh(force=false){
    if(closed)return;
    const t=now(),snapshot=table.getSnapshot();
    const list=ctx.sessions?.list?.getSnapshot?.();
    if(force||snapshot!==lastMap||list!==lastList){
      children=activeChildren(ctx.sessions,snapshot,list);
      lastMap=snapshot;lastList=list;
      for(const [id,s]of snapshot){
        if(live(s)&&!rows.has(id))rows.set(id,{hook:hookSession(ctx,id,now)});
      }
      for(const id of children)if(!rows.has(id))rows.set(id,{hook:hookSession(ctx,id,now)});
      if(focus&&!rows.has(focus))rows.set(focus,{hook:hookSession(ctx,focus,now)});
      for(const [id,row]of rows){
        const status=snapshot.get(id),active=live(status)||children.has(id);
        if(row.busy&&!active){
          completion=t+1350;failed=!!status?.completionFailed;row.until=t+1800;
        }
        if(!active)row.started=undefined;
        row.busy=active;
      }
    }
    for(const [id,row]of rows){
      if(!row.busy&&focus!==id&&!(row.until>t)){
        row.hook.stop();rows.delete(id);
      }else if(force||t-lastBind>=460)row.hook.bind();
    }
    if(force||t-lastBind>=460)lastBind=t;
  }
  const unsubscribe=table.subscribe(()=>refresh(true));
  refresh(true);
  return {
    focus(id){if(focus===id)return;focus=id;refresh(true)},
    measure(t,input){
      refresh();
      const sound=audio.read(t,undefined,input);
      let best,chosen,score=-1,total=0,foreground=false,attention=0;
      let heat=0,thought=0,work=0,textFlow=0,calls=0,longest=0;
      for(const [id,row]of rows){
        const x=row.hook.measure(t,{},children.has(id));
        const busy=row.busy||!['idle','done','error'].includes(x.mode);
        if(busy&&(x.mode==='thinking'||x.mode==='planning')){
          if(row.started==null||x.frame.turn>row.turn)row.started=t;
          row.turn=x.frame.turn;
          longest=Math.max(longest,(t-row.started)/1000);
        }else row.started=undefined;
        if(busy){
          total++;if(id===focus)foreground=true;
          if(x.mode==='hold')attention++;
          heat=Math.max(heat,x.frame.heat);work=Math.max(work,x.frame.work);
          thought=Math.max(thought,x.frame.thought);textFlow=Math.max(textFlow,x.frame.textFlow);
          calls+=x.calls;
        }
        const rank=(busy?20:0)+(weights[x.mode]??0)+(id===elected?.15:0);
        if(rank>score&&x.mode!=='idle'){best=x;chosen=id;score=rank}
      }
      if(!best&&t<completion){
        best=quiet.read(t,null,{});
        best.mode=best.label=failed?'error':'done';
        Object.assign(best.frame,{scene:failed?4:5,fault:failed?1:0});
      }
      const signal=best||quiet.read(t,null,{}),f=signal.frame;
      if(chosen!==elected||pass!==f.turn){elected=chosen;pass=f.turn;epoch++}
      f.turn=epoch;
      signal.tasks=total;signal.background=total>0&&!foreground;
      signal.pending=attention;
      f.load=total>attention&&!f.slow?workLoad(longest,children.size,total-children.size-attention):0;
      if(total){
        signal.calls=Math.max(signal.calls,calls);
        f.heat=Math.min(1,Math.max(f.heat,heat)+.018*Math.min(3,total-1));
        f.work=Math.max(work,f.work);f.thought=Math.max(thought*.56,f.thought);
        f.textFlow=Math.max(textFlow*.65,f.textFlow);
      }
      if(sound.label==='voice'||sound.label==='read'){
        if(signal.label!=='hold')signal.label=sound.label;
        signal.level=sound.level;
        f.voice=sound.frame.voice;f.syllable=sound.frame.syllable;
        f.slow=false;f.waiting=0;
        for(const k of ['heat','hit','opening','textFlow','velocity','beats'])f[k]=Math.max(f[k],sound.frame[k]);
        if(!total)f.scene=sound.frame.scene;
      }
      return signal;
    },
    close(){closed=true;unsubscribe();for(const {hook}of rows.values())hook.stop();rows.clear();lastMap=lastList=null;children.clear()}
  };
}
