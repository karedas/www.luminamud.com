# Asset immagini — pagina `/classi`

Tutte le immagini di questa cartella sono referenziate da `src/classi-data.ts` e renderizzate dalla pagina `src/pages/classi.astro`. Servite via path pubblico `/assets/classi/<file>.webp`.

## Convenzioni di naming

```
{classe}-{ruolo-o-cultura}.webp
```

- `{classe}` = `combattente` | `esploratore` | `studioso` | `lavoratore`
- Per gli sfondi/intro della classe, `{ruolo}` = `hero` | `intro`
- Per le culture, `{ruolo-o-cultura}` = id della cultura (es. `cavaliere`, `cacciatore`, `tombarolo`...)

Sempre minuscolo, sempre kebab-case, sempre `.webp`.

## Ruoli e dimensioni

| Ruolo | Slot UI | CSS | Aspect ratio | Dimensione consigliata (min) | Note |
|---|---|---|---|---|---|
| `hero` | sfondo del titolo della classe | `.classi-page .hero-bg` (`background-size: cover`) | **16:9** landscape | **2400 × 1350** | Soggetto centrato; bordi che possono essere tagliati su viewport stretti. Verrà coperto dal `hero-veil` scuro al ~55%, preferire scene dense e contrastate. |
| `intro` | art accanto al testo introduttivo della classe | `.classi-intro__img` dentro `.classi-intro__art` (`aspect-ratio: 4/5`, `cover`) | **4:5** portrait | **1280 × 1600** | Soggetto a figura intera o mezzo busto, ben centrato. La cornice ha un sottile inset oro e una vignetta scura sul fondo. |
| `<cultura>` | art a destra della scheda cultura | `.classi-culture-art-img` dentro `.classi-culture-art` (`aspect-ratio: 4/5`, `cover`, sticky) | **4:5** portrait | **1280 × 1600** | Stesso framing della `intro`. La card è sticky in scroll: evitare elementi narrativi troppo a sinistra/destra che rischiano di tagliarsi. |

Quando un asset manca, il codice fa fallback automatico a un placeholder runico (vedi `renderIntro` / `renderCulture` in `src/classi.ts`), nessun 404. Per attivare l'immagine basta valorizzare `heroImg` / `introImg` / `img` nel data file.

## Formato e ottimizzazione

- Formato: **WebP** (lossy, qualità 80-85 è un buon compromesso)
- Profilo colore: sRGB
- Niente alpha trasparente (le immagini sono coperte da overlay/vignette nel CSS, l'alpha non serve)
- Peso target indicativo: hero ≤ 350 kB, intro/cultura ≤ 250 kB
