const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const source = readFileSync(join(__dirname, '../src/misurazione.js'), 'utf8');
function visit(hostname, choice) {
 const scripts = [], panels = [], window = { addEventListener() {} };
 const document = {
  head: { append: s => scripts.push(s.src) },
  body: { append: p => panels.push(p) },
  cookie: '',
  createElement: () => ({ setAttribute() {} }),
  querySelector() {}
 };
 const localStorage = { getItem(key) { assert.equal(key,'lumina-consent-v1'); return choice; } };
 vm.runInNewContext(source, { location:{ protocol:'https:', hostname }, window, document, localStorage });
 return { scripts, panels, window };
}
test('il bundle pubblico include il consenso e resta JavaScript valido', () => {
 const bundle = readFileSync(join(__dirname, '../dist/lumina.js'), 'utf8');
 new vm.Script(bundle);
 assert.ok(bundle.replaceAll('\r','').includes(source.trim().replaceAll('\r','')));
});
test('GA4 resta spento senza consenso, anche con una preferenza illeggibile', () => {
 for (const choice of [null,'rejected','unknown']) {
  const {scripts,panels} = visit('luminamud.com',choice);
  assert.deepEqual(scripts,[]);
  assert.equal(panels[0].hidden,choice === 'rejected');
 }
});
test('la scelta precedente vale sul sito e le anteprime restano escluse', () => {
 for (const domain of ['luminamud.com','www.luminamud.com']) {
  const {scripts,window} = visit(domain,'accepted');
  assert.deepEqual(scripts,['https://www.googletagmanager.com/gtag/js?id=G-ZN8VQQN2RN']);
  assert.equal(window.dataLayer[2][1],'G-ZN8VQQN2RN');
 }
 const preview = visit('deploy-preview-14--luminamud-web.netlify.app','accepted');
 assert.deepEqual(preview.scripts,[]);
 assert.deepEqual(preview.panels,[]);
});
