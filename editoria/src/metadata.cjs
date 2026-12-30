const origin = 'https://luminamud.com';
const siteName = 'Lumina';
const socialAlt = 'Lumina 2.0, Il Reame delle Sette Lance. Un cammino dorato attraversa una valle avvolta nella nebbia, verso una città fra le montagne.';
const socialImages = [
  { file: 'lumina-social-v3.jpg', width: 1200, height: 630, alt: socialAlt }
];
const chapterImages = {
  vhra: { file: 'vhra-cava-v1.jpg', width: 1672, height: 941, alt: 'Vhra, La Resistenza Silenziosa: cavatori davanti a un’immensa vena di roccia scura.' },
  zul: { file: 'zul-nebbia-v8.jpg', width: 1672, height: 941, alt: 'Zul emerge immenso dalla nebbia, mentre un’avventuriera caduta cerca di arretrare e la lanterna viene inglobata.' },
  'nil-vhor': { file: 'nil-vhor-apolide-social-v5.jpg', width: 1200, height: 630, alt: 'Copertina Nil-Vhor, l’Apolide: due viaggiatori con un carro e un mulo su una pista invasa dalla nebbia. Dove posava il passo, la magia stessa del mondo si spegneva.' }
};
const socialImage = id => chapterImages[id] ?? socialImages[0];
const brandingFiles = [
  'favicon.ico', 'favicon-16.png', 'favicon-32.png', 'favicon-48.png',
  'favicon.svg', 'apple-touch-icon.png', ...[...socialImages, ...Object.values(chapterImages)].map(image => image.file)
];
const descriptions = {
  index: 'Lumina è un gioco di ruolo testuale online in sviluppo. Interpreta il tuo personaggio, esplora Xandria e affronta le terre selvagge del Reame delle Sette Lance.',
  introduzione: 'Scopri il mito di Auron, gli Eterni e le origini del Reame. L’introduzione all’ambientazione originale di Lumina.',
  atlante: 'Esplora la carta del Reame: la capitale Xandria, le montagne, i boschi e le terre selvagge di Lumina.',
  gioco: 'Scopri come si gioca a Lumina: interpretazione del personaggio, avventura, esplorazione, clima, equipaggiamento e progressione.',
  progetto: 'Segui lo sviluppo di Lumina 2.0 e scopri le schermate del client in alpha, le nuove mappe e i sistemi di gioco.',
  comunita: 'Scopri la comunità di Lumina e come seguire lo sviluppo del gioco di ruolo testuale online.',
  xandria: 'Scopri Xandria, la capitale del Reame, la Regina Krys-Thea e i misteri che si celano fra le sue mura.',
  'le-lance': 'Le Sette Lance, gli Eterni e i culti del Reame di Lumina.',
  terre: 'Il diario di un viaggio fra la serpe del Gelo Silente, le nebbie di Morvanya e le cantatrici della Palude della Carne.',
  calendario: 'Scopri il calendario, le stagioni e il tempo nel Reame di Lumina.',
  prologo: 'Un racconto illustrato nel mondo di Lumina. Scopri il prologo prima di iniziare il tuo viaggio.',
  risveglio: 'Il primo Risveglio: scopri l’inizio della storia del tuo personaggio nel Reame.',
  vhra: 'Due colpi sul binario chiedono soccorso. Nel Labirinto Grigio manca un ragazzo e Dera sa dove cercarlo. Vhra, la Resistenza Silenziosa.',
  zul: 'Tessa cerca la sorella scomparsa nei canali di Porto Necrosi. All’alba la sua barca si alza sopra gli alberi. Un incontro con Zul, la Piaga Informe.',
  'nil-vhor': 'Due amici trasportano farina lungo una pista di montagna. Poi dalla valle risale la nebbia. Un incontro con Nil-Vhor, l’Apolide, nel Taccuino di viaggio di Lumina.'
};
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[char]));
const description = (id, title) => descriptions[id] ??
  `${title.replace(/ · Lumina 2\.0$/, '')} nel Reame delle Sette Lance. Scopri l’ambientazione di Lumina, gioco di ruolo testuale online in sviluppo.`;
const canonical = id => origin + (id === 'index' ? '/' : '/' + id);
const shareTitle = (id, title) => id === 'index' ? 'Lumina · Il Reame delle Sette Lance' : id === 'nil-vhor' ? 'Nil-Vhor, l’Apolide · Lumina 2.0' : title;
const meta = (attribute, key, content) => `<meta ${attribute}="${key}" content="${escape(content)}">`;
const iconHead = [
  '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">',
  '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">',
  '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">',
  '<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg">',
  '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">'
].join('\n');
function publicHead(id, title) {
  const name = shareTitle(id, title), desc = description(id, title), url = canonical(id);
  const image = socialImage(id), imageUrl = origin + '/' + image.file;
  const og = (key, value) => meta('property', 'og:' + key, value);
  const twitter = (key, value) => meta('name', 'twitter:' + key, value);
  return [
    iconHead,
    `<link rel="canonical" href="${escape(url)}">`,
    '<link rel="stylesheet" href="design.css">' + og('type', 'website'),
    og('site_name', siteName), og('locale', 'it_IT'),
    og('url', url), og('title', name), og('description', desc),
    og('image', imageUrl), og('image:secure_url', imageUrl), og('image:type','image/jpeg'),
    og('image:width', image.width), og('image:height', image.height), og('image:alt', image.alt),
    twitter('card','summary_large_image'), twitter('title', name), twitter('description', desc),
    twitter('image', imageUrl), twitter('image:alt', image.alt)
  ].join('\n');
}
function searchFiles(ids) {
  const locations = ids.map(canonical).sort();
  return {
    'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml`,
    'sitemap.xml': [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...locations.map(url => `  <url><loc>${escape(url)}</loc></url>`),
      '</urlset>'
    ].join('\n')
  };
}
module.exports = { brandingFiles, description, escape, publicHead, searchFiles, socialImages, socialImage };
