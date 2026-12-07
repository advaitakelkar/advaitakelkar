import type { APIContext } from 'astro';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { isPublicProject } from '../lib/projectAccess';
import { isPublishedProject } from '../lib/content';
import { getCollection } from 'astro:content';

function gitLastMod(files: string[]): string | null {
  const existing = files.filter((f) => existsSync(f));
  if (!existing.length) return null;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...existing], { encoding: 'utf8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

// Hand-rolled sitemap (no extra dependency). Lists the PUBLIC surface only —
// home, about, the projects index, every category and tag archive, and the two
// Work sub-views, plus reviewed public project pages. Locked projects are omitted.
export async function GET(context: APIContext) {
  const origin = (context.site?.href ?? 'https://advaitakelkar.com/').replace(/\/$/, '');
  const cats = await getCollection('categories');
  const tags = await getCollection('tags');

  const projects = await getCollection('projects', isPublishedProject);
  const usedTags = new Set(projects.flatMap(p => (p.data.tags ?? []).map(t => t.id)));
  const entries: Array<{ path: string; files: string[] }> = [
    ...projects.filter(p => isPublicProject(p.id)).map(p => ({
      path: `/projects/${p.id}`,
      files: [`src/content/projects/${p.id}.yaml`, `src/pages/projects/${p.id}.astro`],
    })),
    { path: '/', files: ['src/pages/index.astro', 'src/content/pages/home.yaml'] },
    { path: '/about', files: ['src/pages/about.astro', 'src/content/pages/about.yaml'] },
    { path: '/projects', files: ['src/pages/projects/index.astro', 'src/content/projects'] },
    ...cats.map((c) => ({
      path: `/${c.id}`,
      files: [`src/content/categories/${c.id}.yaml`, 'src/pages/[category].astro'],
    })),
    { path: '/work/studio-823', files: ['src/pages/work/[tag].astro', 'src/content/projects'] },
    { path: '/work/faizan-khatri', files: ['src/pages/work/[tag].astro', 'src/content/projects'] },
    ...tags.filter((t) => usedTags.has(t.id)).map((t) => ({
      path: `/tags/${t.id}`,
      files: [`src/content/tags/${t.id}.yaml`, 'src/pages/tags/[slug].astro'],
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(({ path, files }) => {
  const loc = `${origin}${path.replace(/\/?$/, '/')}`;
  const lastmod = gitLastMod(files);
  return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
}).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
