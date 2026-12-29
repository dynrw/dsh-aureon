import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../src/live.js',import.meta.url),'utf8');
const {createPulse,hookSession}=runInNewContext(source+'\n({createPulse,hookSession})');

test('short tools get an outgoing and a return interval without delaying new text',()=>{
  const p=createPulse();
  const read=t=>p.read(t,null,{});
  assert.equal(read(0).mode,'idle');
  p.accept({type:'turn/start',seq:1},0);
  assert.equal(read(1).frame.scene,1);
  p.accept({event:{type:'assistant/live-chunk',seq:2,data:{chunk:{type:'tool-call-delta'}}}},5);
  assert.equal(read(7).frame.scene,6);
  p.accept({type:'tool/call',seq:3,data:{callId:'job'}},10);
  p.accept({type:'tool/result',seq:4,data:{message:{toolCallId:'job'}}},68);
  p.accept({type:'step/start',seq:5},85);
  assert.equal(read(100).mode,'tool');
  assert.equal(read(612).frame.scene,2);
  assert.equal(read(705).mode,'returning');
  p.accept({type:'assistant/live-chunk',seq:6,data:{chunk:{type:'text-delta'}}},720);
  assert.equal(read(721).mode,'writing');
  assert.equal(read(750).frame.scene,3);
  p.accept({type:'turn/end',seq:7,data:{reason:{kind:'completed'}}},821);
  assert.equal(read(822).mode,'done');
  assert.equal(read(2680).mode,'idle');
});

test('concurrent jobs deduplicate, track lanes and do not transport message fields',()=>{
  const p=createPulse();
  p.accept({type:'turn/start'},1);
  const packet={type:'tool/call',seq:1,data:{callId:'dummy-a',args:{input:'fixture'}}};
  p.accept(packet,20);p.accept(packet,21);
  p.accept({type:'job/registered',data:{jobId:'j',callId:'dummy-a'}},22);
  p.accept({type:'tool/call',data:{callId:'dummy-b'}},50);
  const v=p.read(60,null,{mic:.4});
  assert.equal(v.frame.sent,2);assert.equal(v.frame.lanes,3);assert.equal(v.label,'voice');
  assert.equal(v.frame.scene,2);
  assert.ok(Object.values(v.frame).every(n=>typeof n==='boolean'||Number.isFinite(n)));
  assert.doesNotMatch(JSON.stringify(v),/dummy|fixture/);
  p.accept({type:'job/settled',data:{jobId:'j'}},77);
  assert.equal(p.read(78,null,{}).calls,1);
  p.accept({type:'tool/result',data:{callId:'dummy-b',isError:true}},90);
  assert.equal(p.read(91,null,{}).mode,'error');
  p.accept({type:'approval/asked'},100);
  assert.equal(p.read(101,null,{}).mode,'hold');
  p.accept({type:'approval/decided'},140);
  p.accept({type:'turn/end',data:{reason:{kind:'error'}}},144);
  assert.equal(p.read(148,null,{}).frame.fault,1);
  p.accept({type:'turn/start'},170);
  const next=p.read(175,null,{});
  assert.equal(next.mode,'thinking');assert.equal(next.frame.sent,0);assert.equal(next.frame.back,0);
});

test('native playback, input envelope, and model state are independent',()=>{
  const p=createPulse();
  assert.equal(p.read(0,null,{reading:true}).label,'read');
  assert.equal(p.read(5,null,{native:.8}).level,.8);
  assert.equal(p.read(15,null,{}).label,'voice');
  const v=p.read(350,{running:true},{native:NaN});
  assert.equal(v.label,'thinking');assert.equal(v.frame.voice,0);
  assert.equal(p.read(380,{running:true,pendingInteraction:{}},{mic:.3}).label,'hold');
});

test('bind only the foreground stream; rebinding and unmount discard stale data',()=>{
  let n=0,clock=5,snap={revision:1,change:{kind:'append',entries:[{type:'turn/start'}]}};
  const listeners=new Set();
  const source={getSnapshot:()=>snap,subscribe(f){listeners.add(f);return ()=>listeners.delete(f)}};
  const ctx={sessions:{binding(key){assert.equal(key,'pane');return {eventSource:source}}},
    uiSession:{sessionStatus:{getSnapshot:()=>new Map()}}};
  const view=hookSession(ctx,'pane',()=>++clock);
  const send=(kind,entries=[])=>{
    snap={revision:++n+1,change:{kind,entries}};for(const f of listeners)f()
  };
  view.bind();assert.equal(listeners.size,1);
  assert.equal(view.measure(5,{}).mode,'idle');
  send('append',[{type:'turn/start'}]);assert.equal(view.measure(11,{}).mode,'thinking');
  send('replace',[{type:'turn/start'}]);assert.equal(view.measure(18,{}).mode,'idle');
  view.stop();view.bind();assert.equal(listeners.size,0);
});
