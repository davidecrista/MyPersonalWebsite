import { defineConfig } from 'astro/config';

// Landing EASM su calidonlab.cloud: un sito a parte, con il contenuto in
// src/components/LandingEasm.astro e i file suoi nella cartella easm/.
export default defineConfig({
  site: 'https://calidonlab.cloud',
  srcDir: './easm/src',
  publicDir: './easm/public',
  outDir: './dist-easm',
  trailingSlash: 'always',
  // CSS sempre in file separati: la CSP del server non ammette stili in linea
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
