import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { ressources } from './src/data/ressources.js';

// Date de dernière modification de chaque guide, pour le plan du site.
const datesGuides = Object.fromEntries(ressources.map((r) => [`/ressources/${r.slug}/`, r.date]));
const dernierGuide = ressources.map((r) => r.date).sort().at(-1);

// Adresse définitive du site : à ajuster si le domaine est différent.
export default defineConfig({
  site: 'https://www.capsuleia.fr',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/avis/'),
      serialize(item) {
        const chemin = new URL(item.url).pathname;
        if (datesGuides[chemin]) item.lastmod = new Date(datesGuides[chemin]).toISOString();
        else if (chemin === '/ressources/' || chemin === '/') item.lastmod = new Date(dernierGuide).toISOString();
        return item;
      },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
