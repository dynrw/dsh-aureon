import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const text=readFileSync(new URL('../src/live.js',import.meta.url),'utf8');
const activity=runInNewContext(text+'\nactivityBus');
function fixture(byId={},addresses={},initial={}){
  const list={byId};
  let table=new Map(Object.entries(initial)),time=20;
  const statuses=new Set(),bindings=new Map(),requests=new Set();
  function session(id){
    const users=new Set();let snap={revision:0};
    const channel={subscribe(f){users.add(f);return ()=>users.delete(f)},getSnapshot(){return snap}};
    bindings.set(id,{eventSource:channel});
    return {users,send(event){snap={revision:snap.revision+1,change:{kind:'append',entries:[event]}};users.forEach(f=>f())}};
  }
  const ctx={uiSession:{sessionStatus:{getSnapshot:()=>table,subscribe(f){statuses.add(f);return ()=>statuses.delete(f)}}},
    sessions:{list:{getSnapshot:()=>list},subagentAddress:id=>addresses[id],binding(id){requests.add(id);return bindings.get(id)}}};
  const bus=activity(ctx,()=>time);
  function change(pairs){
    table=new Map(Object.entries(pairs));
    statuses.forEach(f=>f());
  }
  return {bus,change,bindings,session,statuses,requests,read(delta=35,audio={}){time+=delta;return bus.measure(time,audio)}};
}
const busy={running:true},idle={running:false};

test('active task outlives the selected chat; inactive histories stay unopened',()=>{
  const x=fixture(),a=x.session('A');
  x.bus.focus('A');x.change({A:busy,B:idle,closed:idle});
  a.send({type:'turn/start'});a.send({type:'tool/call',data:{callId:'one'}});
  const first=x.read();
  assert.equal(first.mode,'tool');
  x.bus.focus('B');const next=x.read();
  assert.equal(next.mode,'tool');assert.ok(next.background);
  assert.equal(next.frame.turn,first.frame.turn);
  assert.ok(!x.requests.has('closed'));
  x.change({A:idle,B:idle,closed:idle});
  assert.notEqual(x.read(400).mode,'tool');
  assert.equal(x.read(2000).mode,'idle');
  x.bus.close();assert.equal(a.users.size,0);assert.equal(x.statuses.size,0);
});

test('concurrent tools, response, voice and completion merge without passing message contents',()=>{
  const x=fixture(),a=x.session('A'),b=x.session('B');
  x.bus.focus('B');x.change({A:busy,B:busy});
  a.send({type:'turn/start'});a.send({type:'tool/call',data:{callId:'two'}});
  b.send({type:'turn/start'});b.send({type:'assistant/live-chunk',data:{chunk:{type:'text-delta',delta:'private fixture'}}});
  let y=x.read();assert.equal(y.tasks,2);assert.equal(y.frame.work,1);
  assert.ok(y.frame.textFlow>0);assert.ok(!JSON.stringify(y).includes('private fixture'));
  y=x.read(100,{reading:true});assert.equal(y.label,'read');assert.ok(y.frame.voice>0);
  x.change({A:idle,B:busy});y=x.read(450);assert.equal(y.tasks,1);assert.equal(y.mode,'writing');
  x.change({A:idle,B:idle});assert.equal(x.read(2300).mode,'idle');
  x.bus.close();assert.equal(a.users.size+b.users.size,0);
});

test('status-only background work remains visible without loading a transcript',()=>{
  const x=fixture();x.change({other:busy,waiting:{pendingInteraction:{}}});
  const now=x.read();assert.equal(now.tasks,2);assert.equal(now.pending,1);assert.equal(now.background,true);
  x.change({other:idle,waiting:{pendingInteraction:{}}});assert.equal(x.read(300).mode,'hold');
  x.change({other:idle});assert.equal(x.read(3000).mode,'idle');
  x.bus.close();
});

test('sustained thinking rises gradually and survives focus changes and reattachment',()=>{
  const x=fixture(),a=x.session('A');
  x.bus.focus('A');x.change({A:busy,B:idle});
  a.send({type:'turn/start'});
  assert.equal(x.read().frame.load,0);
  assert.equal(x.read(6000).frame.load,0);
  assert.equal(x.read(22000).frame.load,.31);
  x.bus.focus('B');
  x.bindings.delete('A');
  const after=x.read(5000);
  assert.ok(after.background&&after.frame.load>.31);
  assert.equal(x.read(19000).frame.load,.62);
  const next=x.session('A');
  assert.equal(x.read(1000).frame.load,.62);
  next.send({type:'turn/start'});
  assert.equal(x.read().frame.load,0);
  x.change({A:{running:true,pendingInteraction:{}}});
  assert.equal(x.read(74000).frame.load,0);
  x.change({A:idle});assert.equal(x.read(2000).frame.load,0);
  x.bus.close();
});

test('only active local children contribute; status overrides fallback and each id counts once',()=>{
  const child={origin:'subagent',running:true};
  const x=fixture({A:{origin:'user'},live:child,listOnly:child,finished:child,pending:child},
    {local:{mode:'shared'},external:{mode:'external'}},{finished:idle,pending:{running:true,pendingInteraction:{}}});
  x.bus.focus('A');
  x.change({A:busy,live:busy,finished:idle,pending:{running:true,pendingInteraction:{}}});
  const first=x.read();
  assert.equal(first.tasks,4);
  assert.equal(first.pending,1);
  assert.equal(first.frame.load,.44);
  assert.ok(!x.requests.has('finished'));
  x.change({A:busy,live:idle,finished:idle,pending:idle,listOnly:idle,local:busy});
  assert.equal(x.read(250).frame.load,.22);
  x.change({A:busy,live:idle,finished:idle,pending:idle,listOnly:idle,external:busy});
  assert.equal(x.read(250).frame.load,.05);
  x.change({A:busy,live:busy,finished:busy,pending:busy,listOnly:busy,local:busy});
  assert.equal(x.read(270).frame.load,1);
  assert.equal(x.read(100000).frame.load,1);
  x.change({live:idle,finished:idle,pending:idle,listOnly:idle});
  const end=x.read(3000);assert.equal(end.mode,'idle');assert.equal(end.frame.load,0);
  x.bus.close();
});

test('parallel tools are not child agents and do not accrue thinking time',()=>{
  const x=fixture(),a=x.session('A');
  x.change({A:busy});a.send({type:'turn/start'});x.read();
  for(let i=0;i<10;i++)a.send({type:'tool/call',data:{callId:String(i)}});
  x.read();const m=x.read(90000);
  assert.equal(m.mode,'tool');assert.equal(m.tasks,1);
  assert.equal(m.frame.load,0);assert.equal(m.calls,10);x.bus.close();
});
