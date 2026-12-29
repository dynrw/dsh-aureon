import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const src=readFileSync(new URL('../src/field.js',import.meta.url),'utf8');
const {choreographer,workingFrames,cineFrame,scorePack,cineRandom}=runInNewContext(src.replace(
  'expose({render,buildMesh,project})',
  'expose({render,buildMesh,project,choreographer,workingFrames,cineFrame,scorePack,cineRandom})'
)+'\nfieldWorker(parts=>parts)');

function sample(plan,calm=0){
  const v=new Float32Array(108);
  scorePack(v,146,1,null,.48,0,1,false);
  plan.vary(v,calm);
  assert.ok(v.every(Number.isFinite));
  return [5,6,7,9,11,16,20,32,65,69,96].map(i=>v[i]);
}
test('working clock preserves shot timing at 12, 30, 60 and 144Hz',()=>{
  for(const rate of [12,30,60,144]){
    for(const [a,b,seconds] of [[89,106,17*1001/24000],[142,171,29*1001/24000],
      [202,328,126*1001/24000],[344,408,2.44],[342,410,2.44+4*1001/24000],[480,495,15*1001/24000]]){
      let x=a;
      for(let i=0;i<seconds*rate;i++){
        x+=workingFrames(cineFrame(x),Math.min(1/rate,seconds-i/rate));
      }
      assert.ok(Math.abs(x-b)<1e-6);
    }
  }
});

test('load changes cadence with bounded acceleration, never scales global light',()=>{
  const p=choreographer(cineRandom(471));
  for(const demand of [0,.22,.62,1,5,0]){
    let speed=p.advance(0,{load:demand},0).speed,avg=0;
    for(let i=0;i<400;i++){
      const before=speed;
      speed=p.advance(.05,{load:demand},0).speed;
      assert.ok(speed>=.984&&speed<=1.30);
      assert.ok(Math.abs(speed-before)<.027);
      if(i>=200)avg+=speed/200;
    }
    assert.ok(Math.abs(avg-1-.30*Math.min(1,demand))<.022);
  }
  const x=choreographer(()=>.5),y=choreographer(()=>.5);
  for(let j=0;j<250;j++){
    x.advance(.04,{load:0},0);y.advance(.04,{load:1},0);
    const a=new Float32Array(108),b=new Float32Array(108);
    a.fill(1);b.fill(1);x.vary(a,0);y.vary(b,0);
    for(const k of [0,1,3,28,29,30,31,40,41,42,43])assert.equal(a[k],b[k]);
  }
});

test('small smooth variations break the repeated pose without random per-frame noise',()=>{
  let calls=0;
  const random=cineRandom(827);
  const plan=choreographer(()=>{calls++;return random()});
  const still=new Set();
  let previous=sample(plan),max=0;
  for(let i=0;i<360*32;i++){
    plan.advance(.05005,{load:.4},0);
    const pose=sample(plan);
    for(const k of [0,1,2,3,4,7,8,9])max=Math.max(max,Math.abs(pose[k]-previous[k]));
    previous=pose;
    if((i+1)%360===0)still.add(pose.map(x=>x.toFixed(3)).join(','));
  }
  assert.equal(still.size,32);
  assert.ok(max>.001&&max<.025);
  assert.ok(calls<360*16);
  const n=calls;
  for(let j=0;j<300;j++)plan.advance(0,{load:0},0);
  assert.deepEqual(sample(plan),previous);assert.equal(calls,n);
});

test('idle stays wingless and sluggish even after a long burst of activity',()=>{
  const p=choreographer(cineRandom(95));
  const ref=sample(p,1);
  for(let i=0;i<400;i++)p.advance(.1,{load:1},0);
  const rates=new Set();
  for(let i=0;i<500;i++){
    const a=p.advance(.1,{load:1,slow:true},1);
    assert.equal(a.speed,1);assert.ok(a.restRate>=.921&&a.restRate<=1.079);
    rates.add(a.restRate.toFixed(3));
    assert.deepEqual(sample(p,1),ref);
  }
  assert.ok(rates.size>20);
  assert.ok(p.advance(.04,{load:0},0).speed<=1.0161);
});
