const assert = require('node:assert/strict');
const { readFileSync, readdirSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const dist = join(__dirname, '..', 'dist');
const read = file => readFileSync(join(dist, file), 'utf8');

test('Accedi porta dal menu di ogni pagina al sito di gioco dedicato', () => {
  for (const file of readdirSync(dist).filter(name => name.endsWith('.html'))) {
    assert.match(read(file), /<header>[\s\S]*?class="btn gold entryLink" href="https:\/\/play\.luminamud\.com\/"><svg[^>]*>.*?<\/svg>Accedi<\/a>/, file);
    assert.doesNotMatch(read(file), /href="\/login\/?"/, file);
  }
  const css = read('design.css');
  assert.match(css, /header>\.btn\.entryLink,\.entryLink\.inkLink\{display:none\}/);
  assert.match(read('progetto.html'), /class="entryLink inkLink" href="https:\/\/play\.luminamud\.com\/"/);
  assert.doesNotMatch(read('lumina.js'), /4173\/login/);
  for (const file of ['login', 'login.css', 'login-xandria.jpg']) {
    assert.equal(existsSync(join(dist, file)), false, file);
  }
  for (const file of ['login.html', 'login.css', 'login-xandria.jpg']) {
    assert.equal(existsSync(join(__dirname, '..', 'media', file)), false, file);
  }
});
