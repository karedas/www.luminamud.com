# Pagine editoriali di Lumina

I racconti, il generatore e il sito Astro vivono nello stesso repository. Esegui i comandi dalla radice con Node 22 o successivo e la versione di pnpm indicata in `package.json`.

1. Al primo avvio esegui `pnpm install --frozen-lockfile`.
2. Modifica i racconti in `editoria/src/capitoli/`, le altre voci in `editoria/src/` e le immagini in `public/`.
3. Esegui `pnpm editoria`. Il generatore prepara le pagine in `editoria/dist/`, esegue i test e aggiorna in `public/` solo i file generati che sono cambiati. Controlla il diff prima di includere sorgenti e pagine nello stesso commit.
4. Usa `pnpm dev` per l’anteprima. Esegui `pnpm test:editoria`, `pnpm check:ci` e `pnpm build` prima del push.

Il controllo `pnpm test:editoria` rigenera le pagine in locale e segnala eventuali differenze senza scrivere in `public/`. La CI esegue questo controllo anche sulle pull request. Le modifiche manuali agli HTML generati, a `design.css`, a `lumina.js`, a `robots.txt` o a `sitemap.xml` verrebbero sovrascritte durante la rigenerazione.

Astro copia i file di `public/` nella cartella finale `dist/` insieme alla documentazione e alle pagine gestite da `src/`. Le due cartelle `dist/` sono temporanee e restano fuori da Git.
