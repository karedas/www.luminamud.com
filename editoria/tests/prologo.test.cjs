const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const html = readFileSync(join(__dirname, '../dist/prologo.html'), 'utf8');
const parts = new Map([...html.matchAll(/<section data-part="(\w+)"[^>]*>([\s\S]*?)<\/section>/g)].map(([,id,body])=>[id,body]));
const examples = html.split('<aside class="afterword"')[1];

test('ogni percorso ha un epilogo raggiungibile e un esempio di dialogo libero', () => {
 const seen=new Set(),ends=new Set();
 function visit(id,path){
  assert.ok(parts.has(id),id);
  assert.ok(!path.includes(id),'ciclo in '+id);
  seen.add(id);
  const scene=parts.get(id);
  const next=[...scene.matchAll(/data-next="(\w+)"(?: hidden data-after="(\w+)")?/g)]
   .filter(([,target,requires])=>!requires||path.includes(requires));
  if(!next.length){
   assert.ok(scene.includes('Epilogo'),id);
   assert.ok(examples.includes('data-after="'+id+'"><code>di '),id);
   ends.add(id);
   return 1;
  }
  assert.ok(next.length>=2);
  return next.reduce((n,[,target])=>n+visit(target,[...path,id]),0);
 }
 assert.equal(visit('start',[]),42);
 assert.equal(ends.size,9);
 assert.equal(seen.size,parts.size);
});
