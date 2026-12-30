const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const dist = path.resolve(__dirname, '../dist');

function nav(page) {
  const html = fs.readFileSync(path.join(dist, page), 'utf8');
  const match = html.match(/<nav [^>]*id="mainnav"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(match, page);
  return match[1];
}

test('Mappa è una voce diretta e Il mondo raccoglie le letture su ogni pagina', () => {
  const pages = fs.readdirSync(dist).filter(name => name.endsWith('.html'));
  assert.ok(pages.length > 20);
  for (const page of pages) {
    const menu = nav(page);
    const sub = menu.match(/<div id="sub" hidden>([\s\S]*?)<\/div>/);
    assert.ok(sub, page);
    assert.deepEqual([...sub[1].matchAll(/href="([^"]+)"/g)].map(m => m[1]),
      ['xandria.html', 'le-lance.html', 'vhra.html', 'zul.html', 'nil-vhor.html', 'terre.html', 'calendario.html'], page);
    assert.match(menu, /<button[^>]*aria-controls="sub"[^>]*>Il mondo /, page);
    assert.match(menu, /<\/div><\/div><a href="atlante\.html"[^>]*>Mappa<\/a>/, page);
  }
});

test('La navigazione distingue carta, voci del mondo e relative sottopagine', () => {
  assert.match(nav('atlante.html'), /href="atlante\.html" aria-current="page"/);
  assert.match(nav('gelo.html'), /href="atlante\.html" aria-current="location"/);
  for (const page of ['xandria', 'le-lance', 'vhra', 'zul', 'nil-vhor', 'terre', 'calendario']) {
    const menu = nav(page + '.html');
    assert.match(menu, /class="drop active"/, page);
    assert.ok(menu.includes('href="' + page + '.html" aria-current="page"'), page);
    assert.doesNotMatch(menu, /href="atlante\.html" aria-current=/, page);
  }
});
