const assert = require('node:assert/strict');
const test = require('node:test');
const guida = require('../src/guida.cjs');

const html = guida({ splash: () => '', link: (_, label) => label, art: () => '', cont: () => '' });

test('ogni voce dell’indice apre il capitolo corrispondente in ordine di lettura', () => {
  const links = [...html.matchAll(/href="#([^"]+)" data-place-link="\1"/g)].map(m => m[1]);
  const chapters = [...html.matchAll(/<section class="prose" id="([^"]+)">\s*<h2><span aria-hidden="true">(\d+)<\/span>/g)];
  assert.deepEqual(links, chapters.map(m => m[1]));
  assert.equal(links.length, new Set(links).size);
  assert.ok(links.indexOf('diario') > links.indexOf('ritorno'));
  assert.ok(links.indexOf('comandi') > links.indexOf('diario'));
  chapters.forEach((match, i) => assert.equal(Number(match[2]), i + 1));
});

test('il prontuario riprende i comandi base del diario e della locanda', () => {
  const [story, reference] = html.split('<section class="prose" id="comandi">');
  for (const command of ['siedi sedia', 'affitta camera 2', 'scrivi diario', 'metti ritaglio diario', 'leggi diario', 'prendi ritaglio diario']) {
    for (const part of [story, reference]) assert.ok(part.includes(`<code>${command}</code>`), command);
  }
});
