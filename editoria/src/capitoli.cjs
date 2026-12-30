const chapters = [require('./capitoli/vhra.json'), require('./capitoli/zul.json'), require('./capitoli/nil-vhor.json')];

module.exports = ({pages, labels}) => {
 const link = (id, title) => `<a href="${id}.html">${title}</a>`;
 const readings = items => `<nav class="horizons" aria-label="Prosegui la lettura">${items.map(([id,title]) => link(id,title)).join('')}</nav>`;
 for(const chapter of chapters) {
  const {id, title, subtitle, image, alt, opening, sections, onward} = chapter;
  labels[id] = title;
  const contents = `<nav class="chapterContents" aria-label="In questo capitolo"><p>In questo capitolo</p>${sections.map(section => `<a href="#${section.id}">${section.title}</a>`).join('')}</nav>`;
  pages[id] = `<article class="voice loreChapter" data-chapter="${id}">
   <div class="voicePhoto"><img src="${image}.jpg" width="1672" height="941" fetchpriority="high" alt="${alt}"><div><small>${subtitle}</small><h1>${title}</h1></div></div>
   <div class="chapterLayout">${contents}<div class="manuscript"><p class="chapterOpening">${opening}</p>${sections.map(section => `<section id="${section.id}" aria-labelledby="titolo-${section.id}"><h2 id="titolo-${section.id}">${section.title}</h2>${section.paragraphs.map(p => `<p>${p}</p>`).join('')}</section>`).join('')}${readings(onward)}</div></div>
  </article>`;
 }
 const related = {
  atlante:[['vhra','Vhra · La Resistenza Silenziosa'],['zul','Zul · La Piaga Informe'],['nil-vhor','Nil-Vhor · L’Apolide']],
  terre:[['vhra','Vhra · La Resistenza Silenziosa'],['zul','Zul · La Piaga Informe'],['nil-vhor','Nil-Vhor · L’Apolide']],
  sacche:[['nil-vhor','Il viandante senza volto · Nil-Vhor']],
  'khor-ael':[['nil-vhor','L’agguato al carro · Nil-Vhor']],
  peso:[['vhra','La pietra che dorme · Vhra']],
  fucine:[['vhra','I Frammenti Sordi · Vhra']],
  vhrant:[['vhra','La pietra dei cavatori · Vhra']],
  palude:[['zul','La Piaga Informe · Zul']],
  sira:[['zul','La mano di Rina · Zul']],
  xandros:[['zul','La piaga del barcaiolo · Zul']]
 };
 for(const [id,items] of Object.entries(related)) {
  pages[id] += '<!-- Letture dei capitoli -->'+readings(items)+'<!-- Fine letture -->';
 }
};
