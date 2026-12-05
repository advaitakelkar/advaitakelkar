// Virtual Gods as a web exhibition: one entrance, four worlds, eight pairs.
//
// The exhibition YAML (src/content/exhibitions/virtual-gods.yaml) holds the
// people, the text and every picture; this module holds only what the YAML
// cannot say about itself — each page's address, the pair's title as archv.in
// printed it, and how a page's pictures divide into the stages the work
// actually went through:
//
//   one person, in 2D  → the illustration each member drew of their architect
//   one person, in 3D  → the module each member built from it (a rotating loop)
//   two people         → the pair fused into one form
//   four people        → the pairs merged into a world
//   the final artwork  → the world's renders
//
// A picture's stage is read from its archv.in file name, which is the only
// thing that says it; see stageOf(). Optimized display media (MP4/WebM loops
// with WebP posters, and display-sized WebP stills) are looked up from
// src/lib/vg-media.json.

import mediaManifest from './vg-media.json';

export type Stage = 'illustration' | 'module' | 'module-view' | 'fusion' | 'fusion-view' | 'fusion-step' | 'process' | 'world' | 'other';

export interface VgVideoAsset {
  kind: 'video';
  mp4: string;
  webm: string;
  poster: string;
  prefer: 'mp4' | 'webm';
  width: number;
  height: number;
}

export interface VgImageAsset {
  kind: 'image';
  src: string;
  width: number;
  height: number;
}

export type VgMediaAsset = VgVideoAsset | VgImageAsset;

export interface VgHubAsset {
  mp4: string;
  webm: string;
  poster: string;
  prefer: 'mp4' | 'webm';
  width: number;
  height: number;
}

const HUB_MAP = mediaManifest.hub as Record<string, VgHubAsset>;
const MEDIA_MAP = mediaManifest.media as Record<string, VgMediaAsset>;

/** Look up the optimized hub tile video + poster for a VGHub relative GIF path. */
export function vgHubMedia(rel: string): VgHubAsset | null {
  return HUB_MAP[rel] ?? null;
}

/** Look up the optimized exhibition video or WebP still for an /archv-in/ path. */
export function vgMedia(src: string): VgMediaAsset | null {
  return MEDIA_MAP[src] ?? null;
}

/** Return a lightweight static poster/image URL for any exhibition asset path. */
export function vgPoster(src?: string | null): string | undefined {
  if (!src) return undefined;
  const hit = MEDIA_MAP[src];
  if (!hit) return src;
  return hit.kind === 'video' ? hit.poster : hit.src;
}

/** World slug (YAML) → its address. */
export const WORLD_URL: Record<string, string> = {
  'hejduk-sanaa': 'vg01',
  'ando-correa': 'vg02',
  'ito-zumthor': 'vg03',
  'marx-zaha': 'vg04',
};

/** Pair slug (YAML) → the archv.in page it was, its title there, its address. */
export const PAIR: Record<string, { archv: string; title: string; url: string }> = {
  'varun-shravan':   { archv: 'HejdukxScarpa',   title: 'John Hejduk × Carlo Scarpa',         url: 'hejduk-x-scarpa' },
  'kuldeep-ishita':  { archv: 'SANAAxAndo',      title: 'SANAA × Tadao Ando',                 url: 'sanaa-x-ando' },
  'devarsh-janhavi': { archv: 'AndoxCorrea',     title: 'Tadao Ando × Charles Correa',        url: 'ando-x-correa' },
  'nayan-sneha':     { archv: 'ItoxCorbusier',   title: 'Toyo Ito × Le Corbusier',            url: 'ito-x-corbusier' },
  'varun-sneha':     { archv: 'ScarpaxIto',      title: 'Carlo Scarpa × Toyo Ito',            url: 'scarpa-x-ito' },
  'sohil-jinal':     { archv: 'VenturixZumthor', title: 'Peter Zumthor × Robert Venturi',     url: 'venturi-x-zumthor' },
  'advaita-yash':    { archv: 'ZahaxMarx',       title: 'Zaha Hadid × Roberto Burle Marx',    url: 'zaha-x-marx' },
  'siddhesh-anuj':   { archv: 'ArchigramxBaeza', title: 'Archigram × Alberto Campo Baeza',    url: 'archigram-x-baeza' },
};

export const worldHref = (q: string) => `/virtual-gods/${WORLD_URL[q]}`;
export const pairHref = (q: string, p: string) => `/virtual-gods/${WORLD_URL[q]}/${PAIR[p].url}`;

/** archv.in page name → exhibition address (for the entrance circle). */
export function hrefForArchvPage(quadrants: any[], page: string): string {
  for (const q of quadrants) {
    if ((q.number ?? '').replace('_', '') === page) return worldHref(q.slug);
    for (const p of q.pairs) if (PAIR[p.slug]?.archv === page) return pairHref(q.slug, p.slug);
  }
  return '/projects/virtual-gods';
}

const fileName = (src: string) => decodeURIComponent(src.split('/').pop() ?? '').replace(/^\d{3}_/, '');

/** Which stage a picture from an archv.in page belongs to, by its file name. */
export function stageOf(src: string): Stage {
  const n = fileName(src);
  if (/Scrapin|Scarpin|ARC\.HV-x/i.test(n)) return 'illustration';
  if (/_(Back|Front|Left|Right|Top|Bottom|Isometric|Iso)\.(jpe?g|png)$/i.test(n)) return 'module-view';
  if (/^(Back|Front|Left|Right|Top|Bottom|Isometric)\.(gif|jpe?g|png)$/i.test(n)) return 'fusion-view';
  if (/^VG_.*\.gif$/i.test(n)) return 'fusion';
  if (/^([A-F]|\d{1,2})\.gif$/i.test(n)) return 'fusion-step';
  if (/^\d{2}\.jpe?g$/i.test(n)) return 'process';
  if (/^RIght\.gif$/.test(n)) return 'fusion-view';
  if (/\.gif$/i.test(n) && !/Evolution|Detail|Model-Render|Hi4|\d+R\.gif/i.test(n)) return 'module';
  if (/Process-Diagram|Evolution|Scene|Model-Render|Detail|R0?\d|D0?\d|R00|Render/i.test(n)) return 'world';
  return 'other';
}

/** Sort numbered or lettered fusion/process steps naturally, keeping summary tiles (e.g. 024_*, 026_*) at the end. */
export function sortSteps(srcs: string[]): string[] {
  const rank = (src: string): [number, number] => {
    const raw = decodeURIComponent(src.split('/').pop() ?? '');
    const n = fileName(src);
    // Summary/triangle build-step tiles (024_1..7, 046_8, 006_3, 026_9..12, 048_10) stay after numbered/lettered steps
    if (/^(024|026|046|048)_/.test(raw) || raw === '006_3.gif') {
      const m = n.match(/^(\d+)/);
      return [2, m ? Number(m[1]) : 99];
    }
    const letter = n.match(/^([A-F])\.gif$/i);
    if (letter) return [0, letter[1].toUpperCase().charCodeAt(0)];
    const num = n.match(/^(\d{1,2})\.(gif|jpe?g)$/i);
    if (num) return [1, Number(num[1])];
    return [3, 0];
  };
  return [...srcs].sort((a, b) => {
    const [ga, va] = rank(a);
    const [gb, vb] = rank(b);
    return ga !== gb ? ga - gb : va - vb;
  });
}

/** The names people's files go by on archv.in, where they differ from the YAML. */
const ALIASES: Record<string, string[]> = {
  advaita: ['advait', 'advaita'],
  sohil: ['sohail', 'sohil'],
  janhavi: ['janhavi', 'janvi', 'jahanvi', 'jhanvi'],
  siddhesh: ['siddhesh', 'sid'],
  devarsh: ['devarsh'],
};

/** Does this picture belong to this person (by first name, allowing aliases)? */
export function isPersons(src: string, name: string): boolean {
  const n = fileName(src).toLowerCase();
  const first = name.split(' ')[0].toLowerCase();
  return (ALIASES[first] ?? [first]).some(a => n.includes(a));
}

/** A fused pair's GIF on its world page is named after both members. */
export function isPairsFusion(src: string, members: { name: string }[]): boolean {
  return stageOf(src) === 'fusion' && members.every(m => isPersons(src, m.name));
}
