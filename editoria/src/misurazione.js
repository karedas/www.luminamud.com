// The existing Privacy page shares this preference with the public pages.
;(() => {
 if (location.protocol !== 'https:' || !['luminamud.com','www.luminamud.com'].includes(location.hostname)) return;
 const key = 'lumina-consent-v1';
 const id = 'G-ZN8VQQN2RN';
 const disable = 'ga-disable-' + id;
 let loaded = false;
 function readChoice() {
  try {
   const value = localStorage.getItem(key);
   if (value === 'accepted' || value === 'rejected') return value;
  } catch {}
  return null;
 }
 function forgetCookies() {
  for (const name of ['_ga', '_ga_' + id.slice(2)]) {
   for (const domain of ['', '; Domain=luminamud.com']) {
    document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + domain;
   }
  }
 }
 function measure(allowed) {
  window[disable] = !allowed;
  if (!allowed) {
   try { if (loaded || /(?:^|;\s*)_ga(?:_|=)/.test(document.cookie)) forgetCookies(); } catch {}
   return;
  }
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('consent','default',{ analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' });
  gtag('js', new Date());
  gtag('config', id, { allow_google_signals:false, allow_ad_personalization_signals:false });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);
 }
 const panel = document.createElement('aside');
 panel.className = 'cookieChoice';
 panel.id = 'cookie-choice';
 panel.setAttribute('aria-label','Preferenze cookie');
 panel.innerHTML = `<p>Con il tuo consenso usiamo Google Analytics per capire quali pagine vengono lette. Puoi cambiare idea in fondo alla pagina. <a href="/privacy">Privacy e cookie</a></p>
  <div><button type="button" value="rejected">Rifiuta</button><button type="button" value="accepted">Accetta</button></div>`;
 const prefs = document.createElement('button');
 prefs.type = 'button';
 prefs.textContent = 'Preferenze cookie';
 prefs.setAttribute('aria-controls',panel.id);
 document.querySelector('footer a[href$="/privacy"]')?.after(prefs);
 function show(open) {
  panel.hidden = !open;
  prefs.setAttribute('aria-expanded',String(open));
 }
 function sync(choice) {
  show(!choice);
  measure(choice === 'accepted');
 }
 prefs.onclick = () => {
  show(true);
  panel.querySelector('button').focus({preventScroll:true});
 };
 panel.onclick = e => {
  if (!e.target.matches('button')) return;
  const choice = e.target.value;
  try { localStorage.setItem(key,choice); } catch {}
  sync(choice);
  if (prefs.isConnected && prefs.getBoundingClientRect().top < innerHeight) prefs.focus({preventScroll:true});
 };
 window.addEventListener('storage',e => {
  if (e.key === key || e.key === null) sync(readChoice());
 });
 window.addEventListener('pageshow',e => { if (e.persisted) sync(readChoice()); });
 document.body.append(panel);
 sync(readChoice());
})();
