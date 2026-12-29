import { readFileSync as read, writeFileSync as write } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const text=path=>read(path,'utf8').replace(/\r\n/g,'\n').trimEnd();
const meta=JSON.parse(text('package.json'));
const art=['sunrise','ember'].map(name=>{
  const atlas=read('assets/'+name+'.webp');
  assert.equal(atlas.toString('ascii',8,12),'WEBP');
  return 'data:image/webp;base64,'+atlas.toString('base64');
});
const source=[
  'window.__ModuleLoader__.load({',
  ' id:'+JSON.stringify(meta.name)+',',
  " factory(require){'use strict';",
  ...['live','audio','surface','field','main'].map(name=>text('src/'+name+'.js')),
  " const art=[\n"+art.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n ];',
  " return makeAureon(require('react'),art,"+JSON.stringify(text('src/stage.css'))+');',
  ' }','});',''
].join('\n');
if(process.argv.includes('--check')){
  assert.ok(read('client.js','utf8').replace(/\r\n/g,'\n')===source,'Rebuild client.js first');
}else write('client.js',source);
console.log('client.js',Buffer.byteLength(source),'bytes',createHash('sha256').update(source).digest('hex'));
