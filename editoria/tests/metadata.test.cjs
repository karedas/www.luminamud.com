const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { brandingFiles, socialImages, socialImage } = require('../src/metadata.cjs');
const dist = path.resolve(__dirname, '../dist');
const origin = 'https://luminamud.com';
const read = file => fs.readFileSync(path.join(dist, file));

test('La sitemap contiene una sola volta ogni URL canonico pubblico', () => {
  const xml = read('sitemap.xml').toString('utf8');
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), item => item[1]);
  const expected = fs.readdirSync(dist).filter(file => file.endsWith('.html')).map(file => {
    const head = read(file).toString('utf8').split('</head>')[0];
    return head.match(/<link rel="canonical" href="([^"]+)">/)[1];
  });
  assert.ok(urls.includes(origin + '/'));
  assert.equal(new Set(urls).size, urls.length);
  assert.deepEqual(urls.sort(), expected.sort());
  assert.equal(read('robots.txt').toString('utf8'),
    `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
});

function jpegSize(buffer) {
  assert.equal(buffer.readUInt16BE(0), 0xffd8);
  for (let offset = 2; offset + 9 < buffer.length;) {
    assert.equal(buffer[offset++], 0xff);
    while (buffer[offset] === 0xff) offset++;
    const marker = buffer[offset++];
    if (marker === 0xc0 || marker === 0xc2)
      return [buffer.readUInt16BE(offset+5), buffer.readUInt16BE(offset+3)];
    offset += buffer.readUInt16BE(offset);
  }
  throw Error('JPEG senza dimensioni');
}

test('Favicon e immagini social pubblicate nelle dimensioni dichiarate', () => {
  for (const file of brandingFiles) assert.ok(read(file).length > 100, file);
  for (const image of [...socialImages, socialImage('vhra'), socialImage('zul'), socialImage('nil-vhor')]) {
    assert.deepEqual(jpegSize(read(image.file)), [image.width,image.height], image.file);
    assert.ok(read(image.file).length < 600_000, image.file);
  }
  for (const [file,size] of [['favicon-16.png',16],['favicon-32.png',32],['favicon-48.png',48],['apple-touch-icon.png',180]]) {
    const png=read(file);
    assert.equal(png.subarray(1,4).toString(),'PNG');
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[size,size],file);
  }
  const ico=read('favicon.ico');
  assert.equal(ico.readUInt16LE(2),1);
  assert.equal(ico.readUInt16LE(4),3);
  assert.deepEqual([ico[6],ico[22],ico[38]],[16,32,48]);
});

test('Tutte le pagine hanno anteprime social native e URL canonico assoluto', () => {
  for (const file of fs.readdirSync(dist).filter(name=>name.endsWith('.html'))) {
    const id=file.slice(0,-5),url=origin+(id==='index'?'/':'/'+id);
    const head=read(file).toString('utf8').split('</head>')[0];
    assert.ok(head.includes(`<link rel="canonical" href="${url}">`),file);
    assert.ok(head.includes(`<meta property="og:url" content="${url}">`),file);
    assert.match(head, /<meta property="og:title" content="[^"]+Lumina|<meta property="og:title" content="Lumina/);
    assert.match(head, /<meta property="og:description" content="[^"]{20,}"/);
    assert.match(head, /<meta property="og:locale" content="it_IT">/);
    const images=[...head.matchAll(/<meta property="og:image" content="([^"]+)">/g)].map(m=>m[1]);
    assert.equal(images.length,1,`${file}: una sola immagine per evitare anteprime multiple`);
    const image=socialImage(id);
    assert.deepEqual(images,[origin+'/'+image.file],file);
    assert.ok(head.includes(`<meta property="og:image:width" content="${image.width}">`),file);
    assert.ok(head.includes(`<meta property="og:image:height" content="${image.height}">`),file);
    assert.ok(head.includes('<meta name="twitter:card" content="summary_large_image">'),file);
    assert.ok(head.includes(`<meta name="twitter:image" content="${images[0]}">`),file);
    assert.match(head, /href="\/favicon\.svg"/);
    assert.match(head, /href="\/apple-touch-icon\.png"/);
    assert.doesNotMatch(head, /rel="icon" href="luce\.svg"/);
  }
});
