# davidecristanelli.eu

Sito personale di Davide Cristanelli, costruito con [Astro](https://astro.build) e pubblicato sull'hosting Linux Basic di Aruba.

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/pages/index.astro` | Home: presentazione, percorso, competenze, contatti |
| `src/pages/easm/index.astro` | Landing del progetto EASM (`/easm/`) |
| `src/components/LandingEasm.astro` | Testi e sezioni della landing EASM, usati da `/easm/` e da calidonlab.cloud |
| `easm/` | Sito calidonlab.cloud: pagine, file del server e istruzioni ([easm/README.md](easm/README.md)) |
| `src/content/progetti/*.md` | Casi di studio, uno per file (`/progetti/…`) |
| `src/content/blog/*.md` | Articoli del blog, uno per file (`/blog/…`) |
| `src/styles/global.css` | Colori, tipografia e componenti comuni |
| `src/site.ts` | Nome, link social, calendario, email e menu |
| `public/` | File copiati così come sono: `.htaccess`, `robots.txt`, `easm/report-esempio.html` |

Per scrivere un nuovo articolo basta aggiungere un file Markdown in `src/content/blog/` con questa intestazione:

```markdown
---
title: "Titolo dell'articolo"
description: "Una o due frasi di riassunto"
date: 2027-01-15
tags: ["Sicurezza"]
---
```

Le immagini vanno in `src/assets/` e si collegano con un percorso relativo: Astro le converte e le ridimensiona da solo.

## Anteprima in locale

Serve Node.js 22.

```bash
npm install
npm run dev      # anteprima con aggiornamento automatico su http://localhost:4321
npm run build    # genera il sito in dist/
```

## Pubblicazione

Ogni push su `main` avvia `.github/workflows/ci.yml`: genera il sito (`npm run build`) e carica la cartella `dist/` via FTPS su Aruba. Sulle pull request `.github/workflows/verifica.yml` controlla solo che il sito si generi.

Da configurare una volta in GitHub, **Settings > Secrets and variables > Actions**:

| Tipo | Nome | Valore |
|---|---|---|
| Secret | `FTP_SERVER` | host FTP di Aruba, di solito `ftp.davidecristanelli.eu` |
| Secret | `FTP_USERNAME` | utente FTP (dal pannello Aruba) |
| Secret | `FTP_PASSWORD` | password FTP |
| Variable (facoltativa) | `FTP_SERVER_DIR` | cartella remota del sito, con `/` finale (predefinita `www.davidecristanelli.eu/`, la cartella del sito nello spazio Aruba) |
| Variable (facoltativa) | `FTP_PROTOCOL` | `ftps` (predefinito, cifrato) o `ftp`, solo se il server non supporta FTPS |

`public/.htaccess` forza HTTPS e `www`, reindirizza gli indirizzi del vecchio sito MkDocs, imposta la pagina 404 e la cache.
