import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const src=read('src/field.js');
const engine=runInNewContext(src.replace(
  'expose({render,buildMesh,project})',
  'expose({render,buildMesh,project,vaneSample,vaneTracks,cineFrame})'
)+'\nfieldWorker(parts=>parts)');
const {buildMesh,project,vaneSample,vaneTracks,cineFrame}=engine;

test('specialized shaders never split endpoints or triangle faces',()=>{
  const match=src.match(/const familyOf=([^;]+);/);
  assert(match);
  const familyOf=runInNewContext('('+match[1]+')');
  const {parts,total}=buildMesh(project);
  const seen=new Set();
  assert.ok(total>100000);
  for(const [i,part] of parts.entries()){
    const width=[2,1,3,2][i];
    assert.equal(part.length%(width*8),0);
    assert.ok(part.every(Number.isFinite));
    const family=k=>familyOf(part[k*8+3],part[k*8+4]);
    for(let k=0;k<part.length/8;k++){
      assert.ok(part[k*8+3]>=20);
      const pass=family(k);
      assert.equal(pass,family(k-k%width));
      seen.add(pass);
    }
  }
  assert.deepEqual([...seen].sort(),[1,2,3,4,5,6,7,8]);
});

test('side vanes have two releases and an asymmetric trailing edge',()=>{
  const buf=new Float32Array(12*vaneTracks.length);
  function energy(tick){
    vaneSample(buf,cineFrame(tick));
    const e=[0,0];
    for(let p=0;p<buf.length;p+=12)e[+(buf[p]>0)]+=buf[p+7];
    assert.ok(buf.every(Number.isFinite));
    return e;
  }
  assert.deepEqual(energy(89),[0,0]);
  for(const t of [94,100]){
    const a=energy(t-1),b=energy(t),c=energy(t+1);
    assert.ok(b.every((x,i)=>x>a[i]&&x>c[i]));
    assert.deepEqual(b,energy(t+432));
  }
  assert.ok(energy(98)[0]>0&&energy(98)[1]===0);
  assert.ok(energy(106)[0]>0&&energy(106)[1]===0);
  assert.deepEqual(energy(111),[0,0]);
  for(let q=89;q<=111;q+=.25)energy(q);
});

test('the installed client registers a single native conversation frame',()=>{
  const meta=JSON.parse(read('package.json'));
  let module,slot,requests=0;
  const sandbox={performance:{now:()=>0},window:{__ModuleLoader__:{load(value){assert(!module);module=value}}}};
  runInNewContext(read('client.js'),sandbox);
  assert.equal(module.id,meta.name);
  const client=module.factory(name=>{assert.equal(name,'react');return {}});
  let dispose,off=false;
  client.apply({uiSession:{sessionStatus:{getSnapshot:()=>new Map(),subscribe:()=>()=>{off=true}}},
    on(name,fn){assert.equal(name,'dispose');dispose=fn},slots:{
    inject(name,f){requests++;assert.equal(name,'conversation.hero.frame');f()},
    register(spec,view){slot=spec.name;assert.equal(typeof view,'function')}
  }});
  assert.equal(slot,'conversation.hero.frame');
  assert.equal(requests,1);
  dispose();assert.equal(off,true);
  assert.ok(!meta.dependencies);
  assert.match(read('cordis.patch.yml'),/@local\/dsh-aureon/);
  for(const k of ['prepare','preinstall','install','postinstall'])assert.ok(!meta.scripts[k]);
});
