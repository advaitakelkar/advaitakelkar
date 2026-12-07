import { defineConfig } from 'astro/config';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { imageSize } from './src/lib/imageSize.ts';

// Keystatic admin UI is available in dev mode only.
// In production (astro build), site is fully static → Firebase-deployable.
const isDev = process.argv.includes('dev');

const integrations = [{
  // width/height on every built <img> that has neither, read from the file.
  // The zero-specificity rule keeps the attributes from changing how CSS sizes it;
  // they only reserve the aspect ratio before the file arrives.
  name: 'ak-image-sizes',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      for (const { pathname } of pages) {
        const file = [`${pathname}index.html`, `${pathname.replace(/\/$/, '')}.html`].map(p => new URL(p, dir)).find(u => existsSync(u));
        if (!file) continue;
        let added = false;
        // Scripts are matched first so markup built inside them is left alone.
        const html = readFileSync(file, 'utf8').replace(/<script\b[\s\S]*?<\/script>|<img\b(?:[^>"']|"[^"]*"|'[^']*')*>/g, tag => {
          if (tag.startsWith('<script') || /\s(width|height)=/.test(tag)) return tag;
          const src = tag.match(/\ssrc="(\/[^"?#]+)"/)?.[1];
          const size = src && imageSize(decodeURIComponent(src.replaceAll('&amp;', '&')));
          if (!size) return tag;
          added = true;
          return `<img data-sized width="${size.width}" height="${size.height}"${tag.slice(4)}`;
        });
        if (added) writeFileSync(file, html.replace('<head>', '<head><style>:where(img[data-sized]){width:auto;height:auto}</style>'));
      }
    },
  },
}];

if (isDev) {
  const { default: keystatic } = await import('@keystatic/astro');
  const { default: react } = await import('@astrojs/react');
  integrations.push(react(), keystatic());

  // Inline edit mode's save endpoint — dev only, so it never ships to the
  // static production build (which has no server to run it).
  integrations.push({
    name: 'ak-inline-edit',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        injectRoute({ pattern: '/api/edit', entrypoint: './src/edit-api/edit.ts' });
      },
    },
  });
}

export default defineConfig({
  integrations,
  // Preserve spaces between inline elements across the Astro 7 upgrade.
  compressHTML: true,
  // Astro does not read PORT on its own, and the dev and preview scripts carry
  // no --port flag, so the launch config's assigned port would be ignored and
  // the server would grab 4321 regardless. Reading it here lets the harness
  // place the server wherever it likes; nothing in this project needs a fixed
  // port (no OAuth callback, webhook or CORS origin points at one).
  server: { port: Number(process.env.PORT) || 4321 },
  // Canonical brand domain (Porkbun → Firebase). Drives <link rel="canonical">,
  // OG URLs and the sitemap, so search engines index the name, not the *.web.app.
  site: 'https://advaitakelkar.com',
  // Prefetch pages on link hover/tap-start so navigation feels instant.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
