const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = page => fs.readFileSync('dist/' + page + '.html', 'utf8');

test('Il racconto di Auron si raggiunge dal menu, dalla prima scena e dalle Sette Lance', () => {
  for (const name of fs.readdirSync('dist').filter(name => name.endsWith('.html'))) {
    const html = read(name.slice(0, -5));
    const nav = html.match(/<nav id="mainnav"[^>]*>([\s\S]*?)<\/nav>/)[1];
    assert.match(nav, /href="introduzione\.html"[^>]*>Introduzione<\/a>/, name);
  }
  assert.match(read('index'), /href="introduzione\.html" class="btn gold"/);
  assert.match(read('le-lance'), /href="introduzione\.html#auron"/);
  const intro = read('introduzione').split('<main')[1].split('</main>')[0];
  for (const id of ['auron','eterni','capitale','giuramento']) {
    assert.ok(intro.includes('href="#' + id + '"') && intro.includes('id="' + id + '"'), id);
  }
  for (const page of ['le-lance','xandria','risveglio','prologo']) {
    assert.ok(intro.includes('href="' + page + '.html"'), page);
  }
  assert.match(intro, /Auron, il Padre Fondatore/);
  assert.ok(fs.existsSync('dist/auron.jpg'));
});

test('Il racconto introduce il Reame e rimanda alla spiegazione del gioco', () => {
  const main = id => read(id).split('<main')[1].split('</main>')[0];
  for (const id of ['index', 'introduzione', 'gioco']) {
    assert.doesNotMatch(main(id), /data-sample|data-next|<form|<input|clientGallery|src="(?:alpha|client)-/);
  }
  const story = main('introduzione');
  assert.match(story, /Tabula Rasa/);
  assert.match(story, /href="gelo\.html"/);
  assert.match(story, /href="gioco\.html"[^>]*>Come si gioca/);
  assert.doesNotMatch(story, /<code>|client|alpha/i);
  const game = main('gioco');
  for (const chapter of ['esplorare', 'agire', 'parlare', 'avventure']) {
    assert.ok(game.includes('href="#' + chapter + '"') && game.includes('id="' + chapter + '"'), chapter);
  }
  assert.match(game, /<code>guarda nord<\/code>[^]*<code>nord<\/code>/);
  assert.match(game, /altro giocatore/);
  assert.match(main('prologo'), /Racconto a scelte[^]*data-next=/);
  assert.match(main('progetto'), /clientGallery/);
});
