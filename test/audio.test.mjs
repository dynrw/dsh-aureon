import {test} from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/audio.js',import.meta.url),'utf8');
const api=context=>runInNewContext(src+'\n({levelOf,audioMeter,nativeVoice})',context);

test('local meter rejects static offset and limits overshoot',()=>{
  const {levelOf}=api({});
  assert.equal(levelOf([.5,.5,.5,.5]),0);
  assert.equal(levelOf([.003,-.003]),0);
  assert.ok(levelOf([.05,-.05])>levelOf([.02,-.02]));
  assert.equal(levelOf([1,-1]),1);
});

test('activation is explicit, cancelling a permission prompt releases late tracks',async()=>{
  let count=0,stop=0,closed=0,allow;
  class AudioContext{
    async resume(){}
    async close(){closed++}
  }
  const {audioMeter}=api({
    AudioContext,window:{AudioContext},document:{hidden:false},
    navigator:{mediaDevices:{getUserMedia(opts){
      count++;assert.equal(opts.video,false);return new Promise(f=>{allow=f})
    }}}
  });
  const statuses=[];
  const audio=audioMeter(v=>statuses.push(v));
  assert.equal(count,0);assert.equal(audio.read(),0);
  const prompt=audio.toggle();assert.equal(count,1);
  await audio.toggle();
  allow({getTracks:()=>[{stop(){stop++}}]});
  await prompt;
  assert.equal(stop,1);assert.equal(closed,1);
  assert.deepEqual(statuses,['opening','off']);
  assert.equal(audio.read(),0);
});

test('denial and unavailable devices remain recoverable',async()=>{
  class AudioContext{async resume(){}async close(){}}
  const env={AudioContext,window:{AudioContext},document:{hidden:false},navigator:{}};
  const {audioMeter}=api(env);
  const log=[],m=audioMeter(e=>log.push(e));
  await m.toggle();
  env.navigator.mediaDevices={async getUserMedia(){throw {name:'NotAllowedError'}}};
  await m.toggle();
  assert.deepEqual(log,['unavailable','opening','denied']);assert.equal(m.read(),0);
});

test('passive speech follows native playback and only a valid numeric last bar',()=>{
  const {nativeVoice}=api({});
  let y='33';
  const wave={childElementCount:80,lastElementChild:{matches:()=>true,getAttribute:()=>y}};
  const root={querySelector:sel=>sel.startsWith('button')?{}:wave};
  assert.equal(nativeVoice(root).reading,true);
  assert.equal(nativeVoice(root).native,12/17);
  y='invalid';assert.equal(nativeVoice(root).native,0);
  wave.childElementCount=11;y='39';assert.equal(nativeVoice(root).native,0);
});
