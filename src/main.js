function readingHeight(height,composer,width,large){
  const free=Math.max(0,height-composer);
  const small=width<540;
  const preferred=Math.round(free*(large?.43:small?.17:.205));
  const limit=Math.min(large?308:166,Math.floor(free-(large?248:224)),Math.floor(height*(large?.36:.20)));
  return Math.max(40,Math.min(limit,Math.max(small?64:72,preferred)));
}

function makeAureon(React,art,sheet){
  const {createElement:h,useRef,useState,useLayoutEffect,useEffect}=React;
  const icon=(name)=>{
    const marks={
      orbital:'M21 10a9.1 9.1 0 1 1-7-7M14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM2.5 17.5C-1 24 7.2 22.8 15.2 15.2S25.4-.7 17 2.9C10.4 5.7 6 10 2.5 17.5Z',
      stop:'M8 5v14M16 5v14',play:'M6 4.5 19 12 6 19.5Z',
      center:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5m12-3a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
      on:'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0Zm-4 5a7 7 0 0 0 14 0M12 18v3m-3 0h6',
      off:'M3 3l18 18M9 5.5a3 3 0 0 1 6 .5v4.5M9 10v1a3 3 0 0 0 4 2.8M5 11a7 7 0 0 0 11.9 5M19 11q0 1.1-.3 1.9M12 18v3M9 21h6',
      fold:'M5 5h14m-12 9 5-5 5 5m-10 5 5-5 5 5',
      enlarge:'M5 9V5h4m6 0h4v4m0 6v4h-4m-6 0H5v-4',
      reduce:'M9 5v4H5m14 0h-4V5m0 14v-4h4M5 15h4v4'
    };
    return h('svg',{viewBox:'0 0 24 24',fill:'none',className:name==='orbital'?'ae-logo':undefined,
      stroke:'currentColor',strokeWidth:name==='orbital'?1.45:1.7,strokeLinecap:'round',strokeLinejoin:'round',
      'aria-hidden':true},h('path',{d:marks[name]}))
  };
  const stateNames={
    idle:['待机','STANDBY'],thinking:['思考中','REASONING'],planning:['准备调用','PLANNING'],
    writing:['正在回答','STREAMING'],tool:['调用工具','TOOLS'],returning:['结果返回','RETURN'],
    error:['运行异常','ERROR'],done:['已完成','COMPLETE'],hold:['等待确认','ATTENTION'],
    voice:['正在聆听','VOICE'],read:['正在朗读','PLAYBACK'],paused:['画面已暂停','PAUSED']
  };
  function apply(ctx){
    const globe=sharedField(art),bus=activityBus(ctx,()=>performance.now());
    ctx.on('dispose',()=>{bus.close();globe.close()});
    function Stage({onFold,hero,scheme,large,onSize}){
      const ref=useRef(),control=useRef({});
      const [name,setName]=useState('idle'), [micro,setMic]=useState('off');
      const [paused,setPaused]=useState(globe.paused),[tip,setTip]=useState('');
      const [detail,setDetail]=useState('');
      useLayoutEffect(()=>{
        const stage=ref.current,root=stage.closest('[data-conversation-content]');
        if(!root||root.dataset.conversationVariant==='embedded')return;
        const inactive=()=>document.hidden||!stage.isConnected;
        const leds=[...stage.querySelectorAll('.ae-led i')];
        let disposed=false,id,last='',lastN,timer,tipTimer;
        const api={pause:globe.paused};
        const surface=globe.claim(stage,p=>{api.pause=p;setPaused(p)});
        const now=()=>performance.now();
        const meter=audioMeter(state=>{
          if(disposed)return;
          setMic(state);
          clearTimeout(tipTimer);
          setTip(({on:'音量响应已开启 · 仅本地测量，不录音、不转文字',opening:'等待麦克风权限，再次点击可取消',
            denied:'未获麦克风权限，模型响应仍可用',unavailable:'麦克风暂不可用，模型响应仍可用'})[state]||'');
          if(state!=='opening')tipTimer=setTimeout(()=>setTip(''),3600);
        });
        Object.assign(api,{surface,meter});
        control.current=api;
        function connect(){
          const next=root.getAttribute('data-conversation-session')||undefined;
          if(id!==next)meter.close();
          id=next;if(surface.active)bus.focus(next);
        }
        const watch=new MutationObserver(connect);
        watch.observe(root,{attributes:true,attributeFilter:['data-conversation-session']});
        function update(){
          clearTimeout(timer);if(disposed||inactive())return;
          const t=now();
          if(!surface.active){timer=setTimeout(update,220);return}
          if(bus)bus.focus(id);
          const signal=bus.measure(t,{...nativeVoice(root),mic:meter.read()});
          const label=api.pause?'paused':signal.label;
          if(label!==last){setName(label);last=label}
          const sub=api.pause?'':signal.tasks>1?signal.tasks+' 个任务':signal.background?'后台':
            label==='tool'&&signal.calls>1?signal.calls+' 个工具':'';
          if(sub!==lastN){lastN=sub;setDetail(sub)}
          const f=signal.frame,v=api.pause?0:Math.max(signal.level,f.heat*.87,signal.mode==='thinking'?.24:0);
          for(let j=0;j<leds.length;j++){
            const a=3+(j===2?14:j===1||j===3?10:7)*Math.min(1,v*(1+.27*Math.cos(t*.019+j*1.6)));
            const size=Math.round(a)+'px';if(leds[j].style.height!==size)leds[j].style.height=size;
          }
          if(!api.pause)surface.draw(signal);
          timer=setTimeout(update,api.pause?255:signal.frame.slow&&!api.monitor?78:36);
        }
        function visibility(){
          if(inactive()){clearTimeout(timer);meter.close()}else update();
        }
        function hide(){clearTimeout(timer);meter.close()}
        const stopMeter=()=>meter.close();stage.addEventListener('ae-hidden',stopMeter);
        document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',hide);
        window.addEventListener('pageshow',visibility);
        api.update=update;connect();update();
        return ()=>{
          disposed=true;clearTimeout(timer);clearTimeout(tipTimer);watch.disconnect();
          document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',hide);
          window.removeEventListener('pageshow',visibility);
          stage.removeEventListener('ae-hidden',stopMeter);meter.close();surface.stop();control.current={};
        };
      },[]);
      useLayoutEffect(()=>{control.current.surface?.palette(scheme)},[scheme]);
      useEffect(()=>{control.current.monitor=micro==='on'},[micro]);
      function toggle(){
        const c=control.current;
        c.pause=!paused;c.surface?.pause(c.pause);
        if(c.pause)c.meter?.close();setPaused(c.pause);c.update?.();
      }
      const b=(key,title,fn,pressed,extra='',caption='')=>h('button',{type:'button',className:'ae-btn '+extra,
        'aria-pressed':pressed,'aria-label':title,title,onClick:fn},icon(key),caption?h('span',null,caption):null);
      const listening=micro==='on'||micro==='opening';
      const [title,en]=stateNames[name]||stateNames.idle;
      const action='收起光球';
      return h('section',{ref,className:'ae-stage','data-aureon':'center','data-theme-mode':scheme,'data-state':name,'aria-label':'AUREON 光球'},
        h('div',{className:'ae-socket','aria-hidden':true}),
        h('div',{className:'ae-identity'},icon('orbital'),h('strong',null,'AUREON')),
        h('div',{className:'ae-tools'},
          b(listening?'on':'off',listening?'关闭麦克风响应':'开启麦克风音量响应，仅本地测量',()=>{
            if(paused)toggle();control.current.meter?.toggle()
          },listening),
          b('center','回到正面',()=>control.current.surface?.reset(),undefined,'ae-home'),
          b(paused?'play':'stop',paused?'继续动画':'暂停动画',toggle,paused),
          !hero&&b(large?'reduce':'enlarge',large?'缩小光球':'放大光球',onSize,large,'ae-size'),
          b('fold',action,onFold,undefined,'ae-chat',action)),
        h('div',{className:'ae-tip',role:'status'},tip),
        h('div',{className:'ae-state',role:'status'},
          h('div',{className:'ae-led','aria-hidden':true},[0,1,2,3,4].map(k=>h('i',{key:k}))),
          h('span',null,title),detail?h('em',null,detail):null,
          h('small',{'aria-hidden':true},en)));
    }

    function Frame({children,hero,useTheme}){
      const scheme=useTheme(snapshot=>snapshot.active.colorScheme);
      const [large,setLarge]=useState(false);
      const node=useRef();
      const [show,setShow]=useState(()=>{
        try{return localStorage.getItem('aureon.center.closed')!=='1'}catch{return true}
      }), [embedded,setEmbedded]=useState(false);
      function switchOpen(visible){
        setShow(visible);
        try{
          if(visible)localStorage.removeItem('aureon.center.closed');
          else localStorage.setItem('aureon.center.closed','1');
        }catch{}
      }
      const open=show&&!embedded;
      useLayoutEffect(()=>{
        const host=node.current,root=host?.closest('[data-conversation-content]');
        if(!root)return;
        setEmbedded(root.dataset.conversationVariant==='embedded');
        const seat=root.querySelector('[data-composer-seat]');
        if(!seat||hero||!open)return;
        const resize=()=>{
          const area=root.getBoundingClientRect();
          const size=readingHeight(area.height,seat.getBoundingClientRect().height,area.width,large);
          const px=size+'px';
          if(host.style.getPropertyValue('--ae-strip')!==px)host.style.setProperty('--ae-strip',px);
        };
        const observer=new ResizeObserver(resize);
        observer.observe(root);observer.observe(seat,{box:'border-box'});resize();
        return ()=>observer.disconnect();
      },[open,hero,large]);
      return h('div',{ref:node,'data-aureon-host':open?hero?'hero':'active':'off'},
        h('style',null,sheet),
        open?h(Stage,{hero,scheme,large,onSize:()=>setLarge(v=>!v),onFold:()=>switchOpen(false)}):!embedded?
          h('button',{type:'button',className:'ae-open '+(hero?'ae-float':'ae-rail'),title:'显示 AUREON 光球','aria-label':'显示 AUREON 光球',
            onClick:()=>switchOpen(true)},icon('orbital'),h('span',null,'AUREON')):null,
        children);
    }
    ctx.slots.inject('conversation.hero.frame',()=>ctx.slots.register({
      name:'conversation.hero.frame',id:'aureon.center',order:70
    },Frame));
  }
  return {inject:['slots','sessions','uiSession','uiSession.sessionStatus','theme'],apply};
}
