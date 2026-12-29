function createSurface(art){
  const blank=document.createElement('div');
  let stage=blank;
  const shell=document.createElement('div'),space=document.createElement('canvas');
  const film=document.createElement('div'),photo=document.createElement('img');
  shell.className='ae-field';space.className='ae-space';film.className='ae-layers';
  photo.alt='';photo.draggable=false;film.append(photo);shell.append(film);
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');canvas.className='ae-gl';shell.append(canvas);
  let closing=false,worker,url,lit=false,paused=false,visible=false,rendering=false,enabled=false,attempted=false;
  let edge=0,w=0,h=0,dimension=0,last=-1,raf=0;
  let paper,iris;
  let drag=null,dx=0,dy=0,tx=0,ty=0,lastTick=0,pulse=0,idleTime=0;
  let current,latest=null,load=0,drift=1,goal=1,until=0;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  stage.dataset.render='preview';
  function stars(){
    const cw=stage.clientWidth,ch=stage.clientHeight;if(!cw||!ch)return;
    const q=Math.min(devicePixelRatio||1,1.6);
    space.width=Math.ceil(cw*q);space.height=Math.ceil(ch*q);
    const c=space.getContext('2d');if(!c)return;
    c.scale(q,q);let seed=1537;
    const n=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
    for(let i=0;i<Math.min(1350,cw*ch/744);i++){
      const x=n()*cw,y=n()*ch,s=n(),radius=Math.hypot((x-cw/2)/ch,(y-ch/2)/ch);
      if(radius<.37&&n()<.85)continue;
      const a=(.08+.64*n()**2)*Math.min(1,y/55,(ch-y)/65)*(ch<330?.34:1);
      c.fillStyle=paper?(i%5?'rgba(93,115,137,'+(a*.62)+')':'rgba(206,124,42,'+(a*.78)+')'):
        i%13?'rgba(170,209,245,'+a+')':'rgba(255,189,106,'+a+')';
      if(s>.976){
        const m=2.2+s;
        c.fillRect(x-m,y,m*2,.5);c.fillRect(x,y-m,.5,m*2);
      }
      c.beginPath();c.arc(x,y,.29+.86*s*s,0,Math.PI*2);c.fill();
    }
  }
  function measure(){
    if(stage===blank||!stage.parentElement)return;
    const x=stage.clientWidth,y=stage.clientHeight;
    if(!x||!y||w===x&&h===y)return;
    w=x;h=y;
    const extent=Math.min(w/1.32,h*(h<300?.962:.968),994,
      stage.parentElement.dataset.aureonHost==='active'?Math.max(32,(w-(w<360?160:w<590?224:328))/1.32):994);
    shell.style.width=(extent*1.32).toFixed(2)+'px';shell.style.height=extent.toFixed(2)+'px';
    const q=Math.min(1.76,Math.max(1.24,devicePixelRatio||1));
    edge=Math.max(304,Math.min(1150,Math.round(extent*q)));
    dimension=extent;stars();send(true);
  }
  function disposeWorker(){
    if(url){URL.revokeObjectURL(url);url=null}
    worker?.terminate();worker=null;
  }
  function fallback(){
    if(closing)return;
    disposeWorker();lit=false;
    if(!iris){
      iris=photo.cloneNode(false);
      iris.className='ae-iris';film.append(iris);
    }
    stage.dataset.render='lite';delete stage.dataset.fps;
    lead();
  }
  function launch(){
    if(closing||stage===blank||attempted||!visible||document.hidden||!enabled||paused)return;
    attempted=true;
    if(typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined'||!canvas.transferControlToOffscreen){fallback();return}
    try{
      const off=canvas.transferControlToOffscreen();
      url=URL.createObjectURL(new Blob(['(',fieldWorker.toString(),')();'],{type:'text/javascript'}));
      worker=new Worker(url,{name:'AureonField'});
      worker.onmessage=({data})=>{
        if(closing||!worker)return;
        if(url){URL.revokeObjectURL(url);url=null}
        if(data.error){fallback();return}
        if(data.stage!=null)stage.dataset.scene=String(data.stage);
        if(data.fps>0)stage.dataset.fps=String(data.fps);
        if(data.ready){
          lit=true;
          stage.dataset.vertices=String(data.vertices);
          stage.dataset.render='volume';send(true);
        }
      };
      worker.onerror=e=>{e.preventDefault();fallback()};
      worker.onmessageerror=fallback;
      worker.postMessage({canvas:off},[off]);
    }catch{fallback()}
  }
  function send(force=false){
    if(!current||!edge||closing)return;
    const away=!visible||stage===blank||document.hidden;
    const still=paused;
    const f=current.frame;
    const data={...f,x:dx,y:dy,light:paper?1:0,size:edge,ratio:1.32,camera:1.075,away,still,reduced:reduced.matches};
    if(worker&&(force||lit||!rendering||away!==latest?.away||still!==latest?.still)){
      worker.postMessage({frame:data});rendering=true
    }
    latest=data;
    if(!lit||drag||Math.abs(dx-tx)+Math.abs(dy-ty)>.001)lead();
  }
  function lead(){
    if(!raf&&!closing&&!document.hidden&&visible)raf=requestAnimationFrame(anim);
  }
  function anim(t){
    raf=0;if(closing||!visible||document.hidden||!latest)return;
    const dt=Math.min(68,t-lastTick||0)/1000;lastTick=t;
    const f=latest;
    if(!lit&&!f.still){
      if(t>=until){until=t+1900+Math.random()*2800;goal=.989+Math.random()*.022}
      drift+=(goal-drift)*(1-Math.exp(-dt*1.1));
      load+=((f.load||0)-load)*(1-Math.exp(-dt*1.2));
      idleTime+=dt*(.74+.66*f.thought+1.04*f.work+.72*f.textFlow+1.7*f.voice)*Math.min(1.30,drift*(1+.30*load));
    }
    if(drag||Math.abs(dx-tx)+Math.abs(dy-ty)>.001){
      dx+=(tx-dx)*.25;dy+=(ty-dy)*.25;send();
    }
    if(lit)return;
    if(t-last>(f.slow?65:32)||last<0||f.still){
      last=t;
      if(!f.still)pulse+=((f.voice+.26*f.heat+.15*f.hit)-pulse)*.37;
      const a=idleTime,v=pulse,twist=dx*.125+dy*.058,breath=Math.sin(a);
      const angle=reduced.matches?.041*Math.sin(.37*a):twist+.057*Math.sin(.44*a)+v*.045*Math.sin(a*2);
      const scale=reduced.matches?1:1+.0065*breath+.034*v;
      const light=1+.061*breath+.34*v;
      photo.style.transform='rotate('+angle.toFixed(5)+'rad) scale('+scale.toFixed(5)+')';
      photo.style.filter='brightness('+light.toFixed(3)+')'+(f.fault?' hue-rotate(-26deg)':f.thought?' hue-rotate(5deg)':'');
    }
    if(iris){
      iris.style.transform='rotate('+(idleTime*(reduced.matches?.223:.293)).toFixed(5)+'rad)';
      iris.style.filter=photo.style.filter;
    }
    if(!f.still)lead();
  }
  function down(e){
    if(e.button||!e.isPrimary||reduced.matches||paused)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:tx,b:ty};shell.setPointerCapture(e.pointerId);
  }
  function move(e){
    if(!drag||e.pointerId!==drag.id)return;
    const q=3.2/Math.max(dimension,180),cap=v=>Math.max(-1.35,Math.min(1.35,v));
    tx=cap(drag.a+(e.clientX-drag.x)*q);ty=cap(drag.b+(e.clientY-drag.y)*q);
    lead();
  }
  function up(){drag=null}
  function center(){tx=ty=0;lead()}
  function resync(){ launch();send(true) }
  const handlers={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up,dblclick:center};
  for(const [key,fun]of Object.entries(handlers))shell.addEventListener(key,fun);
  const sizeWatch=new ResizeObserver(measure);
  const shown=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target!==stage||stage===blank)continue;
      visible=entry.isIntersecting;
      if(!visible)stage.dispatchEvent(new Event('ae-hidden'));
      resync();
    }
  });
  const setTheme=scheme=>{
    const light=scheme==='light';
    if(paper===light)return;
    paper=light;photo.src=art[paper?0:1];if(iris)iris.src=photo.src;stars();send(true);
  };
  function moveStage(to){
    for(const k of ['render','vertices','scene','fps']){
      if(stage.dataset[k]!==undefined)to.dataset[k]=stage.dataset[k];
      else delete to.dataset[k];
    }
    stage=to;
  }
  function park(){
    if(stage===blank)return;
    stage.dispatchEvent(new Event('ae-hidden'));
    visible=false;up();send(true);current=null;
    cancelAnimationFrame(raf);raf=0;lastTick=0;
    sizeWatch.disconnect();shown.disconnect();
    blank.append(space,shell);moveStage(blank);
  }
  function mount(next){
    if(stage===next)return;
    park();moveStage(next);
    next.querySelector('.ae-socket').append(space,shell);
    w=h=0;visible=true;
    setTheme(stage.dataset.themeMode);
    sizeWatch.observe(stage);shown.observe(stage);
    measure();resync();
  }
  reduced.addEventListener('change',resync);document.addEventListener('visibilitychange',resync);
  const warmTimer=setTimeout(()=>{enabled=true;resync()},120);
  return {mount,park,get paused(){return paused},draw(signal){current=signal;send()},palette:setTheme,
    reset:center,pause(flag){paused=flag;up();resync()},
    stop(){
      if(closing)return;
      park();closing=true;clearTimeout(warmTimer);cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange',resync);reduced.removeEventListener('change',resync);
      for(const [key,fun]of Object.entries(handlers))shell.removeEventListener(key,fun);
      disposeWorker();canvas.remove();shell.remove();space.remove();
    }};
}

function sharedField(art){
  const slots=[];
  let engine,closed=false;
  const active=()=>slots.at(-1);
  function mount(record){
    if(!record||closed)return;
    record.stage.removeAttribute('data-parked');
    engine.mount(record.stage);
    record.sync?.(engine.paused);
  }
  return {
    get paused(){return engine?.paused??false},
    claim(stage,sync){
      const record={stage,sync};
      const prior=active();
      if(prior)prior.stage.setAttribute('data-parked','');
      engine??=createSurface(art);slots.push(record);mount(record);
      const owned=()=>!closed&&active()===record;
      return {
        get active(){return owned()},
        draw(signal){if(owned())engine.draw(signal)},
        palette(scheme){if(owned())engine.palette(scheme)},
        pause(p){if(owned())engine.pause(p)},
        reset(){if(owned())engine.reset()},
        stop(){
          const n=slots.indexOf(record);if(n<0)return;
          const last=owned();slots.splice(n,1);
          if(last){engine.park();mount(active())}
        }
      };
    },
    close(){
      closed=true;slots.length=0;engine?.stop();engine=null;
    }
  };
}
