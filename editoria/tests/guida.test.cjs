const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const html = readFileSync(join(__dirname, '../dist/gioco.html'), 'utf8');

test('ogni voce dell’indice corrisponde a un capitolo della guida, nello stesso ordine', () => {
 const links = html.match(/<div id="guideLinks">([\s\S]*?)<\/div>/)[1];
 const ids = [...links.matchAll(/href="#([\w-]+)" data-place-link="\1"/g)].map(m=>m[1]);
 const sections = [...html.matchAll(/<section class="prose" id="([\w-]+)">/g)].map(m=>m[1]);
 assert.ok(ids.includes('comandi') && ids.includes('ritorno'));
 assert.equal(new Set(ids).size,ids.length);
 assert.deepEqual(ids,sections);
});
test('la guida distingue primo Risveglio e ritorno e include esempi di gioco', () => {
 for (const text of ['gioco di interpretazione','Tabula Rasa riguarda solo il primo Risveglio','continui a interpretare lo stesso personaggio','<code>indossa ramponi</code>','<code>raccogli erbe</code>','<code>di Oste: una birra</code>']) {
  assert.ok(html.includes(text),text);
 }
});
