import {test} from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {readFileSync} from 'node:fs';

const read=file=>readFileSync(new URL('../src/'+file,import.meta.url),'utf8');
const main=read('main.js'),css=read('stage.css');
const size=runInNewContext(main+'\nreadingHeight');

test('the native reader gets the remaining flex space',()=>{
  assert.equal(644-130-size(644,130,1000,false),409);
  assert.equal(856-130-size(856,130,1260,false),577);
  assert.doesNotMatch(css,/\[data-aureon-host="active"\][^{}]*\[data-conversation-scroll\]/);
  assert.doesNotMatch(main,/\.scrollTop\s*=|\.scrollTo\(|\.scrollIntoView\(/);
});

test('larger drafts and narrow windows reduce the sphere first',()=>{
  for(const width of [340,414,720,1440]){
    for(let free=300;free<=1550;free+=10){
      const height=free+130,normal=size(height,130,width,false),large=size(height,130,width,true);
      assert.ok(normal<=166&&normal<=height*.2);
      assert.ok(free-normal>=224);
      assert.ok(large<=308&&free-large>=248);
      assert.ok(size(height,220,width,false)<=normal);
    }
  }
});

test('light and dark follow the resolved host theme',()=>{
  assert.match(main,/useTheme\(snapshot=>snapshot.active.colorScheme\)/);
  assert.match(css,/var\(--dsw-alias-bg-base,/);
  assert.match(read('surface.js'),/light:paper\?1:0/);
  assert.match(read('field.js'),/C\.paper,phase.light/);
  assert.match(css,/data-conversation-composer-overlay/);
});

test('the native width handle stays below the controls but works beside the transcript',()=>{
  assert.match(css,/\[data-aureon-host="active"\] \.ae-stage\{z-index:1;/);
  assert.match(css,/\.ae-rail\{position:relative;z-index:1;/);
  assert.doesNotMatch(css,/data-width-handle/);
});
