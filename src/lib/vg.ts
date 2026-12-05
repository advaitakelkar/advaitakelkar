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

/** Does this picture belong to this person (by first name, aliases, or legacy module slug)? */
export function isPersons(src: string, person: string | { name: string; module?: string }): boolean {
  const n = fileName(src).toLowerCase();
  const name = typeof person === 'string' ? person : person.name;
  const modBase = typeof person === 'string' ? null : person.module?.replace(/-\d+$/, '').toLowerCase() ?? null;
  const first = name.split(' ')[0].toLowerCase();
  const keys = [...(ALIASES[first] ?? [first]), ...(modBase ? [modBase] : [])];
  return keys.some(a => n.includes(a));
}

/** A fused pair's GIF on its world page is named after both members. */
export function isPairsFusion(src: string, members: { name: string; module?: string }[]): boolean {
  return stageOf(src) === 'fusion' && members.every(m => isPersons(src, m));
}
// ── December looks: each world's 2026 renders (web-sized WebP, Adi's own) ──
//
// Loops come from PC Visualiser (C:\ComfyUI\output\VG\web_loops\, 1080px)
// re-encoded to 720px: `<name>.mp4` (H.264, faststart) beside `<name>.webm`
// (VP9), no audio. heroPoster is the loop's own first frame so the fade-in is
// seamless; the page plays a loop only if its MP4 exists, else the still stands.
// VG02 has no loop on purpose: its comic text went soft in motion.

export interface VgDecemberPlate { src: string; title: string; alt: string; /** optional loop over this still */ loop?: string }

export interface VgWorldDecember {
  /** Adi's name for the look. */
  styleLabel: string;
  heroPoster: string;
  heroLoop: string;
  heroAlt: string;
  plates: VgDecemberPlate[];
  /** One 2020 world image and PC Visualiser's 2026 restyle of it, shown side by side. */
  restyle: {
    original: string;
    base: string;
    /** Archive URL when the same 2020 render also appears under another path (e.g. VG04's posters/render-01.webp). */
    archiveSrc?: string;
  };
}

const DEC = '/images/virtual-gods/december';
export const VG_LOBBY_BACKDROP = `${DEC}/lobby-artwork.webp`;

export const WORLD_DECEMBER: Record<string, VgWorldDecember> = {
  vg01: {
    restyle: { original: '/images/virtual-gods/vg/opt/stills/vg01-009-vg01-r03.webp', base: `${DEC}/vg01-restyle` },
    styleLabel: 'UV',
    heroPoster: `${DEC}/vg01-hero-poster.webp`,
    heroLoop: `${DEC}/vg01-hero.mp4`,
    heroAlt: 'World 01 in UV: violet and cyan forms glowing in a deep indigo space',
    plates: [
      { src: `${DEC}/vg01-hero.webp`, title: 'UV render', alt: 'World 01 UV render' },
      { src: `${DEC}/vg01-uv-01.webp`, title: 'World UV 01', alt: 'World 01 UV render 01' },
      { src: `${DEC}/vg01-uv-02.webp`, title: 'World UV 02', alt: 'World 01 UV render 02' },
    ],
  },
  vg02: {
    restyle: { original: '/images/virtual-gods/vg/opt/stills/vg02-009-arc-hv-vg-02-model-render-04.webp', base: `${DEC}/vg02-restyle` },
    styleLabel: 'Comic crisp',
    heroPoster: `${DEC}/vg02-hero.webp`,
    heroLoop: `${DEC}/vg02-hero.mp4`,
    heroAlt: 'World 02 drawn as a crisp comic spread in ink and terracotta',
    plates: [],
  },
  vg03: {
    restyle: { original: '/images/virtual-gods/vg/opt/stills/vg03-018-vg04-r3.webp', base: `${DEC}/vg03-restyle` },
    styleLabel: 'Metallic',
    heroPoster: `${DEC}/vg03-hero-poster.webp`,
    heroLoop: `${DEC}/vg03-hero.mp4`,
    heroAlt: 'World 03 rendered in copper against a black void',
    plates: [{ src: `${DEC}/vg03-hero.webp`, title: 'Metallic', alt: 'World 03 metallic render' }],
  },
  vg04: {
    restyle: {
      original: `${DEC}/vg04-2020-012-01.webp`,
      base: `${DEC}/vg04-restyle`,
      archiveSrc: '/images/virtual-gods/vg/posters/render-01.webp',
    },
    styleLabel: 'Illustrated',
    heroPoster: `${DEC}/vg04-hero-poster.webp`,
    heroLoop: `${DEC}/vg04-hero.mp4`,
    heroAlt: 'World 04: the striped vessel floating in the sky',
    plates: [
      { src: `${DEC}/vg04-whales-poster.webp`, loop: `${DEC}/vg04-whales.mp4`, title: 'Whale lattice', alt: 'World 04 illustrated: whale lattice' },
      { src: `${DEC}/vg04-illustrated-lattice.webp`, title: 'Interior lattice', alt: 'World 04 illustrated: interior lattice' },
      { src: `${DEC}/vg04-illustrated-heat.webp`, title: 'Heat', alt: 'World 04 illustrated: heat' },
      { src: `${DEC}/vg04-illustrated-kaleidoscope.webp`, title: 'Kaleidoscope', alt: 'World 04 illustrated: kaleidoscope' },
      { src: `${DEC}/vg04-illustrated-shell.webp`, title: 'Floating shell', alt: 'World 04 illustrated: floating shell' },
    ],
  },
};

// ── The artists: one list, derived from the YAML members ──
//
// The YAML is the only place a person is assigned to a pair, so the list and
// the cross-wheel arcs both read from here. Anyone who sits in more than one
// world gets an arc linking their modules.

export interface VgArtistSeat { q: string; number: string; color: string; pair: string; module?: string; architect: string }
export interface VgArtist { name: string; key: string; seats: VgArtistSeat[] }

export const artistKey = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

export function artistsOf(quadrants: any[]): VgArtist[] {
  const byName = new Map<string, VgArtist>();
  for (const q of [...quadrants].sort((a, b) => a.number.localeCompare(b.number))) {
    for (const p of q.pairs) {
      for (const m of p.members) {
        const a = byName.get(m.name) ?? { name: m.name, key: artistKey(m.name), seats: [] };
        a.seats.push({ q: q.slug, number: q.number, color: q.color, pair: p.slug, module: m.module, architect: m.architect });
        byName.set(m.name, a);
      }
    }
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}
