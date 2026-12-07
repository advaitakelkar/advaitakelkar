import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { MEDIA_ROLES } from './lib/mediaRoles';

// The discipline axis — WHAT a project is (Architecture, Interior, Research…).
// Mirrors the `Type` property in the Notion Projects database, one per project.
// Studios do NOT belong here; they are the `studios` collection below. Keeping
// both in this one list is what grew the filter bar to 17 entries, half of
// which answered a different question from the other half.
const tags = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/tags' }),
  schema: z.object({
    name: z.string(),
  }),
});

// The studio axis — WHO the work was made with. A second level under
// `category`, never a peer of it: Notion stores exactly this as the second
// value of its `Category` multi-select, e.g. ["🏢 Work", "FKD"].
const studios = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/studios' }),
  schema: z.object({
    name: z.string(),
    displayName: z.string(),
    // Tab label where the full name will not fit. Spelled out rather than
    // sliced from displayName, which produced "F'K" and "STU".
    shortName: z.string().optional(),
    // The bucket this studio sits under, so /work/<studio> can be derived.
    category: reference('categories'),
    // Tab position within its category, lowest first; unset ones follow.
    order: z.number().optional(),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/categories' }),
  schema: z.object({
    name: z.string(),
    displayName: z.string(),
    // Editable copy for the category archive page (inline edit mode writes here).
    tagline: z.string().optional(),
    intro: z.array(z.string()).optional(),
    // Image used for og:image / social link previews on this category page.
    // Falls back to the site-wide portrait in Base.astro when omitted.
    shareImage: z.string().optional(),
    // Outbound tabs: sit in the category's tab row after its groups, each a
    // link off the site (the collective's old website, its Instagram).
    links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
  }),
});

// Editable prose for the static pages (home, about). Inline edit mode writes
// these YAML files; the pages render from them instead of hard-coded strings.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/pages' }),
  schema: z.object({
    tagline: z.string().optional(),
    intro: z.array(z.string()).optional(),
    role: z.string().optional(),
    degree: z.string().optional(),
    bioLead: z.string().optional(),
    bioMore: z.array(z.string()).optional(),
    careerTagline: z.string().optional(),
    skillsetSubtitle: z.string().optional(),
  }),
});

const galleryViews = z.array(z.object({ image: z.string(), caption: z.string(), alt: z.string() }));

const projects = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    shortName: z.string().optional(),
    numbr: z.number().optional(),
    year: z.string().optional(),
    client: z.string().optional(),
    size: z.string().optional(),
    location: z.string().optional(),
    status: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    passcode: z.string().optional(),
    // 'ai-works' and 'project-01' are the written names for `cards` and
    // `renders`. See projectTemplates.ts.
    template: z.enum(['ai-series', 'project-01']).optional(),
    // A one-off interactive piece rendered under the copy. 'bom-mum' is
    // the B.Arch thesis timeline (BomMumTimeline.astro).
    interactive: z.enum(['bom-mum']).optional(),
    design: z.string().optional(),
    making: z.string().optional(),
    smallIntro: z.string().optional(),
    designBrief: z.object({
      abstract: z.string(),
      hypothesis: z.string().optional(),
      brief: z.string().optional(),
      coverViews: galleryViews.optional(),
      coverFilm: z.object({ src: z.string(), poster: z.string(), label: z.string() }).optional(),
      background: z.object({
        text: z.string(), views: galleryViews, anchor: z.string().optional(),
        sections: z.array(z.object({ title: z.string(), paragraphs: z.array(z.string()) })).optional(),
      }).optional(),
    }).optional(),
    description: z.any().optional(),
    collaborator: z.string().optional(),
    program: z.string().optional(),
    coverImage: z.string().optional(),
    // A path, or a path with its role on a Work page and a caption. The
    // role lives here, beside the image, and nowhere else.
    multiImage: z.array(z.union([z.string(), z.object({ image: z.string(), role: z.enum(MEDIA_ROLES).optional(), caption: z.string().optional() })])).optional(),
    // If set, the project-list scrub draws from these instead of all images
    // (e.g. renders only, no sketches). The project page still shows everything.
    scrubImages: z.array(z.string()).optional(),
    /* Project Template 01 only, desktop only: one fixed picture beside the
       copy. It never changes and it is not part of the rail — the rail is the
       work and it moves; this is a still to read the text against. Defaults
       to nothing, so a project without one simply keeps the full-width copy. */
    sideImage: z.string().optional(),
    // Project Template 01: one picture shown whole, at its own proportions,
    // above the room tabs (a cut file, a long drawing). Never cropped.
    leadImage: z.string().optional(),
    // Project Template 01: full-width pictures above the rooms or slider,
    // each with an optional line under it (the place, before the work).
    leadFigures: z.array(z.object({ image: z.string(), caption: z.string().optional(), role: z.enum(MEDIA_ROLES).optional() })).optional(),
    // Project Template 01: text on the left, pictures on the right as a
    // slider that advances by itself — shown instead of the rooms.
    // Project Template 01: the copy, then every leadFigure in one slider
    // below it — no picture beside the text, no rooms, no chapters.
    // Barley and Bun and RFLCT.
    slider: z.boolean().optional(),
    leadSlides: z.object({
      label: z.string().optional(),
      text: z.string().optional(),
      // Facts under the text, as label + value pills.
      pillRows: z.array(z.object({ label: z.string(), items: z.array(z.string()) })).optional(),
      images: z.array(z.string()),
    }).optional(),
    /* Same slot, moving. When set, the still is played instead of shown, and
       `sideImage` becomes its poster — so a project declares one or the other
       picture and never two competing ones. Muted and looping, because it
       sits beside the copy as a texture rather than as something to watch;
       anything that needs sound is a film and belongs in the rail. */
    sideVideo: z.string().optional(),
    /* How an AI project was actually made, as data rather than prose. One
       entry per RUN: several projects were generated more than once — Alt
       Verse exists as a Midjourney set and again as a local SDXL regen — and
       the page names all of them rather than picking the latest.

       `where` is the part that is hard to find out afterwards and easy to
       state: 'local' is Adi's own machine, 'cloud' is a hosted service, and
       'hybrid' is a project whose runs were split across both. */
    pipeline: z.array(z.object({
      // TXT2IMG, IMG2IMG, IMG2TEXT — what the run turned into what.
      kind: z.string(),
      // What the run WROTE. The masters are PNG throughout; the site serves
      // webp, which is a publishing decision and not part of the pipeline.
      ext: z.string().optional(),
      model: z.string(),
      // The family underneath, where the model name does not say it: SDXL,
      // FLUX.2. Omitted for a hosted model that is its own family.
      base: z.string().optional(),
      // Render size, not the web-sized file in public/.
      size: z.string().optional(),
      where: z.enum(['local', 'cloud', 'hybrid']),
      // What it was driven with — ComfyUI, Discord. Omitted when obvious.
      tool: z.string().optional(),
      // Sampler, steps, upscales. The part the fold opens to.
      detail: z.string().optional(),
      caption: z.string().optional(),
    })).optional(),
    /* Project Template 01 only: how the groups behind `views` are chosen
       between. 'tabs' is a row of pills and suits a flat with eight rooms;
       'chapters' is a numbered column of dropdowns and suits a study read in
       order. Same data, different control. Defaults to tabs. */
    groups: z.enum(['tabs', 'chapters', 'grid']).optional(),
    // A closing credit under the work: the person's face, a sentence and a
    // link — where the rest of a collection lives.
    collectionCredit: z.object({
      person: z.string(),
      text: z.string(),
      label: z.string(),
      href: z.string(),
    }).optional(),
    /* ── Views, for a project that is renders rather than photographs ──────
       A rendering project does not have N images; it has N VIEWS, and each
       view was rendered several times. Those alternates are variations of one
       picture, not more pictures — listing them flat made XBKC read as 51
       works when it is thirteen.

       So a view carries its chosen image and the variations behind it. The
       deck shows the chosen ones, one per view, and a card shows the cover
       alone: a thumbnail strip of the same room six times says nothing. */
    views: z.array(z.object({
      alt: z.string().optional(),
      annotations: z.array(z.object({ heading: z.string(), lines: z.array(z.string()) })).optional(),
      drawingSource: z.string().optional(),
      // The room this view is of. The renders template makes one tab per
      // room, in the order the rooms first appear here.
      room: z.string().optional(),
      label: z.string().optional(),
      // A line of text for the view's group. In the grid layout a group
      // whose first view carries one sets it on the left, the pictures right.
      note: z.string().optional(),
      // A text block set under this one picture (grid layout only).
      caption: z.string().optional(),
      image: z.string(),
      role: z.enum(MEDIA_ROLES).optional(),
      variations: z.array(z.string()).optional(),
    })).optional(),
    // One line under the description: what the work set out to do.
    aim: z.string().optional(),
    // Everyone who made the work, as pills under the description — for
    // collaborations larger than the people row (ARCHV's open calls).
    participants: z.array(z.string()).optional(),
    // Further facts drawn the same way: a label pill, then its values.
    pillRows: z.array(z.object({ label: z.string(), items: z.array(z.string()) })).optional(),
    // Team members shown as avatar circles + names on the project page.
    // Names must match the PEOPLE registry in projects/[slug].astro.
    // Defaults to Advaita only when omitted.
    people: z.array(z.string()).optional(),
    // Names from `people` who act as professor/mentor ON THIS PROJECT — they
    // sit left of the divider. Augments the global always-professor list
    // (Samir, Faizan, Siddhesh, and the SCAD professors).
    professors: z.array(z.string()).optional(),
    // How two or more chapters are moved between. 'tabs' (default): the row
    // picks the one chapter on screen. 'scroll': every chapter open, read
    // straight through; the row stays pinned under the top bar, a tap scrolls
    // to its chapter, and the highlight follows the reader.
    chapterNav: z.enum(['tabs', 'scroll']).optional(),
    // Long-form chapter dropdowns rendered below the summary on the project
    // page (replaces the Design/Making sections). body is raw HTML.
    chapters: z.array(z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      body: z.string(),
    })).optional(),
    // Download pills (e.g. Summary / Book PDFs) shown under the summary. Each
    // pill only renders once its file exists in public/ (publicFileExists).
    downloads: z.array(z.object({
      label: z.string(),
      href: z.string(),
    })).optional(),
    // Discipline — one per project. Array kept for backwards compatibility
    // with existing consumers, but the taxonomy is now single-valued.
    tags: z.array(reference('tags')).optional(),
    category: reference('categories').optional(),
    // Which studio the work was made with, within that category.
    studio: reference('studios').optional(),
  }),
});

// Interactive exhibitions (currently only Virtual Gods). The wheel, the
// quadrant rooms and the pair rooms all render from this one file — asset
// slugs here map to public/images/virtual-gods/vg/ (built by
// scripts/build-vg-assets.sh). An empty `module` means that participant's
// individual GIF was never archived; the UI degrades to name + architect.
const exhibitionMember = z.object({
  name: z.string(),
  module: z.string().default(''),
  architect: z.string(),
});

const exhibitionPair = z.object({
  slug: z.string(),
  label: z.string(),
  film: z.string().default(''),
  // The pair's page on the original archv.in, paragraph by paragraph.
  body: z.array(z.string()).optional(),
  // Every picture that page carried, in its order (the rebuilt originals in public/archv-in/images/).
  gallery: z.array(z.string()).optional(),
  // The pair's fused model on Sketchfab (model uid), as embedded on archv.in.
  sketchfab: z.string().optional(),
  members: z.array(exhibitionMember),
});

const exhibitions = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/exhibitions' }),
  schema: z.object({
    title: z.string(),
    year: z.string().optional(),
    tagline: z.string().optional(),
    intro: z.array(z.string()).optional(),
    // The exhibition hub on archv.in, picture by picture.
    gallery: z.array(z.string()).optional(),
    quadrants: z.array(z.object({
      slug: z.string(),
      position: z.enum(['tl', 'tr', 'bl', 'br']),
      color: z.string(),
      label: z.string(),
      architects: z.array(z.string()),
      film: z.string().default(''),
      // VG01–VG04, as the worlds were numbered on archv.in.
      number: z.string().optional(),
      // The world's page on the original archv.in, paragraph by paragraph.
      body: z.array(z.string()).optional(),
      // Every picture that page carried, in its order.
      gallery: z.array(z.string()).optional(),
      // The world's model on Sketchfab (model uid), as embedded on archv.in.
      sketchfab: z.string().optional(),
      methodology: z.array(z.string()).optional(),
      renders: z.array(z.string()).optional(),
      pairs: z.array(exhibitionPair),
    })),
  }),
});

export const collections = { projects, tags, categories, studios, pages, exhibitions };
