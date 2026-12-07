# COMPLETION.md — finishing advaitakelkar.com

This is the live worklist. The `website` agent drives from it: read it, work the top item,
update it, stop. One project at a time. Adi does the writing; the agent structures, asks, drafts
from what he says, and verifies.

Last surveyed: **2026-09-09** — HEAD `be65d53`, `pnpm build` = 80 pages.

## Portfolio 2027 PDF — release uploaded, local review, 7 December 2026

Adi chose the 32-page V5. Release `portfolio-2027` is public on GitHub (35,595,723 bytes, SHA-256 `d5de4afc…`); `src/data/portfolio.js` points at it, so the Portfolio links are on locally. Local preview with the Function: `http://localhost:4330`. Not pushed. Before a push: PDF page 12 links to Tower of the Quiet Witness, which is `draft: true` locally (still live today).

---

## Powerhouse Chapter 5, The Site — local review, 5 December 2026

Chapter 5 written from the New York site research of 5 December (General Research bot report `nyc-ev-charging-powerhouse-site-selection.md`). Table 5.1 names five candidates: Downtown Jamaica (Queens), Jerome–Gun Hill garage (Norwood, Bronx), Brooklyn Army Terminal East Lot (Sunset Park), St. George courthouse garage (Staten Island), Atlantic Basin (Red Hook). Lead named in 5.6: Downtown Jamaica, to be confirmed on site; the Bronx garage (Jerome–190th from Adi's October shortlist, or Jerome–Gun Hill from the research) is left open for Adi. 49 notes, bibliography 101 → 144. Four new Manim loops (5.1, 5.2, 5.4, 5.5); scenes in the Architect bot's `powerhouse-graphs/site5/`, copies in Drive `Powerhouse graphs/chapter-5-site-2026-12-05/`. Chapters 2.0, 4.0 and 4.6 reworded only to point at Chapter 5. Cells with no sourced figure read "not found". `pnpm check` and `pnpm audit:responsive` (1,045 cases, production preview) passed. Local only; no commit or push.

## Powerhouse thesis graphs — local review, 5 December 2026

Adi asked to put all eight new graphs on the site and view them locally. Added to The Powerhouse: stations by opening date (§1.1), fleet against the plug (2.0, after paragraph 4), New York ports (end of 2.0), parking per household (2.1), places of waiting (2.3), stop times (2.4), canopy against one stop (3.4), programmes without the plug (3.6). New `PowerhouseGraph.astro` + `powerhouse-graphs.json`; web files in `public/powerhouse/graphs/` (1600×900, built from the Architect bot's `powerhouse-graphs/final/`). Loops load on scroll; reduced motion gets stills. Source, units and caveats are real text. Graph 2 uses the full loop (Adi has not chosen). `pnpm check` and `pnpm audit:responsive` (1,045 cases) passed. Local only; no commit or push.

---

## Virtual Gods exhibition — wheel lobby, December worlds and final credits — 4 December 2026

Rebuilt the Virtual Gods exhibition across Phase A and Phase B: optimised web video/still assets, fixed swapped VG03/VG04 films and posters, promoted the interactive process wheel to `/virtual-gods` as the exhibition lobby (with the mobile quadrant compass and duplicate hub/toolbar removed), added December hero loops (VG01, VG03, VG04) and `2020 · 2026` side-by-side restyle comparisons on VG01–VG04, and dropped the duplicate 2020 restyle originals from the VG01–VG04 archive grids. Applied Adi’s final content/design choices: VG02 Toyo Ito credited to Ishita Parmar (14 lobby artists; connecting arcs for Ishita VG01 ↔ VG02 and Varun VG01 ↔ VG03; Sneha Desai in VG03 only), VG01 Shravan Suresh mapped to John Hejduk and Varun Mehta to Carlo Scarpa, VG03 accent colour set to copper (`#c87f56`) across world/pair pages and compass, and `/projects/virtual-gods` right half left intentionally blank. Verified with `pnpm check` and full `pnpm audit:responsive` (1,045 cases). Authorized by Adi ("once completed push"); pushed to `main` from the PC. 5 December: removed the `/virtual-gods → /projects/virtual-gods` 301 from `public/_redirects`, which reversed the 30 September "one entrance" decision — the lobby and its 51 `href="/virtual-gods"` links were bouncing to the project page on the live site.

---

## Site check fixed on Windows — 4 December 2026

`pnpm check` failed on the PC in `scripts/audit-built-site.py`: HTML was read with the Windows default encoding, and `rel` paths used backslashes (48 false missing fragments). It now reads UTF-8 and compares POSIX paths. Authorized by Adi ("Okay fix and takeover"); pushed to main from the PC.

---

## Union Pier location, history and site analysis — local review, 20 November 2026

From Adi's earlier Prism H2O boards: three location circles, a 5 x 2 historical timeline board with dated events, six existing site analysis maps with a SWOT panel, plans turned harbour-up, Abstract and Brief in two columns, chapters reordered (103 drawings, 11 chapters). Checks and audits pass. Still to do: six proposed analysis maps, the long site section, plan restyle to the old numbered key, layered Photoshop files. Local only, not committed.

---

## Union Pier matched aerials and key plans — local review, 20 November 2026

Adi asked for before/proposed aerials in the same frame, with the existing aerial fixed and existing buildings untouched. A01, A05 and A06 proposals were generated into the existing aerials and composited outside-site pixel-exact; A03/A04 already matched. Block axonometrics switched to the Indian Miniature finals, each beside a squared-up key plan (B01 finished, B02–B09 straightened cut plans for now). Masterplan reordered: city plan, site plan, ground floor plan. OpenStreetMap panel removed from this project. Ground floor plan with land use added (95 drawings); checks and audits pass. Still to do: eight key plans (skipped for now at Adi's request), Adi's review. Local only, not committed. Details in `docs/union-pier-documentation.md`.

---

## Powerhouse film and typography — 4 November 2026

Added the v12 90-second film as a 1280px web export with muted autoplay, looping, native controls and reduced-motion handling. Abstract spans two text columns; hypothesis and video share the next row; Mindmap/PDF links and team portraits follow below. The black title includes the film’s circle/lightning mark as the first O. Collapsed headings and pinned earlier headings are compact. Standard site body text and Powerhouse chapter prose use 14px; the reading contract matches. Source film stays in the canonical Drive film folder.

---

## Powerhouse architectural programme diagrams — local review, 2 November 2026

Completed 27 reference-based architectural studies after Adi approved the courtyard test and requested centred artwork with more white surroundings. Historical overview is a compact 3 × 2 grid (two columns on phones); eight history studies, five charging settings and 14 programme/framework assets share moderate detail and about 10% sketch character. Abstract is 12–14px beside the larger hypothesis. Original quantitative tables/series are preserved; catalogue title corrected to 23 to match Table 3.1. Full-size viewer is centred and keyboard-verified. PNG/WebP masters, prompts, hashes and contact sheets are saved in the existing Desktop Powerhouse image folder. `pnpm check`, asset verification and focused desktop/phone browser checks passed. See `docs/powerhouse-programme-diagrams-2026-11-02.md`. Local only; no commit, push or publication.

---

## Malad pale plan and two-column story — local review

Adi approved pale v3: muted material colours with all textures retained, a fully black left wall, black cut-wall fills, white schematic kitchen blocks and transparent exterior. Seven vector numbers match the right-hand legend; the desktop plan and legend use a 66/33 split and stacks above its key on smaller screens. SVG dimensions and labels work in the enlarged viewer. Project story now flows in two columns from 700px and one column below it. Originals and generated masters are preserved. Build checks passed. Local only.

---

## Project story is personal experience — local review, 31 October 2026

Adi clarified that Project story records his own experience and responsibilities, distinct from the Brief (design problem) and Abstract (architectural response). SOCIAL Malad now describes growing up near Inorbit, revisiting the mall, starting during COVID as work resumed, the client accepting his first central-bar/terraced-seating idea, and leading his first complete solo project through execution. Brief and Abstract are retained. Local only.

---

## SOCIAL Malad writing example — local review, 31 October 2026

Adi directed the Work-project rewrite: Brief frames the design problem; Abstract explains our architectural response in his studio voice. Applied the shared humanizer skill to SOCIAL Malad as the first example and aligned its longer project story. Adi confirmed that the constraint is the space provided by the mall, not a river view. Local only; other Work project copy awaits review of this example.

---

## Abstract and Brief width — local review, 31 October 2026

Adi requested matching full widths for Abstract and Brief. Both now fill their shared text column rather than using a font-dependent 68ch cap. Abstract remains 12–14px; Brief styling is retained. Local only.

---

## Compact Abstract text — local review, 31 October 2026

Adi requested a 12–14px responsive size for Work-project Abstract body text only. Added an Abstract-specific class and compact reading contract; Brief typography remains unchanged. Local only, pending review with the other unpublished changes.

---

## SOCIAL Vashi realistic renders — local review, 31 October 2026

At Adi’s request, all six Real views were regenerated from the original photographs with cleaner photographic lighting, faithful brick/material character and sparse occupancy (maximum three people). Versioned clean-v2 WebPs were made for all six views; Adi subsequently removed the two fisheye night views from the gallery, leaving four selected main views. Originals and prior edits remain. Updated captions disclose AI-assisted architectural rendering. Plans, illustrations and construction details retain their existing assets. PNG masters and generation/source manifest are in the website chat’s outputs/social-vashi-rerenders. Local only; review before publishing.

---

## Independent navigation pills — local review, 31 October 2026

Adi requested removing the rectangular band behind compact navigation. Removed the breadcrumb row background, border radius and inner padding, retaining individual pill/circle fills and the compact filter gap. Local only, together with the preceding Pages and spacing revisions.

---

## Compact bottom spacing — local review, 31 October 2026

Tightened the gap between the projects filter row and the bottom navigation to 6px. Dock padding is 4px above and at least 6px below, retaining the safe-area inset. Primary controls remain 44px. Build/static checks and nine phone/tablet layout cases passed. Local only; retains the preceding unpublished compact Pages list.

---

## Compact Pages list — local review, 31 October 2026

Adi requested the same Pages list with denser spacing and local review before publication. Secondary list rows are 32px with tighter padding/dividers; the panel uses an opaque theme background for legibility over page content. Primary dock controls retain their 44px targets. The responsive contract tracks the secondary 32px floor separately. No item/order changes. Local only: do not publish until Adi reviews.

---

## Mobile navigation correction — 31 October 2026

Adi clarified that the right-arrow category control must be removed from the compact dock. The control and category group are now explicitly hidden below 1024px, freeing the row for Back, Home, About, Projects and Pages. This supersedes the preceding mobile category-menu change. Desktop navigation retains its category control.

---

## Mobile navigation arrow — 31 October 2026

Corrected the stretched category control in the bottom dock: east-pointing arrow in a fixed 44px circle, with an operable category menu above it on mobile. Mobile menus start closed; Escape restores focus. Checked seven widths (320–1023), expanded 320px layout and Work navigation. `pnpm check` passed; publication uses the full responsive CI gate.

---

## Work image source repair — 31 October 2026

Seven Wadala photographs now use exact higher-resolution originals from F’KD Workshop; seven unmatched views still need larger masters. Karjat’s plan is restored from the native Illustrator source at 2900 × 3700 with factual room notes. Jude’s extra E is removed with a 29 × 50-pixel patch; the rest of the image is pixel-identical. All previous assets remain preserved. See `docs/image-source-repair-2026-10-31.md` for sources, method and validation. Adi authorised testing and publication in the website chat.

---

## Work articles — editorial redesign, 31 October 2026

Reviewed all 18 Work projects and 231 referenced images. Preserved the top two-column introduction and all main-slide selections. Lower pages now use a three-column editorial system with 2×2 plans/isometrics, 2×1 sections, smaller 1×2/1×1 details, numbered captions and reading notes. All 120 existing lower figures remain; Jude Bakery adds a four-view photo essay. See `docs/work-articles.md`.

All 198 Work-route/width combinations passed local browser geometry and reading checks. The shared contract now covers all 18 Work routes (363 full-site cases). Drawing viewer interaction review found and fixed global arrow navigation intercepting image scrolling. Artwork remains unchanged; low-resolution Wadala imagery and the 748px-wide Karjat plan need better original exports for high-detail viewing. Publication is authorised in the website chat and runs through the existing GitHub deployment gates.

---

## Powerhouse — editable four-chapter book, 26 October 2026

At Adi’s request, all four current website chapters were rebuilt as `The Powerhouse_Thesis Book_Ch1-4.indd` in the thesis Book folder. The preceding edition and a dated backup remain preserved. The 35-page book includes 29 sections, native diagram and map components, six native tables, 116 chapter notes, 117 bibliography entries and 117 linked note references. All 110 manuscript paragraphs match the website source; all 75 Chapter 2–4 figure panels are present. No placed image/PDF/SVG dependencies, missing fonts or overset text.

Native INDD and IDML, the editing guide and verification record are beside the book. The matching PDF was exported from InDesign and copied to the local website; `pnpm book:pdf` now defaults to Ch1-4. PDF verified at 35 pages with selectable text and vectors, with no raster images. Local only; no commit, push or publication.

---

## SOCIAL Vashi — publication approved, 25 October 2026

Adi reviewed the local gallery and subsequently requested publication, commit and push. This supersedes the earlier local-only restriction.

- 18 edited images: Real (6), Details (7), Architectural illustration (5).
- Two plans and three concept views were redone to match Adi's supplied textured architectural illustration references. Plans keep the kitchen wing schematic; construction details retain their work-in-progress state.
- Project access enabled for the approved publication. Masters, source mapping and prompts: Codex `outputs/social-vashi`; source copies in Desktop/Vashi/Edit 1.
- Validation passed: 98-page production build, breakpoint/glyph/icon lints, 18 unique images and original checksums, and local browser review of all three categories and both reference-style plans. Local preview: http://127.0.0.1:8767/projects/social-vashi/ . Commit and deployment follow Adi’s publication approval.

---

## How this site defines "done"

**A project is locked until its slug is added to `PUBLIC_PROJECT_SLUGS` in
`src/lib/projectAccess.ts`.** The lock is a single site-wide soft gate (SHA-256 hashed
password, sessionStorage). Locked = not finished. Unlocking a project is the *last* step of
completing it, not a toggle you flip early.

So "finish the website" = for each project: complete its content → add its slug to the bypass
list → it goes public.

**A project's content is complete when its YAML has all of:**

| Field | Rule |
|---|---|
| `name`, `shortName`, `year`, `location`, `status` | present |
| `category` | one of: academic · work · freelancer · archv (matches `src/content/categories/`) |
| `tags` | ≥1, from `src/content/tags/` |
| `smallIntro` | one real sentence — the hook. **Not** "Project introduction placeholder." |
| `description` | ≥2 `<p>` paragraphs of real prose. **Not** "Project description placeholder content." |
| `coverImage` | real file in `public/images/<slug>/` |
| `multiImage` | ≥3 real images (the scrub needs them) |
| `people` | credited correctly (see credit rules below) |
| `client` / `professors` | where they apply |

Reference a known-good file: `src/content/projects/carlo.yaml`.

**Credit rules** (from Adi, they're social not technical — get them right):
- ARCHV projects → Advaita, Varun Mehta, Nayan Mote, Sneha Desai
- Studio 823 projects → Advaita, Samir Raut, Faizan Khatri (left of divider — colleagues)
- FKD projects → Advaita, Devarsh Deth, Faizan Khatri (Samir removed from all FKD)
- Devarsh Deth, Dhruv Chavan → *friends*, right of divider, never "colleague"
- Adi's own portrait always goes **last** in any people row.

---

## Status snapshot

Re-surveyed **2026-09-26** at HEAD `78361a4` with `pnpm audit:jev` (see below). Supersedes the
2026-09-09 snapshot, whose cover count was wrong.

- **52 projects. 12 public, 40 locked.**
- **Images are the bottleneck, not writing.** Only **13 projects have a `coverImage`**, and only
  those 13 have any gallery images at all. The 39 others render with no cover and no gallery.
- **7 are hard placeholders** (literal "placeholder" text, no images).
- **2 are featured on the homepage data but locked:** `episodeone-powai`, `scad-design-built`.
  (The homepage now only shows public projects with covers, so neither leaks, but see Tier 0.)
- Pages (`home.yaml`, `about.yaml`) — copy is real and in good shape. No placeholders.

### Checking content with Jev

```bash
aihub run typesafe -- pnpm audit:jev
```

`scripts/jev-audit.mjs` checks fields, cover and image files in code, and asks Jev (TypeSafe) to
score each `smallIntro` (0–3) and `description` (0–3) and flag draft leftovers. About $0.002 and
under a second for all 52. Scores sort the worklist; they are not verdicts. Two known
disagreements from the first run: `space-pirates` intro scored 2.0 but reads fine; `hanma-fam`
got a 0.4 draft flag with no draft text in it. Pages near the cut-offs can flip between runs.

### Public now (12) — leave locked-list alone, but re-check content quality
`alt-verse` · `architect-x-architects` · `carlo` · `concrt` · `deleuze-guattari` · `hanma-fam` ·
`indian-royals` · `shelf` · `space-pirates` · `sups-cards` · `sups-in-the-hinterland` · `xbkc`

Weakest public text (intro/description): `sups-in-the-hinterland` (2.3/2.3), `alt-verse`
(2.2/2.5). Tighten these first.

### Tier 0 — featured but locked (1)

| slug | name | gap |
|---|---|---|
| `scad-design-built` | SCAD Design Built | the thesis studio, uses `chapters`. Has cover + 11 images, text 3.0/2.6. Decide: finish and unlock, or drop `featured: true` |

*(Note: `episodeone-powai` resolved 2026-10-25 with 14 curated images, cover, full gallery and unlocked.)*

### Tier 1 — hard placeholders (7)
No real content at all. Each needs intro + description + cover + 3 images from scratch.

`ai-collaboration` · `bom-mum` · `karshid-resort-and-homestay` · `mumbai-masshousing` ·
`siddharth-municipal-general-hospital` · `skadoogee` · `tower-of-the-quiet-witness`

> `tower-of-the-quiet-witness` and `union-pier-charleston` are the active SCAD studios — their
> source files carry the `TOQS_` / Union Pier working sets in `~/My Drive/HUB/1 Projects/`.

### Tier 2 — text is done, images missing (11)
Jev scores the writing finished (intro ≥2.2, description ≥2.6). Only images stand between these
and unlocking. Fastest wins on the site.

`dakughar` · `dhal-ni-pol` ·
`saltwater-cafe-bandra` · `seven-gardens` · `social-vashi` · `social-wadala` ·
`the-jude-bakery-project` · `under-the-tree-karjat` · `unplugged-jamshedpur`
*(Note: `episode-kolkata` resolved 2026-10-25 with 12 curated images, cover, full gallery and unlocked.)*

### Ready for visual review (1)

`gong-powai` — project text rebuilt from the drawing set; client corrected to Speciality
Restaurants; 5 interior visualisations and 23 text-free plans, sections and bar details added.
The project remains password-protected until the assembled page has been reviewed.

### Tier 3 — text needs work, and images missing (18)
Weakest description first (intro/description):

`pet-pod` (1.9/1.8) · `vndls` (1.6/1.9) · `goonj` (2.1/1.9) · `scarpin` (2.3/1.9) ·
`the-4th-dimention` (2.5/2.0) · `gully` (1.7/2.0) ·
`open-source-design-library` (2.2/2.2) · `reflct` (2.8/2.2) · `virtual-gods` (2.6/2.3) ·
`human-pods` (2.8/2.4) · `roberto-burle-marx-stickers` (2.1/2.4) · `tilak-nagar-cricket-park` (2.0/2.5)

*(Note: `pet-park` resolved 2026-10-25 with 12 curated images, drawing, 3D visualisations, cover, full gallery and unlocked.)*

Good description, weak intro line only (a one-line fix each):
`habersham-hall` (0.1 — intro is a course code) · `union-pier-charleston` (0.0 — course code) ·
`social-malad` (2.1) · `social-city-mall` (2.1) · `mainland-china-andheri` (2.0)

---

## How to unlock a finished project

1. Confirm content complete (table above) and `pnpm build` passes.
2. Add the slug to `PUBLIC_PROJECT_SLUGS` in `src/lib/projectAccess.ts`, keep the array alphabetical.
3. `pnpm build`, spot-check the page renders unlocked.
4. Move the slug from a Tier list to "Public now" in this file, same commit.
5. Push. Live in ~2 min (no staging — see `WORKFLOW.md`).

---

## Blockers to clear before sending the site to firms

From `AUDIT-2.md` (code audit) — these aren't content, but they undercut a first impression:

- **P1** `sync_from_notion.cjs` silently wipes the 9 `featured` flags — **do not run `pnpm sync-notion`** until fixed.
- **P1** `js-yaml` missing → `pnpm sync-to-notion` crashes. `pnpm add -D js-yaml`.
- **P1** muted text fails WCAG AA in 5 of 7 colour schemes — darken the tinted `fg` tokens.
- **P2** colour switcher doesn't survive reload (sessionStorage + re-randomise on ⌘R).

---

## Log

- 2026-09-09 — file created. Snapshot: 10/50 public, 7 placeholders, 3 featured-but-locked.
- 2026-09-26 — re-surveyed with `pnpm audit:jev`. 12/52 public, 13 with covers, 7 placeholders,
  2 featured-but-locked. Tiers regrouped by what blocks each project (images vs text).


## 2026-09-11 — Adi’s audit decisions and local implementation

This entry supersedes earlier audit assumptions: website content and credits are authoritative. Design and Making are future sections and may remain empty. Do not invent prose or alter credits from Notion.

- Portfolio download replaced with Work in progress; placeholder PDF archived under ignored source-files, outside public assets.
- Shared public-project list retains the same ten projects. Homepage only features public projects with covers; featured data stays unchanged. Public projects are included in the sitemap.
- Full-name search results and no-match state; stronger breadcrumb visibility.
- Exclusive project/chapter toggles, keyboard gallery access and focus restoration; reduced-motion handling in the main gallery and homepage name effect.
- Page templates: three remain (project-01, ai-portrait, ai-landscape) — see "The template list" in CLAUDE.md.
- Notion comparison saved at /Users/adi/Dev/advaitakelkar-website/outputs/notion-website-comparison-2026-09-11.md. No Notion writes or full sync performed.
- Validation: 80-page build, three style lints, TypeScript checks of new helpers, browser interaction checks, and 18 page/viewport overflow checks passed. Existing logo-resolution and admin-bundle build warnings remain.
- Local changes only; not committed, pushed or published.

## 2026-09-30 — One Virtual Gods exhibition entrance

Adi confirmed `/projects/virtual-gods` is the main exhibition page. Removed the redundant
Enter the exhibition links and duplicate `/virtual-gods` landing page; the old address redirects
to the project page. World and pair navigation returns there. The embedded map now introduces
the works without repeating the exhibition title and introductory prose.

### Virtual Gods navigator redesign

Adi requested the circle alone as the opening slide. The project URL now renders a dedicated
map-only entrance. All four world and eight pair pages share a persistent map and linked
world/pair key with current-page indication, plus previous/next and return-to-map links.
The project content remains in YAML; the former long scroll exhibition is not mounted.

Adi refined the entrance: use the standard GONG-style project introduction above the
circular navigator. Virtual Gods now reuses the project template for title, metadata,
people, original description and cover as side image, then shows the map without the
old chapter/scroll duplication.

Virtual Gods uses only the Void scheme on its project page and all exhibition routes.
The colour selector is hidden there; other site pages retain their existing preferences.

## 2026-10-05 — Virtual Gods navigation dropdowns

Replaced the embedded exhibition breadcrumb with Map | World | Pair navigation.
World lists all four worlds; Pair groups the eight pairs by world. Selections stay
in sync with both the circular map and links inside the exhibition. Map returns to
the entrance. Validation: 90-page build, all three style lints, and browser checks
of world selection, pair selection, and the matching world passed.


### 2026-10-06 — GONG and Dhal Ni Pol local review
- Added the supplied labels, dimensions where supplied, material notes and source credits as editable text within all 23 GONG illustration sheets. Drawing images retain their full proportions.
- Verified 28 GONG assets and Dhal's cover/three new views against Desktop originals. Refreshed Dhal's transparent cut-file asset losslessly at original resolution.
- Moved `Desktop/Work Folders/newGong` into `HUB/2 Selected/Work/FKD/Gong, Powai/Edit 1`, including the text/index. Merged six byte-identical Dhal PNGs into existing Selected/Edit 1 files, then removed the empty Desktop folder.
- Local preview: http://127.0.0.1:4322. Lint and static build passed. Build reports an existing homepage CSS brace warning. No deployment; existing unrelated working changes preserved.


### 2026-10-06 — GONG presentation refinement
- Replaced five stacked interior figures with a five-view automatic slider beside the introduction, including previous/next and pause controls; respects reduced motion. Mobile stacks the slider above drawings.
- Added GONG-specific drawing tabs: All, Plans, Wall elevations, Cross sections, Bar details. All keeps enlarged wall parts folded; the wall tab opens paired parts. Plans and full wall elevations span the page; cross sections and bar details form grouped sheets, with three bar elevations together.
- Folded longer introduction and drawing notes behind Read more; all supplied text retained. Verified slider controls, tab isolation, three wall-part disclosures, note expansion and mobile overflow. Local review only.

- Later refinement: introduction now shows one sentence with a Read more / Read less pill. Slider occupies 48% of the desktop copy area with a 4:3 stage. Removed enlarged wall parts from presentation; retained source assets. Bar plan uses the smaller left column with elevations and sections alongside. Build/lint passed; fresh browser preview reaches the existing password gate, while previously unlocked tabs timed out during browser control.

- Latest refinement: larger slider at 56% of desktop intro width, active images use natural height with no fixed-ratio frame; responsive height reservation follows active image. Square 05-bar-detail moved into Bar details beneath the smaller plan. Four images remain in slider. Build and rendered-content assertions passed; existing preview tabs remain inaccessible to browser control.

- Final curation: removed furniture layout, section reference plan, all six enlarged AA–CC parts, and bar section 02 from project content and public image assets. GONG now presents 14 drawings (2 plans, 3 full wall elevations, 4 cross sections, 5 bar drawings). Source originals remain in Selected; removed WebP copies recoverable in /private/tmp/gong-removed-drawings-2026-10-06.

- Bar layout refined: plan and square render in equal columns, followed by all three elevations and section 01 in a three-column grid; mobile stacks to one column.


### 2026-10-06 — Barley and Bun
- Restored missing `bnb-khar` project page using Notion project 823-15 metadata: proposed café concept, Khar/Mumbai, 2019, Studio 823; collaborator names checked against linked Notion records. Client left unset because the current record has no client.
- Added five latest Desktop/GPT views as optimised WebP images. Same project template, left-column introduction with Read more, empty right side, automatic full-width slider below. Pause/previous/next and original image proportions preserved; no drawing gallery.
- Finished Desktop package moved into existing Selected/Work/823/Barley and Bun/Edit 5 with a website index and source hashes. Existing editions preserved. Local review only; project access policy unchanged.

- Listing refinement: GONG and Barley and Bun now show exactly five selected render thumbnails, using the curated preview behaviour established for ARCHV. GONG uses interiors rather than drawings; the square bar render remains outside its main slider. Project page access gates unchanged.

- Barley and Bun text preference: removed its Read more disclosure; both description paragraphs display in full above the slider.

### 2026-10-07 — CONCRT cover refresh

- Replaced the old cover with Adi’s supplied Desktop/cover.png, exported at its original 1200 × 896 proportions. The new filename updates Featured, project listings and social preview metadata without reusing the cached old URL.
- Added the updated pair view first in the project gallery; kept the other distinct gallery photographs. Removed the superseded cover asset.

### 2026-10-07 — Mac website folder cleanup

- Kept `/Users/adi/Dev/Website/advaitakelkar-live` as the only active local working copy; the live copy is hosted at advaitakelkar.com. `dist/` remains the generated deployment output.
- Moved the obsolete `Dev/_archive/advaitakelkar-website` and cache-only `Dev/advaitakelkar-website` to Mac Trash. Old archive was clean; its files and separate Git history remain recoverable in Trash. Its only extra assets were the superseded CONCRT cover and a generated thumbnail.
- Moved historical local audits into `docs/archive/` and clarified folder roles in README. CONCRT commit ed17125 is still awaiting a successful GitHub push after repeated remote server errors.

### 2026-10-07 — CONCRT slider layout

- Changed CONCRT to the shared Barley and Bun slider layout: all six gallery images appear in one automatic slider below the introduction, starting with the updated cover. Removed the right-side image and room tabs. Retained the existing detail caption and collection credit.

### 2026-10-07 — Shared project reading hierarchy

- Project subtitles now use the small type token, with descriptions using micro: subtitle larger, supporting prose smaller, including phones.
- Slider pages keep short descriptions fully visible. Descriptions over 450 characters with multiple blocks keep their opening paragraph left and reveal the remaining blocks in the empty right column at desktop widths through the shared Read more pill. On phones the existing reading card expands instead.
- Slider stages keep original image proportions and reserve a stable height capped by the viewport, including short screens. Verified CONCRT desktop reading panel and phone expansion, and Barley and Bun full short description.

### 2026-10-07 — Compact shared slider layout and bottom credits

- Full-width project subtitles now precede aligned two-column description text with Read more. People appear only in the bottom credits on slider pages; CONCRT portraits sit left and its collection link sits right, with clearance for the fixed search bar.
- GONG now uses the shared slider below its text, keeps the four interior views and retains the drawing gallery beneath it. Its aim, setting and palette are included in the expanded description instead of separate pills.

### 2026-10-07 — Compact continuous reading and persistent credits

- Long slider-page descriptions are fully hidden until Read more, placed to the right of the subtitle on desktop. Expanded prose flows continuously through two automatically balanced columns rather than separate paragraph panels.
- Portraits reduced to 32px in a persistent credit strip above the fixed search/navigation dock. CONCRT collection link remains on its right. Short Barley and Bun description stays visible.


## 2026-10-07 — XBKC replacement image set

Eleven supplied room views edited with the built-in image tool for a cohesive photographic material palette, including the later kitchen image. Replaced all 52 older website images/variations with one eleven-view shared slider, new cover and five listing thumbnails. PNG masters and old web images are archived under ignored source-files/xbkc/. Prompt set and checks: docs/xbkc-image-edits-2026-10-07.md. Build (98 pages) and lint passed; compiled page contains exactly eleven carousel images. Browser visual verification blocked because browser security policy was unavailable.


### 2026-10-07 — Hybrid Media Assignment 01 final

- Replaced the Archi-Selfie cover, listing preview and presentation image with Adi’s approved final two-view image on black. Preserved the existing course page and ongoing course status; identified Assignment 01 as the final submission.
- New asset filename avoids the previously cached image URL. Exported as WebP at its original proportions.
- Validation: 98-page build passed; compiled Hybrid Media page references the new final image and Assignment 01 text with no old image URL. WebP checked visually against the approved final.


### 2026-10-07 — Hybrid Media reading layout

- Enabled the shared Read more / Read less disclosure for Hybrid Media despite its short description. Expanded copy uses the existing balanced two-column desktop layout and phone reading panel.
- Validation: 98-page build and all three style lints passed. Browser checks at 1440px and 390px confirmed initial collapse, expansion with intact assignment copy, two desktop columns, and Read less collapse.


### 2026-10-07 — CARLO front view and shared slider

- Removed the blue detail photograph from CARLO’s presentation and listing previews. The cream front view now opens the same shared full-width slider used by Barley and Bun, followed by the cream detail and two configurations. Retained the material note as the detail caption and the NMS collection credit.
- Validation: 98-page build passed. Browser checks at 1440px and 390px confirmed four slides, cream front view first, no blue image, working previous/next controls and no horizontal overflow.


### 2026-10-12 — AI Collaboration shared layout

- Enabled the shared Barley and Bun reading layout and persistent bottom credits for AI Collaboration. Preserved all seven course sections; no image stage appears until project images are supplied.
- Replaced the placeholder description with a concise draft grounded in the existing course outline. Professor precedes Advaita in credits.
- Validation: 98-page build passed; local browser confirmed the two-column introduction, course sections and bottom credits. Local review only.

### 2026-10-12 — AI Ethics Debate perspectives

- Added credited official portraits of Molly Crabapple (Benjamin Aleshire) and Wolf dPrix (Gianmaria Gava), with one sourced position per person and links to the CAIR open letter and Deep Himmelblau research.
- Side-by-side desktop comparison uses the existing chapter grid and stacks on smaller screens. Framing distinguishes different creative fields from a direct exchange.
- Validation: 98-page build and all style lints passed; local browser confirmed portraits, points, credits, and chapter selection. Local review only.

### 2026-10-12 — ComfyUI course workflow guides

- Populated Text to Image and Image to Image with core node connections, three-step guides, original architectural prompt exercises, seed comparison and denoise experiments. Linked official ComfyUI documentation and the FLUX Krea workflow JSON.
- Clarified checkpoint versus FLUX loaders and separated image transformation from the later image-to-3D exercise.
- Validation: 98-page build passed; local browser confirmed both chapter selections, source links and two-column reading layouts. Guides researched against official docs; no local ComfyUI workflow execution performed.

### 2026-10-12 — VANDLS content cleanup and prototype grids

- Applied the shared Barley and Bun reading layout with persistent bottom credits. Consolidated the statement, purpose, method, mentor, full participant list and November 2020 Platform publication into one description. Removed the NA client pill and side cover.
- Replaced repeated overview/research chapters with one open Prototypes section: all 15 rapid interventions and all 16 Initiative habitats, labeled in four-column desktop/two-column small-screen grids. Images link to full originals; archive links retain specifications, drawings and research.
- Original full project YAML preserved at docs/archive/vndls-before-cleanup-2026-10-12.yaml. Existing source assets remain available.
- Validation: all 31 grid image paths checked, 98-page build and style lints passed; browser confirmed expanded two-column description, prototype grid and bottom credits. Local review only.


## 2026-10-14 — Five professional projects published with final imagery

- Added the final selected galleries for Under the Tree (3), SOCIAL South City Mall (3), Jude Bakery (3), Unplugged (8) and SOCIAL Malad (8), using the shared project-01 slider layout.
- Nineteen views use the reviewed photographic edits; six additional Unplugged views complete its gallery. Seven Gardens remains reserved for Adi’s curation.
- Added all five projects to the public-project list. Current source inventory: 60 projects, 28 public and 32 locked. Underlying academic work remains tracked separately from page completion.
- Full-resolution masters and prompts remain in the separate Drive shortlist. Website images are WebP exports; existing descriptions, project status and credit rules are retained.


### 2026-10-14 — Feature the five newly public professional galleries

- Enabled homepage featured flags for Under the Tree, SOCIAL South City Mall, Jude Bakery, Unplugged and SOCIAL Malad. All five already appear publicly in Projects.
- Live Featured document read currently returns HTTP 403, so the homepage uses the project-file fallback flags. Existing featured selections are retained.


## 2026-10-14 — Gully Boy, GOONJ and Pet Pod completed and opened

- Rebuilt the three pages from Varun Mehta’s supplied case-study links, preserving 44 project images including 11 original GIF animations. Added shared slider galleries, covers, listing previews and source links.
- Gully credits Varun Mehta, Jeet Soneji and Advaita, with Excel Entertainment as collaborating organisation; client corrected to Urban Monkey India / Yash Gangwal and status to rejected proposal.
- GOONJ credits Varun, Nayan Mote and Advaita; photography credits Bombay Frameworks. Event date/year corrected to 24 December 2019, venue/client to Forest Hills Tala. Removed the unsupported academic professor label.
- Pet Pod corrected to a furniture-brand logo/identity project for Kuldeep Jhangid, credited to Varun and Advaita.
- All three added to the public-project list: 31 public / 29 locked out of 60. Featured flags were left as configured; the previous five professional galleries remain featured.


## 2026-10-18 — Powerhouse thesis book, storage-bar visualizers & zoomable maps

- Turned `/powerhouse` into the complete thesis book as one continuous document (`src/data/powerhouse-book.json`, `src/components/PowerhouseBookText.astro`) with 1.1 EV Infrastructure in the United States structured into five live evidence slides (`01 United States`, `02 California`, `03 New York`, `04 Florida`, `05 Comparison`).
- Added `PowerhouseGlance.astro` and `src/lib/powerhouse-glance.ts` so every place opens with a storage-bar summary (every road vehicle from FHWA Table MV-1 + AFDC EVs, plug-in fleet breakdown, public plugs by network & speed, and access/charger-speed bars) alongside a zoomable map in a two-column split (`1024px+`).
- Configured `/powerhouse` and `/projects/the-powerhouse` in `Base.astro` to render always in Void (`data-void-only`) while drawing data in the dusty-pastel Powerhouse storage-bar palette (`--ph-red`, `--ph-orange`, `--ph-yellow`, `--ph-green`, `--ph-teal`, `--ph-blue`, `--ph-grey`, `--ph-light`) documented in `CLAUDE.md`.
- Built zoomable vector SVG state maps (`public/maps/{california,new-york,florida}.svg` via `scripts/build-powerhouse-svg-maps.mjs`) and `src/lib/powerhouse-map.ts` (Canvas + SVG `d3-zoom` with hub-centered zoom and scale-adaptive station radii).
- Validation: 99-page production build and all style/breakpoint/glyph/icon lints pass.



### 2026-10-18 — Consolidate Powerhouse 1.1

- Combined the evidence into one continuous section: existing chapter text, USA map, three CA/NY/FL comparison tables (vehicles/growth, charging/networks, energy/access), then a concise conclusion. Replaced the five-slide navigation with expandable supporting evidence.
- Retained all state/NYC maps, filters, national ranking, national outlook and comparison charts behind disclosures; source datasets and thesis book text are unchanged. Smaller two-column book typography from the preceding edit is retained.
- Corrected the unsupported infrastructure-growth claim and labeled the different FHWA inventory years; state ratios are indicators rather than utilization. No InDesign sync or publication performed.

- Validation: 99-page production build and style lints pass. Browser checks confirmed three main tables at 1440px and 390px without page overflow, all five map containers, national access/network filtering, state disclosures/deep links, and the Bronx DC-filter result (9 stations, 64 plugs), with no JavaScript errors. Refreshed the local server to clear stale Vite map dependencies.

- Follow-up: USA now opens as a standalone, server-rendered SVG map with access/network filters. National storage bars and outlook remain in an expandable disclosure; the three comparison tables remain below. SVG/filter checks pass on desktop and phone with no browser errors.


### 2026-10-18 — Reader-focused 1.1 cleanup

- Reduced the default reading path to a short explanation, USA SVG, a consistent three-column CA/NY/FL comparison (plug-in fleet, public ports, recent BEV growth), a visible NYC SVG with borough/type filters, and a short Powerhouse takeaway.
- Moved all full tables, projections, network breakdowns, full original chapter text with notes, rankings, state maps and extra figures under one supporting-data disclosure. No source data or original book text deleted or synced to InDesign.
- NYC is visible without opening the New York state detail. Distinguishes the city access case from statewide metrics and keeps recommendation provisional. Desktop/phone layout and retained data controls checked; local only.

- Layout refinement: introduction text left and USA SVG right; California, New York and Florida each have a monochrome SVG in the three-column comparison. User confirmed these three areas. Map dots are monochrome throughout, overriding the earlier map palette; chart colours retained. NYC close-up and its filters remain in supporting data, keeping the primary reading path to USA + three states.

- Map simplification: removed Tesla/other legends, network selectors and network labels from map tooltips. Every map point represents charging infrastructure with the same monochrome appearance; public/private access controls remain. Source datasets and detailed supporting network tables are retained. Browser checks pass with no errors.

- Enlarged the three comparison maps into square SVG viewports that open as close-ups filling the frame. Added drag pan, +/−, Full state and keyboard controls; retained monochrome charging dots. Moved proportional comparison charts, indexed growth and all three national outlook charts into one visible graphs section below the maps.
- Validation: style lints and 99-page production build pass; browser verified zoom in/out, full-state framing, keyboard zoom, graph placement and phone overflow, with no JavaScript errors.


### 2026-10-25 — Mumbai Airport T1 images and public gallery

- Added exactly five user-supplied views: three photorealistic architectural visualisations, a coloured exploded isometric preserving the drawing layout and linework, and a retouched physical-model photograph with level alignment and continuous straight columns.
- Set the food-counter view as cover, supplied five scrub images, and labelled each gallery view; retained the project copy and credits.
- Public now: `mumbai-airport-foodcourt` added to the shared access list after asset review.
- Validation: production build (98 pages) and all three style lints pass. Browser review confirms the unlocked five-view gallery and uncropped isometric. Live verification follows the deployment.

- Deploy follow-up: the 15.34.1 CLI selected by `@latest` failed its Hosting API service-usage check with HTTP 403. Pinned Firebase CLI to 15.34.0, verified in the last successful production deployment (20 October), without changing credentials or IAM.


### 2026-10-25 — SWC Barroom project gallery

- Added nine evening image edits to SWC Barroom, using the approved bartender revisions for the bar elevation and lounge view. Detail views remain people-free.
- Set the bar elevation as cover; configured nine labelled gallery views and listing scrub images; unlocked `saltwater-cafe-bandra` for the requested website update.
- T1 Airport retains its five published edited images, including the coloured isometric and corrected physical model.
- Validation: 98-page production build and style lints pass; browser review confirms nine labelled images, including both bartender revisions. Deployment and live verification follow.


### 2026-10-25 — Pet Park Borivali images and public gallery

- Curated 12 distinct assets: hero grass agility mound with concrete crawl pipe tunnel, central lawn activity, aggregate dog run with foliage mural, agility training course, solid green marble cube benches under canopy trees, on-site construction earthworks, civic model presentation to Mayor Kishori Pednekar, municipal press conference, vector GA plan drawing, and 3D axonometric and perspective visualisations.
- Exported web-optimized WebP images to `~/Desktop/Pet Park Select Web/` and deployed to `advaitakelkar-live/public/images/pet-park/`.
- Updated `src/content/projects/pet-park.yaml`: added slider, cover image, five scrub images, 12 gallery images with descriptive lead figures, and updated credits to Faizan Khatri, Devarsh Deth, Advaita Kelkar.
- Added `pet-park` to `PUBLIC_PROJECT_SLUGS` in `src/lib/projectAccess.ts` and unlocked the project.



### 2026-10-25 — Seven Gardens / Hari Bagh completed gallery

- Added 18 edited views, grouped as House (5), Details (4), Construction (3), Site (1), Drawings (4) and Model (1). WIP remains visibly under construction; drawings and model keep their media.
- Main cover is the courtyard with corrected left-wall and right-column perspective. Added a second text-free front-elevation cover and replaced the window view with the wall-clinging creeper revision.
- Added the Hari Bagh visitor link and current farmstay context, verified against https://www.haribagh.com/home. Preserved the existing project account and credits; Advaita is last in the people data.
- Unlocked `seven-gardens` for the requested publication. Production build (98 pages), style lints and browser checks of the 18-view gallery, six categories, drawing filter and visitor links pass. Deployment and live verification follow.

- Live review follow-up: keep Seven Gardens in its curated order so the courtyard cover always opens first, followed by the text-free front cover. Other projects retain the existing shuffle default.


### 2026-10-25 — House By The Sea / Ben Hur gallery and unlock

- Added 26 approved images in three categories: Execution (12 AI-retouched built photographs), Vision (13 populated concept visualizations using the built material palette) and Isometric (1 coloured architectural illustration). The empty-sofa revision and text/logo-free isometric are the active versions.
- Set the built living-room screen photograph as cover; preserve curated execution-first gallery order and provide five listing scrub views. Captions distinguish built photographs, concepts and illustration. Existing project account, Completed status and credits retained; Advaita last in people data.
- Added `house-by-the-sea` to the public-project list for Adi's requested publication. Image masters, originals, prompts and manifest remain in the Codex output set and Desktop project Edit 1.
- Validation: all 26 unique assets verified; production build (98 pages), style lints and browser checks of the unlocked page and Vision/Isometric filters pass. Live deployment follows.


### 2026-10-25 — Work image audit and scrolling project articles (local review)

- Audited all 18 Work projects / 221 unique referenced image files using contact sheets, SHA-256 hashes and perceptual similarity screening. No byte-identical files; low-distance drawing matches were visually distinct. Related room angles and material crops remain available.
- Added explicit asset roles (now `role:` beside each image in the project YAML; sizes are read from the files at build — the old `src/data/work-media*.json` files are gone), shared through `src/lib/workMedia.ts`. Main photographs/renders (103) appear in the introduction slider and category/listing scrubs; supporting material (118) appears once in the scrolling article. The listing selects up to five distinct main views using the existing random scrub behavior. No drawings/details in those previews; Daku Ghar has drawing-only content and therefore no main slider/scrub.
- Desktop retains the original project copy at left and puts a captioned, uncropped slider at right. `WorkArticle.astro` arranges full-width plans, wide long sections, paired studies and two-/three-column details/making with captions, preserved drawing annotations, section anchors and enlarge dialogs. Phone/tablet copy remains in the document flow so it cannot cover the article.
- Original YAML, image files, access gates and credits retained. Jude Bakery has only its three main images; no unsupported explanatory material added. Other project categories retain their established layouts.
- Validation: 98-page production build and all style lints pass; all 18 project routes checked at 1440 / 834 / 390 pixels (54 combinations), no overflow or browser script errors, no main/story repeats, plans span article width. Slider controls and enlarge/Escape verified. `git diff --check` clean.
- Local hot-reloading development server: `http://127.0.0.1:4322/work/` (the pre-existing :4321 process is an Astro production preview). Review example: `/projects/social-vashi/`. No commit, push or publication requested/performed. User-facing audit: Codex 2026-10-25/c/outputs/work-project-audit.md.

- Compact-layout follow-up (Adi: “all … too apart”): reduced Work article section gaps 48→20px, image gutters 24→12px, row spacing 32→14px and caption gaps 12→6px. Non-plan figures use compact two-/three-column rows; only exceptionally long sections remain full-width. Detail/making frames cap at 300px without cropping; full-width plans retained. Tightened intro column gap and mobile spacing. SOCIAL Malad article reduced from 4,448px to 2,717px at 1440px (~39%). Responsive browser checks pass; local development only.

- Three-column article revision (Adi’s subsequent grid specification): supersedes the full-width-plan and separate-row layouts above. The Work introduction and article now share a three-column desktop grid. Plans, sections and elevations span 2×1; isometrics span 2×2; perspective render studies span 2×3. Detail/making figures use 1×1, 1×2, 2×1 or 2×2 according to their proportions and sequence. Dense grid placement fills available cells; images remain uncropped and enlargeable.
- Added `src/data/work-stories.ts`, with project-specific explanatory text condensed from the original descriptions and image captions. Text blocks sit beside plans/sections and between material/making images; original introductory copy, drawing annotations and source files remain. Tablet adapts to two columns and phone to one with explanations in reading order.
- Validation: all 18 Work routes at 1440 / 1024 / 834 / 390px (72 checks) pass, including three desktop columns, requested plan/section spans, no horizontal or text-block overflow, complete asset coverage, section links, no main/article repeats, no browser errors and drawing enlarge/Escape. Local only; no commit, push or publication.

### 2026-10-25 — Remove three unfinished Freelancer projects

- At Adi’s explicit request, deleted the website entries and generated routes for Play Pod (`human-pods`), Roberto Burle Marx stickers (`roberto-burle-marx-stickers`) and Tilak Nagar Park (`tilak-nagar-cricket-park`). Removed their outgoing sync mappings and excluded their known identities from incoming Notion sync so a future import cannot recreate them. No Notion records changed; unrelated references to the architect in Virtual Gods retained.
- All remaining non-academic projects are already in the shared public access list: Work 18/18, ARCHV 7/7, Freelancer 15/15. Academic access rules retained.
- Validation: 95-page production build and style lints pass; browser checks of Projects and all three category pages show no retired links or non-academic locked cards. All three removed URLs return 404 and have no generated production directories. Sync script syntax and whitespace check (respecting the import script’s existing CRLF endings) pass. Local changes only; no push or deployment.

### 2026-10-25 — Three B.Arch design briefs (local review)

- At Adi’s request, unlocked Karshid Beach Resort, Siddharth Nagar Municipal General Hospital and Mumbai Masshousing in the shared project access list. Preserved existing route slugs; replaced placeholder copy with project-specific abstracts, hypotheses, typology/programme agendas, design tests and linked references.
- Resort: five-star rooms/villas and shared beachfront amenities at the supplied Karshid, Alibag location; hospital: municipal general care for Siddharth Nagar, Goregaon, using HOSMAC’s programming/clustering/stacking approach; housing: MIG/HIG redevelopment with commercial frontage, parking and a DCPR study.
- Added optional `designBrief` data and a shared responsive Abstract/Hypothesis component inside the existing design-project template. Brief pages keep their introductions in normal flow on phones, preventing the fixed reading card from covering the proposition. Other layouts and existing uncommitted work retained.
- Replaced placeholder Completed/2026 metadata with Design study and no unverified year. Exact plot identities, original academic dates, capacities and applicable regulatory entitlements remain open; source editions and inputs are stated on each page. No invented FSI, parking ratios, bed count or resort key count.
- Validation: 95-page production build, all three style lints and whitespace check pass. Nine route/viewport checks (1440/834/390px) pass with four study sections each, no horizontal overflow, no fixed phone card and no browser script errors. Local server at http://127.0.0.1:4322/; no push or deployment. Draft export: Codex 2026-10-25/co-2/outputs/barch-design-abstracts-and-hypotheses.md.

- Publication follow-up (Adi: “push it to live”): committed only these three briefs and their shared layout/access changes as `b7c89f1`, pushed to `main`; GitHub Actions run `40264369967` deployed successfully to Firebase. Separate BOM–MUM edits remain uncommitted and were excluded. Verified all three pages on https://advaitakelkar.com at 1440px and 390px: HTTP 200, Abstract/Hypothesis present, four study sections, no fixed phone cards, overflow or browser errors.

### 2026-10-25 — BOM–MUM graphic reference pass (local)

- Restyled the existing local radial timeline to Adi’s reference, Julien Nolin’s History of Brazil (https://jnolin.com/infographic02): adjoining flat charcoal/purple/turquoise/mint/yellow/coral bands, a top opening, fine year divisions, dark translucent event discs with white centres, circular monochrome portraits and eight perimeter event annotations.
- Enlarged the infographic to the page width; moved the reading card and navigation below it; enlarged the central seven-island map and retained its reclamation animation. Population is the coral inner band. Added editorial serif heading and a reference credit. Existing event data and corrections retained; reserved side annotation space to avoid portrait collisions.
- Changed `src/components/BomMumTimeline.astro` and the palette/order in `src/data/bom-mum.ts`; prior BOM–MUM work remains local. Production build (95 pages), all style lints and whitespace check pass. Browser confirms 163 event markers/pins, selected-event navigation, category toggling and no desktop page overflow. Preview saved to Codex 2026-10-25/co-2/outputs/bom-mum-reference-preview.png. No commit, push or deployment.

- Font correction (Adi): BOM–MUM uses Inter only, including the poster heading; supersedes the serif-heading choice above. Browser computed-style check confirms every element within the infographic resolves to `Inter, sans-serif`. Local only.

- Bubble-label follow-up (Adi): the eight perimeter event labels are now circular callouts with dates, wrapped titles, lane-colour outlines and leader lines. Bubbles select their full event by click or Enter/Space and follow the discipline filters. Expanded portrait clearance to keep the bubbles unobstructed; Inter retained. Production build, style lints and whitespace checks pass; click/keyboard selection and filtering checked locally. Preview: Codex 2026-10-25/co-2/outputs/bom-mum-bubbles-preview.png. Local only.

- Compact-layout follow-up: title, filters, selected event and arrows now share a desktop sidebar beside the viewport-sized wheel; people row moved below the interactive view. Reduced heading sizes/spacing and trimmed vertical SVG margins. Build and style lints pass; browser confirms 22px event title and no desktop overflow.
- Subsequent correction (Adi): removed all eight bubble callouts and their leader lines, restored all 17 wheel portraits, retained the 163 event markers and compact title/event layout. Browser confirms zero bubbles, 17 portraits and 163 markers. Local only; supersedes bubble-label choice above.

- Playback revision: replaced the O with a U-shaped timeline; starts grey, adds colour/event markers chronologically and synchronises the enlarged black map to schematic reclamation phases. Added play/pause, previous/next and a seek slider; auto-advance is fixed at 4 seconds per event (Adi’s correction), pauses offscreen/when hidden and stops on completion. Reduced-motion users start paused. No event-pace selector or restart button.
- Population correction: innermost ring, bars measured inward from that ring’s outer edge; supersedes the earlier outermost placement. Added a curved Politics + Conflicts label within the charcoal band.
- All 27 people moved to one scrollable column right of the map; consistent 52px circular framing with individual crop scales and monochrome contrast. Original resolution/archival softness retained rather than generating facial detail. Removed perimeter portraits and the bottom people row.
- Added `bom-mum-context.ts`: descriptions for the 15 formerly empty entries and explicit neighbouring-timeline context for all 163 events, with additional institutional source notes for selected events. Original historical data retained; no claim of fresh independent verification for every entry. Map labelled schematic.
- Production build (95 pages), style lints and whitespace pass. Browser checks: autoplay advances, rewind resets map/colour, final 1995 state shows all map phases black, 163 markers, 27 portraits, Inter only, no desktop overflow.
- Legend follow-up: all six category labels now occupy one horizontal row above the map; narrow widths can scroll that row. Browser confirms one label row above the map and no page overflow. All changes local; no push or deployment.

### 2026-10-26 — Architectural timeline and minimal style bands (local)

- Preserved the approved U-shaped playback and people column. Removed the five-discipline plus population tables below it; all 163 underlying events remain in the playback data.
- Added `BomMumArchitecture.astro` and `bom-mum-architecture.ts`: 20 selected architectural milestones through 1995, spanning Elephanta, St Thomas, Gothic Revival, High Court, Rajabai Library/Tower, CSMT, Taj, CSMVS construction/opening, Gateway, Art Deco/Regal/Eros/Marine Drive, Nehru Planetarium, NCPA Tata Theatre, Kanchanjunga and heritage protection. Completion and opening dates distinguished; sources linked on each tile.
- Horizontal tiles have previous/next controls, keyboard scrolling and a complete 20-dot jump navigator. Added end padding so the final milestone can align at the start of the viewport.
- Latest direction supersedes the separate period-chart experiment: only seven thin coloured style bands and a compact colour index directly above the dot bar. Bands align to milestone positions; approximate study windows overlap rather than imply exclusive style eras. No second graph, numeric axis or chart cursor. Inter retained.
- Validation: 95-page build and style lints passed for architecture/period implementation; final minimal-band styling compiles in dev, all style lints and whitespace checks pass. Browser confirms zero category tables, 20 tiles/dots, seven 3px bands, compact 64px key/band block, working Gateway jump and no desktop overflow. Restarted local dev server to clear stale component CSS after production builds. Local only; no commit/push/deployment.
- Follow-ups: anchored desktop playback buttons/slider below a flexible, scrollable event panel; first/last event control positions match. Updated architecture key to the same single-row circular-dot legend style as the main graphic, increased bands to 10px, and overlaid 20 vertical guides aligned to the milestone dots/years. Browser confirms all seven thicker bands, circular key marks, 20 guides and no page overflow; style lints and whitespace checks pass. Local only.
- Removed the population chart, textile section and essays below the architecture timeline. Moved compact source/portrait credits above it, preserving attribution. Integrated all 20 architectural milestones into the wheel and playback, reusing eight existing landmark entries rather than duplicating them; 175 total events, each architecture milestone has a source link. Browser confirms 20 architecture markers, no removed sections or desktop overflow. Lints, whitespace check and 95-page build pass. Local only.
- Removed the curved Politics + Conflicts label from the wheel. Added BOM–MUM’s abstract/hypothesis using the existing DesignProjectBrief component, framing the Richardson & Cruddas site as a cultural-centre design thesis about public memory, performance, exhibition and the city’s struggles for change. Updated introduction; retained the interactive history and architecture timeline. Browser verified both brief columns and rendered content; whitespace check passes. Local only.
- Publication preparation: consolidated the separate introduction into the abstract/hypothesis, renamed the project BOM → MUM and added `bom-mum` to the shared public-project allowlist. Verified the Academic listing is unlocked and opens the project. Adi explicitly requested commit and push to live; deployment is now authorised for the complete BOM → MUM implementation.

### 2026-10-26 — M.Arch abstracts, briefs and unlocks (local)

- Added Abstract + Brief to Union Pier, Skadoogee and Tower of Quiet Witness; replaced duplicate/placeholder descriptions. Existing course labels and collaborators retained. Unlocked all three in the shared access list at Adi’s request.
- Union Pier draws from existing project copy and shared decisions about its straight Battery Wall, semi-basement parking, market quarter and pier deck. Skadoogee follows Adi’s recorded wellness / learning / Center for Resilience zoning triad. Tower follows its project brief’s museum, concrete massing, bridge, water, galleries, amphitheatre and tower. Source files disagree on Tower’s site (older shared memory: Lake Zwerner; project brief/site YAML: Atlanta), so the new abstract avoids a specific lake/address and leaves existing location metadata unchanged.
- Added a Brief field to DesignProjectBrief; migrated the resort, hospital and masshousing to programme-led briefs. Hypothesis remains for BOM → MUM; Powerhouse content unchanged. This distinction is Adi’s current direction for design studies versus thesis projects.
- Validation: style lints, whitespace check and 95-page build pass; built HTML confirms the correct Abstract/Brief headings on all six design projects and Abstract/Hypothesis on BOM → MUM. Browser confirms all three M.Arch listings unlocked and the Skadoogee brief rendered. Local only; not yet committed or published.
- Prior BOM → MUM publication completed as fcb2d42, successful deployment run 40268996801; live page verified with 175 events and 20 architectural markers.
- Typography follow-up: shared Abstract/Brief component now uses Powerhouse’s exact reading-size clamp (13–15px) for abstracts and medium claim token (26–40px), 1.15 line height and -.03em tracking for Brief/Hypothesis bodies. Browser confirms the hierarchy; style lints and whitespace checks pass. Local only.


### 2026-10-26 — Powerhouse editorial report (local)

- Created a separate 32-page native InDesign architectural report: continuous Chapters 1–4, all notes and bibliography in one final reference story, new cover and compact abstract/contents opening. Earlier 35-page book preserved.
- All 110 manuscript paragraphs, 116 notes, 117 bibliography entries, six native tables (306 cells) and native graphic components retained; 117 citation links resolve, zero missing fonts/overset. All PDF pages visually reviewed.
- Book/PDF bridge now points to `The Powerhouse_Editorial Report_Ch1-4`; local PDF refreshed. Website manuscript and graphics unchanged. No commit/push/publication.

- Editorial screenshot follow-up (26 October): compact horizontal layouts for Figures 1.3 / 2.3c / 3.6; balanced closing Chapter 1 text blocks; three-line minimum at paragraph splits. Actual native prose-line audit passed; all 32 PDF pages reviewed. Native source text, figures and citations preserved. Updated matching INDD/IDML/PDF and local PDF copy.


### 2026-10-26 — Powerhouse website matches editorial report (local)

- Matched the current book’s 14/20 reading proportions, balanced two-column prose, 54 px maximum gutter, bold chapter/section hierarchy, individual light-grey rectangular figure panels and compact spacing. Desktop/tablet use two prose columns; phones use one.
- Civic road-station amenities use a compact horizontal panel; the 2030 scenario uses five categories across the width; the pavement comparison uses two. Full-width diagrams retain full width on tablets. Narrow multi-panel figures use smaller headings, as in the book.
- All 116 chapter notes now precede one complete 117-entry bibliography. Citation popups, exact bibliography jumps and back links retain their anchors. All 75 Chapter 2–4 figure panels and manuscript/figure JSON source files preserved.
- Refreshed the full 32-page PDF from the canonical book folder; PDF link includes the export version to avoid stale cached copies. Served PDF checksum matches the canonical file.
- Validation: all 29 reading sections checked at 1440, 834 and 390 px; correct columns and no horizontal page overflow. Phone citation popup fits viewport, bibliography jump works, no duplicate IDs/missing note targets/browser errors. 95-page build, breakpoint/glyph/icon lints and whitespace checks pass. Local only; no commit/push/publication.


### 2026-10-26 — Larger M.Arch project briefs (local)

- At Adi’s request, Skadoogee, Union Pier and Tower of Quiet Witness now use Powerhouse’s exact hypothesis typography for their Brief: shared medium token (26–40 px), 1.15 line height and -.03em tracking. Added an explicit prominent option to DesignProjectBrief for these three projects. Copy preserved.
- Verified identical computed typography to Powerhouse at 1440 px and 26 px type at 390 px on all three; no page overflow. 95-page build and whitespace checks pass. Refreshed the local dev server after stale build styles affected the preview. Local only; no commit/push/publication.

### 2026-10-26 — Concise M.Arch briefs and mapping direction (local)

- Shortened only the Brief copy for Skadoogee (69 to 35 words), Union Pier (68 to 28) and Tower of Quiet Witness (70 to 35). Retained large typography and full abstracts. All three updated pages verified in-browser with no horizontal overflow.
- Adi selected project site and surroundings for proposed 2D web mapping. Research reference: archiMap by MassLabs; recommended direction is a reusable MapLibre viewer with curated project GeoJSON and figure-ground, access, landscape and proposal layers. No map implementation or dependency added yet. Tower site discrepancy still needs resolution before locating its map.
- Local only; no commit/push/publication.

### 2026-10-26 — Interactive M.Arch site-context maps (local)

- Added a reusable 2D site atlas after the brief on Tower, Union Pier and Skadoogee: Context, Figure–ground, Access and Landscape views; six layer switches; pan, zoom/reset, metric scale and feature inspection. Lazy MapLibre loading, local vector data and a static SVG fallback. Each map offers layered SVG and GeoJSON downloads with source attribution.
- Adi resolved Tower’s site as the former Chattahoochee Brick Company beside the Chattahoochee River in Atlanta. Updated its abstract; used the 3195 Brick Plant Road address-geocoder point with an explicit vicinity note. Union Pier is Charleston. Skadoogee uses Adi’s exact Dahlonega/Lumpkin County pin, 34.55047325623666, -83.97303499793635. Existing mapped context and reference pins are distinguished from parcel boundaries/proposal footprints.
- Checked-in OSM/OpenMapTiles context via 21 bounded OpenFreeMap tiles; runtime maps need no external basemap service or key. Named layers and editable SVGs generated by scripts/build-site-context.mjs; docs/project-site-maps.md records data provenance, accuracy and refresh commands.
- Validation: all three maps ready and view switches working on desktop and at 390px, correct stacked phone layout and no page overflow; layer toggles, zoom/reset and actual SVG rendering checked. Browser logs clean after loader correction. House lints and 95-page production build pass. Local only; no commit/push/publication.

### 2026-10-26 — Simplified square location maps (local)

- Adi simplified the atlas to one square map per project, all layers on, location marker only. Removed view tabs, layer switches, map labels/titles, sidebar, scale, inspection text and download UI. Required source attribution remains below the frame.
- Map foreground/background now follow the selected website theme, including dark mode. Opacity distinguishes buildings, water, landscape and routes. Static SVG fallback is inline and also theme-aware.
- Clipped vector geometry to exact tile extents to remove buffer overlaps visible under transparency; regenerated all three data extracts and square fallback SVGs. docs/project-site-maps.md describes the final implementation.
- Local only; no publication.
- Final validation: all three maps ready at 390 px, each exactly 366 × 366 px, zero map text/controls/download links and no horizontal overflow. Theme and dark/light changes verified; no browser errors. Lints, targeted strict TypeScript checks, whitespace checks and the 95-page production build pass.

### 2026-10-26 — Abstract / map / brief layout (local)

- Skadoogee, Union Pier and Tower now place Abstract on the left and the square map on the right, with Brief spanning the full width below. Shared DesignProjectBrief accepts an optional siteProjectId; other project layouts retain their existing two-column propositions. Map labels, controls and downloads remain absent; theme behaviour retained.
- All three verified on desktop: aligned abstract/map top, square right-hand map, brief below and full-width. At 390 px all three stack Abstract → map → Brief with no horizontal overflow. Lints, whitespace check and 95-page build pass. Refreshed dev server to clear an older cached stylesheet. Local only.

### 2026-10-26 — More academic briefs and unlocks (local)

- Unlocked Habersham Hall and SCAD Design Built in the shared access allowlist. Academic listing confirms both are unlocked.
- Added a source-grounded Abstract / concise Brief to Habersham Hall; retained existing chapters and credits. Verified its location at 235 Habersham Street against SCAD’s official page and the OSM building point; added its square themed context map to the right, brief full width below.
- Shortened Karshid Beach Resort, Siddharth Nagar Hospital and Mumbai Masshousing briefs to the same prominent full-width style. Their current files identify neighbourhoods but no plots. Asked Adi for the three map pins; maps remain pending those exact locations. No approximate project pins invented.
- Map embedding now follows the project-site registry rather than a hardcoded three-project list. Added --only=project-id to the context builder so new site data can be generated independently. Full-width prominent briefs also work while a location remains pending.
- House lints and 95-page production build pass. Local only; no publication.

- Pins received from Adi: resort 18.44055106031501, 72.9061639969247; hospital and masshousing both 19.15943318972379, 72.84020363855329. Generated all three local context extracts and square SVG fallbacks, completing the requested four-page layout. All four verified on desktop and at 390 px: correct map-right/full-width-brief layout, stacked phone order, square maps, exact pin values, no controls/downloads and no horizontal overflow.

### 2026-10-26 — SCAD Design Built editorial report (local)

- At Adi’s request, moved SCAD Design Built to a dedicated report page using Powerhouse’s editorial hierarchy: abstract / research question, compact PDF links and credits, sticky numbered chapter navigation, section links and a full intervention index. Existing four topics and all twelve interventions retained.
- Reading text uses the Powerhouse 14/20 proportions, two columns on desktop/tablet and one on phones. Bold chapter/section headings, compact individual figure and programme panels, natural image proportions and rectangular low-contrast backgrounds replace the gallery/card treatment. Existing theme colours remain available.
- Content audit against the previous generated page confirms all four chapter texts and all 39 chapter images preserved in order; all twelve programme lists and both PDF links remain. No source chapter copy or PDFs changed.
- Browser verified all chapter switches, cross-chapter index jumps, direct section hashes, keyboard tab navigation, Escape close, and phone index bounds. Four chapters checked on desktop and 390 px with no horizontal overflow and images fitting the viewport. The dedicated route is excluded from the generic project route. Local only; no publication.

- Design Built follow-ups: each intervention now has one full-column 4:5 slideshow alternating its sketch and render every 4.5 seconds, with manual next and pause/play. Slides stop offscreen, in hidden tabs, on hover/focus and under reduced motion; both images retain their proportions. All twelve sliders verified, including actual automatic advancement, pause/manual next and 366px phone frames with no overflow.
- Removed the Summary/Book download links and downloads metadata at Adi’s request. Restored all five original circular team portraits (professor separated from collaborators), with accessible names and hover/focus labels. All five files load; zero PDF links remain on the report. Source PDF files were not modified.
- Chapter, section and Index navigation now use Powerhouse’s exact pill geometry, typography, spacing and active foreground/background treatment. Active section pills follow clicks and deep links. Original chapter text, 39 graphics and twelve programmes remain intact.

### 2026-10-26 — Publication authorised

- Adi requested commit and push for the Powerhouse PDF/editorial updates, academic abstracts/briefs, seven site maps, project unlocks and SCAD Design Built report/slideshows/portraits/pills. Final 95-page production build, house lints and whitespace checks pass.
- Separate pre-existing BOM → MUM playback changes in BomMumTimeline.astro and bom-mum-playback.ts are excluded from this publication and remain local.

- Publication follow-up: Adi explicitly requested adding the pending BOM → MUM playback changes as well. This follow-up includes perimeter portraits and lane labels, white-centred event markers with halos and the current-event callout. Both coupled payload/renderer files are included; the latest local 95-page build already covered them.


### 2026-10-27 — Consistent project controls (local)

- Standardised the desktop project control cluster: colour choices, mode toggle and adjacent previous/next arrows. Reports without a footer place their Pages menu beside the left navigation; arrow positions match regular project pages. Fixed-palette pages hide colour choices and the divider, retaining light/dark mode.
- Previous/next and keyboard Left/Right skip locked projects using the shared public allowlist, retaining category order and circular navigation. Directly opened locked pages also lead back to public projects.
- Verified all 114 generated arrow links across 57 project pages point to unlocked neighbours. Browser checks confirm identical arrow coordinates on Skadoogee, Powerhouse and Design Built; five swatches on themed pages, zero on Powerhouse; keyboard next navigation works. At 390 px the existing bottom navigation restores with no overflow. House lints, whitespace check and 95-page build pass. Local only.
- Both authorised publication runs from 26 Oct, including BOM → MUM, completed successfully.


### 2026-10-27 — Academic introduction template (local)

- Mapped design briefs now stack Abstract and Brief in the left column, with the right map spanning their combined height. Maps no longer impose a square desktop frame; phones stack Abstract, Brief, then a square map. Shared component applies consistently to the seven mapped academic projects.
- Academic chapter tabs use Powerhouse's compact, wrapping pill geometry. Powerhouse has a proper project-size title; removed the infrastructure research/data visualiser subtitle at Adi's request. Existing abstract/hypothesis and book remain intact.
- Browser checked Tower and Skadoogee column bottoms match exactly; phone layout at 390px has no horizontal overflow. Lints and 95-page build pass; subsequent title-only removal verified in browser. Local only.


### 2026-10-27 — People below academic introductions (local)

- Shared ProjectPeople component renders one full-width row of 32px circular portraits below Abstract/Brief, with hover/focus names. Applied to mapped academic briefs, Powerhouse and Design Built. Removed the previous above-brief row on design-brief pages; other project templates retain their existing placement.
- Powerhouse team confirmed by Adi: Casimir Esbach, Advaita Kelkar, Hsu-Jen Huang and Manuel. Copied Adi's supplied Manuel portrait to public/images/people/manuel.jpeg. No surname supplied, so displayed as Manuel. Centralised the existing image registry in src/data/people.ts.
- Browser verified all four Powerhouse portraits load at 32px; Skadoogee has one team row immediately below the brief and no legacy row. House lints, 95-page production build and whitespace checks pass. Local only.


### 2026-10-27 — Brief size and faculty credits refinement (local)

- Reduced Brief text to 16–20px while retaining Hypothesis display size (Powerhouse verified at 40px). Abstract/Brief/people now live together in the left column; map stretches to match that column, producing a near-square desktop map (Tower: 572 × 598px including attribution). Phones retain a square map below the left content.
- Shared academic portraits remain 32px, now with the established grayscale/0.6 opacity treatment, full opacity on hover/focus, 32px space below and a faculty/student divider where both groups exist. All academic project intros use the shared component.
- Powerhouse left column: Hsu-Jen Huang, Casimir Esbach, Manuel, Susan Falls, divider, Advaita Kelkar. Susan's supplied photo copied into the people registry. All five images load.
- BOM → MUM, Karshid, Masshousing and Siddharth Hospital explicitly credit only Advaita Kelkar; no faculty added. BOM browser check confirms one portrait and no divider/legacy row.
- House lints, whitespace checks and 95-page build pass. Desktop column alignment and phone overflow checked; Powerhouse Hypothesis unchanged. Local only.


### 2026-10-27 — Compact academic mastheads (local)

- Removed the short metadata rule and course-credit underline on academic project pages, leaving the proposition's single soft full-width separator. Metadata sits closer to the title; course and collaboration text are small muted credits with reduced surrounding space. Collaboration text is now visible rather than occupying an invisible reserved line.
- Powerhouse and Design Built headers lose the extra title rule, share the 64px desktop title baseline and use 24px introductory padding. Their book/report navigation remains unchanged.
- Shared portrait refinement: 4px circle spacing, soft 1px borders and a closer faculty divider; location retained.
- Browser verified Union Pier's header reduction (proposition begins at y207 instead of y298 at 1560px), absence of short rules, 390px layout without overflow, and clean 64px title baseline on both reports. House lints and 95-page build pass; final small credit-size specificity adjustment checked in browser. Local only.


### 2026-10-27 — One academic header and pill system (local)

- Added AcademicProjectHeader, shared by all 17 academic pages including Powerhouse and Design Built. Stable metadata order: year, status, location, degree/studio, category, tags; Powerhouse-style compact pills with the same geometry and typography. Academic metadata no longer enters the generic shuffled pill row.
- A single full-width subtitle sits below the pills and above content columns. SCAD projects combine the collaboration credit and source course line; B.Arch project descriptions retain their own source text. Removed duplicate in-column course lines. Powerhouse receives its metadata pills; Design Built uses the same title/metadata treatment.
- Verified shared header/pills in all 17 generated academic pages. Browser checks cover visualisation, Masshousing, Powerhouse, Design Built; titles sit at y64 on desktop, keyboard navigation preserves the header geometry, mobile at 390px has no overflow. House lints, 95-page build and whitespace checks pass. Local only.
- Brief follow-up retained: bold 600, responsive 18–22px; Hypothesis unchanged.


### 2026-10-27 — Shared headers across categories and Work propositions (local)

- Promoted AcademicProjectHeader to ProjectHeader and applied it to every project category (57 generated project pages). Same title baseline, stable metadata order, pill geometry and full-width muted subtitle; collaboration credits are included where established in source. Existing pipeline details and original-card controls retained.
- Added source-grounded Abstract and Brief copy for all 18 Work projects in src/data/work-propositions.ts. WorkProjectProposition places the abstract and bold brief in an equal-width left column, existing image slider on the right; phone order is text then slider. Full original description and links remain in the Project story disclosure before the existing drawings/details article. No existing source descriptions or media changed.
- Academic credit name tooltips now match Work: inverted pill above the portrait, same grayscale/opacity treatment; faculty/student separation and left-column placement retained.
- Browser verified shared headers on Work, Freelancer and ARCHV with y64 desktop/y24 phone title positions; no phone overflow. Seven Gardens and Under the Tree have equal, top-aligned text/image columns; original story disclosure opens, slider operates, phone stacks correctly. Powerhouse confirms faculty order, divider and Work-style tooltip. Generated-page audit confirms all 57 headers and all 18 Work propositions/stories. House lints, production build and whitespace checks pass. Local only.


### 2026-10-27 — AI series full contact sheets (local)

- Added PortraitContactSheet to all seven AI-series pages: complete always-visible grid below the viewer, six columns from 1024px, four from 700px and three on phones. All images retain their proportions, full opacity and natural colour. Replaced the old overlapping mobile thumbnail window; retained its hidden data/selection engine.
- Every portrait has a compact wrapping character-name pill. Pill selection, focused Left/Right keys, the main portrait and contact-sheet highlight share one stable sequence. A direct accessible dialog opens the exact card clicked and supports next/previous, arrow keys and Escape. The full collection remains in the page.
- Sups and Royals prose rosters are replaced visually by the complete named pills; source YAML descriptions remain intact. Exact duplicate cover entries removed from the displayed sequence.
- Generated-page audit checks one pill and one card per unique source image across all seven series: Sups 132, Royals 50, Hinterland 26, Architect x Architects 48, Space Pirates 64, Alt Verse 50, Hanma FAM 29. Browser verifies 6 desktop/3 phone columns, no 390px overflow, correct pill/keyboard selection and exact Deathstroke → Doomsday dialog navigation. House lints, 95-page build and whitespace check pass. Local only.


### 2026-10-27 — Portrait sidebar pills and open prompt (local)

- Moved all character-name pills into the left column after the introduction and permanently visible prompt. Pills now use 10px type, 20px minimum height and an arrow after every name. The full contact sheet remains below the two-column introduction, with no duplicated full-width name cloud.
- Removed the portrait prompt toggle and mobile dock reparenting. Portrait introductions now use normal-height flow instead of the former viewport-limited grid, avoiding clipping/overlap as the prompt and complete name roster grow. Viewer is constrained to its right column. Source prompt text and Copy remain.
- Navigation wiring covers the relocated pills, full deck and viewer; focused Left/Right continues to select the adjacent name. Sups browser check confirms 132 pills/132 arrows, visible prompt, no left/right overlap and full deck below the complete sidebar; phone at 390px has no overflow and no old dock. House lints, 95-page build and whitespace checks pass. Local only.


### 2026-10-27 — Consistent portrait contact-sheet frames (local)

- Lobo and Cable source files are 896×1152, wider than the standard Sups 536×960 frame. Contact-sheet cards now use the series' first-image aspect ratio and fill that frame with a top-centred crop, preventing unequal-height thumbnails and white gaps. Original image files and full-image dialog remain unchanged.
- Model/settings metadata moved into the shared subtitle before the introduction sentence for all projects with pipeline data; removed its standalone row.


### 2026-10-27 — Compact viewport portrait introduction (local)

- Character pills now use title case and a light active/hover treatment. Lists naturally expand until they reach a 25dvh maximum; desktop additionally limits them to remaining room above the footer. Active selection scrolls only this list into view, including first/last wrap. Short lists do not gain an unnecessary scrollbar.
- Introduction and Prompt have separate labels and tighter text/spacing. Intro uses the full left-column width. Main portrait is bounded by the available desktop viewport height, preserving aspect ratio, with the oversized empty frame removed. The full contact sheet remains in normal page flow below the top section.
- Browser verified normal-case labels/light selection, viewport-bounded portrait, list scroll tracking on Batman → X-23 wrap and no horizontal overflow. Production build and whitespace checks pass; house lints passed before the final fit-to-footer refinement. Local only.


### 2026-10-27 — Simplified portrait text and fixed main crops (local)

- Portrait introduction is 12px/1.45, prompt 14px/1.45 with plain text; removed prompt card border, background and header rule while retaining Copy. This brings the name list upward and frees room for more names.
- Main portrait viewer now uses the series' first-frame aspect ratio and cover crop, not each selected image's intrinsic width. Verified Lobo and Cable both render at 340 × 609px on the same desktop viewport, with no horizontal overflow. Full-image dialog and originals remain unchanged.
- Production build and whitespace check pass; house lint corrected a previous raw breakpoint comparison to matchMedia. Browser verified intro/prompt hierarchy, removed border and matching right-side crops. Local only.


### 2026-10-27 — Main portrait matches left column (local)

- Desktop portrait height now follows the complete left column (introduction, prompt, bounded pills and name/counter) through ResizeObserver, preserving the series crop ratio. Resizes and text changes update the measurement; phone layout remains unaffected.
- Browser measured left and poster at 616.5px, sharing the same top and bottom to subpixel rounding. Original files and full deck unchanged. Local only.


### 2026-10-27 — Remove duplicate AI-series prose rosters (local)

- Space Pirates, Architect x Architects and Alt Verse now omit their long italic tier/architect/film character lists from the rendered introduction. Names remain only in the existing selectable pills and full deck. Source descriptions remain intact.
- Browser confirms zero prose roster emphasis blocks, 12px introductory text and retained pill counts (64 / 48 / 50); no Alt Verse overflow. Whitespace check passes. Local only.


### 2026-10-27 — Publication authorised

- Adi requested commit and push of the current portfolio changes: shared project headers/navigation, academic proposition layouts and people, Work abstracts/briefs, and complete responsive AI contact sheets/viewers/pills.
- Final house lints, whitespace check and 95-page production build pass. Generated audit verifies exactly one shared header on all 57 project pages, public-only previous/next links, 18 Work introductions with original stories retained, and complete matching pill/card counts across seven AI series.

### 2026-10-27 — Desktop breadcrumb category pills (local)

- Added a round disclosure arrow immediately after Projects in the shared desktop breadcrumb. It expands Academic, ARCHV, Freelancer and Work as matching inline pills, sourced from the category collection.
- Toggle exposes expanded state and Escape closes it with focus returned to the arrow. Mobile navigation remains unchanged. Browser confirms four correct category links, working disclosure and no desktop overflow; house lints and whitespace check pass.
- Category pages now start with the desktop category pills expanded, highlighting the current category; the disclosure remains collapsible.

### 2026-10-27 — Category portrait registry correction (local)

- CategoryLayout now imports the shared people registry instead of maintaining an outdated duplicate. Manuel and Susan Falls now use Adi's supplied photos, matching project pages; removed the incorrect Advaita-photo fallback for other names.
- Freelancer category: Varun Mehta now sits with Nayan and Sneha before the divider, with Advaita after it. Other category groupings are unchanged.

### 2026-10-27 — Compact category studio pills (local)

- Shared category studio tabs now use breadcrumb-scale micro type, 4px × 12px padding and 14px arrows across desktop and phone, replacing display-sized labels. Round All control matches the smaller pills.

### 2026-10-27 — Compact desktop category project grids (local)

- Category project cards use 20–24px names, 28px arrow controls, tighter internal padding and 8px grid gaps. Two columns from 1024px; three from 1366px. Tightened people/tab/list spacing while retaining the introduction and existing phone layout.
- Browser verifies all 18 Work projects visible in the wide desktop viewport, three columns and no horizontal overflow.
- Adi requested larger category project names: restored the shared medium title token (Academic scale) while retaining compact spacing, arrow controls and two/three-column grid.
- Projects listing now shares the category cards' medium name-size cap and 28px arrow controls on desktop; descriptions and image strips retained.
- Three-column wide layout applies only to All/ungrouped category lists. Individual studio tabs always retain two desktop columns.

### 2026-10-27 — Project category breadcrumb and random navigation (local)

- Individual project pages start with category pills expanded and highlight their parent category. Added a shared infinity icon in a circular Random project link after the right-side previous/next arrows.
- Random choices use only the public project registry and exclude the current project. Browser verifies CARLO category highlight, 51 eligible destinations, working random navigation and no overflow. House lints pass.
- Random project control now uses the existing plain circle icon instead of infinity, per Adi. Random navigation behavior retained.

### 2026-10-27 — Website audit and cleanup authorised for publication

- Audited 144 generated/copied HTML documents: no broken local href/src references or duplicate IDs. All random-project candidates are public and exclude the current project. Main-site images carry alt attributes; empty fullscreen/preview image slots and original ARCHV lazy-load markup are intentional.
- Browser checks cover 13 primary routes/templates at 390, 1024 and 1600px (39 cases), with no horizontal overflow or loaded-image failures. Checked studio filtering (two columns) versus All (three columns), and runtime console (no errors).
- Cleaned repeated category-pill CSS, kept the shared portrait registry, added visible keyboard focus to project arrows, used the shared icon sizing token, and allowed long category titles to wrap instead of truncating.
- Existing limitation: public read of live Featured configuration returns 403; the verified saved 20-project fallback works. No security rules or Featured selection changed. Historical ARCHV replica markup retained.
- Adi authorised cleanup, commit and push. Final production build and house checks required before publishing.

### 2026-10-28 — Illustrated Powerhouse typology studies

- Figure 2.4a–h in Chapter 2 section 2.3 now includes the eight architectural section studies, retaining numbers, dates, captions, spatial readings and research links.
- Optimised WebP images open at full size; labelled AI-generated interpretive sections, with research references distinguished from image provenance.
- Production build (95 pages), house lints and diff checks pass. Browser verified all eight assets loaded, two-column layout at 1018px and no horizontal overflow.

### 2026-10-28 — Version 2 chapter imagery

- Applied the approved coordinated family to all 25 generated narrative images across Chapters 1–2: ten architectural sketches and fifteen realistic studies. New optimised assets live in images/version2; original assets and five archival references remain available.
- Updated time-of-day captions, distinguished architectural-study credits, and added full-size image links. Single-image sketches retain their full 3:2 composition with contain sizing. Existing maps, data graphics and eight typology studies retain their established precise rendering.
- Production build (95 pages), house lints, diff checks and 25-asset manifest validation passed. Browser verified the three-image programme row, no horizontal overflow and computed 3:2/contain rules for the vehicle study after refreshing the dev server.
- Source artwork, generation audit and both versions are preserved in the Desktop Powerhouse Visuals — Two Versions folder and the originating Codex output folder.

### 2026-10-28 — Civic room / forecourt comparison redrawn

- Replaced the mixed archival/sketch row in 1.2 with three matching frontal architectural studies: an occupied enclosed railway hall, a minimal fuel canopy/pay booth, and the inherited charging forecourt where people wait in cars or on the kerb.
- Revised captions around the spatial argument. Railway illustration is explicitly interpretive; the archival source and previous asset versions are retained. All three carry AI-generated architectural study credits and full-size links.
- Build, house lints and diff checks pass. Browser confirmed three loaded replacement assets and no horizontal overflow; source PNGs and prompts saved in the Civic Room Comparison output folder and Desktop version package.

### 2026-10-28 — Matched site comparison camera

- Redrew the proposed 1.4 parking-lot study using the existing lot as the fixed camera/base. Foreground cars, parking lines, lamps, walking figure and site extent align; programme additions occupy the rear edge.
- New aligned asset has its own versioned URL; previous proposed study and original versions preserved. Source PNG pair and prompt saved in the Aligned Site Comparison output folder and Desktop version package.

### 2026-10-28 — Two-storey programme comparison

- Reframed both 1.4 studies at the same closer oblique camera. Proposal is a substantial occupied two-storey civic building: market/clinic below and shared workspace/community rooms above. Generated the empty-lot counterpart from this composition, retaining foreground cars, chargers, lamps and walking figure.
- Updated both versioned image URLs and captions. Previous site studies remain preserved; full-resolution pair and prompts copied to the Desktop visual package.

### 2026-10-28 — Unresolved proposition image

- Replaced only the 1.6 proposition asset with a soft circular blurred concept field, removing readable building/landscape detail so the proposal does not imply a resolved architectural design. Caption explicitly states that form remains to be designed. Other detailed images retain their treatment. Source and prompt saved separately; previous asset retained.

### 2026-10-28 — Illustrated 2030 scenario data graphic

- Figure 2.3c now contains a proportional five-setting port-share bar, architectural vector illustrations and the five source counts, with derived total and single-family share. Reads directly from the existing figure rows; no manuscript/data values changed.
- Verified numbers against DOE's 2023 NREL study summary. Distinguishes port counts from electricity share, and retains conditional-scenario/source wording. Registers this actual data graphic in the existing non-UI SVG lint exemption list.
- Build (95 pages), house lints, XML validation of the standalone SVG and diff checks passed. Browser confirmed five settings/segments, exact count labels and no horizontal overflow. Standalone editable SVG and website preview saved in the originating Codex outputs; SVG copied to Desktop visual package/Data Graphics.

### 2026-10-28 — Corrected programme-study proportions

- Rebuilt the 1.4 pair with a straighter parallel-projection architectural view, a more compact two-storey frame, thinner roof and clearer scale relationships. Removed foreground tree obstructions and reduced planting to reveal both occupied levels.
- Derived the empty-lot counterpart from the corrected proposal, keeping foreground cars, charging corner, lamps, perimeter and walking figure aligned. Versioned new assets preserve previous studies; PNGs and prompts copied to Desktop visual package.


### 2026-10-28 — LOCAL REVIEW ONLY: book diagrams and symbol family

- Compared the open 42-page editorial report with the website: restored the six linked Architecture of the pause studies in 1.0 and the eight waiting / two civic-room-canopy studies in 1.2. Uses exact current book links, including frontal coaching-inn and filling-station revisions. Eight numbered Chapter 2 section studies already present and retained.
- Rebuilt Figure 1.6 as a black circular SVG programme network with a full-width presentation. Conceptual duration bands retain the original programmes and source credit.
- Separate local deliverable: 44 original vector symbols in two variants with individual SVG/PNG files, contact sheet, credits and ZIP. No change to the house UI icon system.
- Local production build (95 pages), house lints, SVG validation and diff checks pass. Browser verified eight waiting assets loaded, Figure 1.6 loaded at 760px, and no horizontal overflow at desktop and medium review widths.
- Adi requested LOCAL ONLY. No commit, push, deploy, InDesign edit or PDF replacement. Deliverables/audit are in the originating Codex outputs/Powerhouse — Symbols and Diagram Match and copied to the Desktop visual package.


### 2026-10-28 — LOCAL ONLY: latest opening images and transport badges

- Added charging-to-civic panorama to 1.0 below the introductory prose, and the white-sky transmission-pylon revision to 1.1. Versioned URLs preserve previous images. Both opt into full natural aspect ratios so pylons, cables and the panorama are not cropped.
- Added matching 32px black transport badges to the sixteen restored book studies. Complete 44-symbol SVG badge library and its provenance file available in public/powerhouse/symbols; house UI icons unchanged.
- Build (95 pages), house lints and diff checks pass. Restarted the local dev server to clear stale component CSS; browser verified panorama at 3:1, electrical image at 3:2, 32px badges and no horizontal overflow. Saved local previews in the originating Codex outputs.
- Local only. No commit, push, deployment or InDesign/PDF edit.

### 2026-10-29 — LOCAL ONLY: Powerhouse subsection headings and two-section reading

- Increased subsection titles to responsive 26–32px and reduced weight to 600 at Adi's request.
- Up to two subsections remain open; opening a third closes the oldest. Chapter navigation and citation jumps use the same limit.
- Production build passed (95 pages). Browser confirmed two open sections, oldest closure on the third opening, computed 32px/600 headings, and no desktop horizontal overflow.
- Local preview at http://127.0.0.1:4322/projects/the-powerhouse. No commit, push or deployment.

### 2026-10-29 — LOCAL ONLY: compact timeline and accumulated reader headings

- Timeline uses two rows of three large studies, with the Powerhouse at matching image size below. Narrow screens retain chronological vertical reading.
- Removed repeated book running headers. Subsection titles use regular weight at 26–32px with trailing superscript numbers; Architecture of the pause is a 20–24px subheading.
- Desktop chapter heading stays pinned; preceding subsection headings accumulate above the current subsection. Browser verified 1.0–1.3 stacked above 1.4.
- Local production build and diff checks pass. No publication.


### 2026-10-29 — Reader updates approved for local commit

- Final subsection titles use regular weight, trailing superscript section numbers, and responsive 26–32px sizing. Desktop accumulates preceding headings above the active subsection, hides their original duplicates, and uses 90%-opaque pinned backgrounds.
- Compact three-per-row timeline retained; simple argument boxes restored after Adi stopped the architectural image exploration. Generated options remain saved separately and are not part of this commit.
- Adi requested a commit only; no push or deployment.

### 2026-10-29 — LOCAL ONLY: VANDLS habitat renders

- Re-rendered all 16 habitats with a coordinated elevated three-quarter view, muted sage/cream palette and genuine transparent backgrounds. Optimised WebP files live under public/images/vndls/rerenders; source renders are retained in the originating Codex outputs.
- Four-column desktop / two-column mobile gallery with transparent tile backgrounds. Removed prototype/sketch sections and vector-sketch link. Subsequently restored 26 technical drawing sheets behind the matching renders at Adi's request.
- Each card opens only its own render/drawing set in a larger lightbox, with a top-right close button. Both cards and lightbox use manual circular left/right arrows; no autoplay or Pause control. Names and controls share one caption row.
- Selected family product shot sits beside the introductory text, aligned at the top. Browser verified card navigation, lightbox navigation and closing; production build, lint and diff checks pass.
- Original artwork remains available in the existing asset folders. Production build passes; alpha channels checked across all 16 outputs. Local preview restarted after production build cleared Astro's development content cache.
- Adi approved committing and publishing this VANDLS update on 29 October; deployment verification follows below.


### 2026-10-31 — Portfolio cleanup and repeatable responsive system (local)

Adi requested a code audit/cleanup, then a consistent system preserving the existing design
while keeping phone, tablet and desktop reading and navigation usable.

- Removed four confirmed unused components (1,142 lines), two unused imports and the pnpm-store
  YAML loader workaround. Added direct `js-yaml` 4.3.2 for the editing/sync tools. Retained source
  images, unused research data and the pre-existing untracked VANDLS/Powerhouse artwork.
- Added shared reading tokens (16–18px, 1.6 leading), applied to home, About, project prose,
  Work/academic briefs and Powerhouse reading. Removed conflicting mobile and AI-series overrides.
- Primary touch controls have a 44px minimum. The bottom dock publishes its measured height;
  project filters and page clearance follow it. Phone Pages label remains fully visible at 320px.
- Fixed six Powerhouse bibliography links and the chapter/opening jump handler.
- `docs/responsive-system.md` explains the contract. `src/data/responsive-contract.json` drives
  breakpoint linting and the responsive matrix. `pnpm check` covers lint/build/static references;
  `pnpm audit:responsive` fails on defined layout/reading/control/runtime problems. CI is wired to
  run both before Firebase deployment, with frozen dependency installation and saved JSON reports.
- Validation: 95-page production build, all house lints, 144 generated/copied HTML documents and
  32,885 local references passed; no missing references/fragments or duplicate IDs. Final browser
  matrix: 17 representative routes × 11 widths (320–1920), 187/187 pass, including fixed-control
  overlap checks. Verified expanded text, tablet category filtering, phone menu/Escape, VANDLS
  next view/Escape/focus return, and bibliography-to-Chapter-3 navigation.
- Limits: tested in Chromium with resized viewports, not physical iOS/Android devices. Automated
  tests cover registered initial-page states; interactive and visual review remain required.
  CI itself has not run because these changes have not been pushed. Original ARCHV mirror alt-text
  omissions remain documented separately.
- Dependency audit: 63 → 60 reported advisories after the YAML fix (1 critical, 32 high,
  21 moderate, 6 low). Major Astro/associated dependency remediation is still open; the installed
  Astro 5 line is flagged for AVIF processing and other advisories. Static hosting does not make
  build/dev dependencies exempt. No major framework upgrade or security-rule change performed.
- Local only: no commit, push or deployment. Audit and screenshots are in
  `/Users/adi/Documents/Codex/2026-10-31/co/outputs/`.

### 2026-10-31 — dependency remediation and authorised publication

- Adi explicitly requested fixing dependencies, retesting every size, committing and publishing.
  This supersedes the preceding local-only state for the responsive audit changes.
- Upgraded Astro 5 → 7.4.4, Firebase 13.1.0, Keystatic Astro 6/Core 0.6.9, Mapshaper
  0.7.101 and Playwright 1.64.1. Refreshed transitive dependencies; three narrowly scoped
  overrides cover esbuild, Firestore's gRPC and Keystatic's minimatch. No advisory is ignored.
  Final registry audit: zero advisories across 820 packages. Frozen install has no peer warnings.
- Migrated collections to src/content.config.ts/YAML glob loaders and preserved HTML whitespace.
  All 144 HTML paths match the pre-upgrade inventory; 95 generated pages and 32,885 local
  references pass build/static checks. Historical ARCHV alt omissions remain separately reported.
- Restored the local editor with a dev-only React renderer and explicit peers. Its schema now
  accepts the actual statuses and HTML descriptions. Structured presentation data survives saves
  through Keystatic's preserved fields; gallery/layout data remains authored in YAML.
  The new audit:editor checks all 73 entries and preservation round-trips. CARLO was opened in
  the editor; invalid inline-edit IDs return HTTP 400 without writes.
- Retested 187 layout cases in Chrome through the shared inspector: 17 templates × 11 widths,
  320–1920 CSS pixels, zero failures. Phone expansion/menu Escape, tablet category filtering,
  gallery next/Escape/focus restoration, landscape chapter jumps and desktop search pass.
  Physical-device testing was not performed. Mapshaper transform and Firestore import smoke checks pass.
- CI now requires the dependency, editor, static and responsive checks before Firebase deploy,
  and saves JSON evidence. Publishing uses the existing main-branch workflow; verify its run and
  live result before reporting success. Untracked artwork drafts are excluded from the commit.

- First CI run completed all 187 layout cases without layout failures, but its readiness check
  incorrectly waited for deliberately hidden homepage carousel images at each width. The check
  now requires rendered visibility and intersection on both viewport axes; broken visible images
  still fail the separate integrity check. A corrected workflow run is required before release.

## 2026-11-01 — local Malad drawing refinement
- Drawing/legend split now 2:1 (66/33), stacking below 1024px. Plan numbers use embedded Inter medium and thin vector circular outlines; legend numbers match.
- Pale isometric re-render preserves textures, restores the complete upper wall corner and includes transparent breathing room. Source master preserved. No commit or publication.

## 2026-11-01 — local Malad terrace concept panels
- Added three editable SVG block diagrams after the plan: central bar, stepped seating, and circulation/inward views, guided by the approved plan and cutaway. Captions remain HTML. Three columns from 700px, stacked on phones.
- Architectural diagrams are registered as genuine graphics in the icon lint guard.
- Validation: pnpm check passed; local browser quality checks passed all 11 contract widths (320–1920px); plan viewer Fit/Detail, Escape and focus return passed. Desktop and phone screenshots saved in the task outputs. No commit or publication.

## 2026-11-01 — detailed concept revision and compact plan labels (local)
- Supersedes the earlier generic block diagrams: three detailed AI-assisted concept illustrations now use the same orientation and architectural geometry as the approved isometric. Bar, terraces and complete-room stages retain platforms, tables, banquettes, rails and bar frame. Panels open in the shared drawing viewer.
- Plan numbers are now 12px HTML labels in 20px circular outlines, including the enlarged Fit/Detail viewer. Their size stays fixed while the drawing scales; positions follow the illustrated plan. The right-hand legend uses the same compact labels. The standalone numbered SVG remains available under Open original.
- Generated PNG masters and prompts retained in task outputs; source isometric untouched. Local only.
- Detailed revision validation: pnpm check passed; browser quality checks passed all 11 widths (320–1920px), with no broken loaded images. Plan labels measured 12px/20px circles at every width and in desktop/phone viewer Fit/Detail. Concept enlargement, Escape and focus return verified. Screenshots: detailed-concept-panels-local.png, compact-labels-enlarged.png.

## 2026-11-01 — local square bar-detail sheet
- Replaced the tall bar assembly image with a square 1254px transparent illustration: elevation and plan on the left, isolated bar isometric on the right with one bartender for scale. Pale grey-beige timber and desaturated terrazzo match the approved drawing palette; material textures retained.
- Original asset preserved. New versioned WebP used by the project and captions updated; generated PNG master and prompts retained in task outputs. Local only.
- Validation: pnpm check passed; all 11 responsive widths passed, with a square 1×1 frame and loaded 1254×1254 asset at every width. Viewer Fit/Detail and Escape verified. Local review screenshot saved as bar-square-local-viewer.png.

## 2026-11-01 — local combined column / facade / section sheet
- Combined the column elevation (left), glazed facade elevation (centre) and facade section (far right) into one 2:1 transparent, muted illustration. Column plan removed from the composition.
- Replaced the facade reference and removed the separate column figure from the project, retaining both source assets. Captions and reading notes describe the combined sheet. Generated master and prompt retained in task outputs. Local only.
- Validation: pnpm check passed; browser quality checks passed all 11 widths. Combined figure appears once, separate column figure absent. Viewer Fit/Detail and Escape verified. Local screenshot: combined-column-facade-local.png.

## 2026-11-01 — local long section with upper services
- Added schematic longitudinal ducts, cable trays and wiring within the upper truss zone above the timber ceiling. Occupied restaurant/bar/seating volume remains clear. Existing architecture, material textures and muted illustration style retained; exterior background now transparent.
- Versioned WebP replaces the long-section reference; source retained. Caption explicitly identifies schematic services and AI assistance. Master PNG and prompt retained in task outputs. Local only.
- Validation: pnpm check passed; browser quality checks passed all 11 widths. Updated long-section viewer Fit/Detail and Escape verified. Local screenshot: services-section-local.png.

## 2026-11-01 — local cross section with kitchen and mall AHU
- At Adi's direction, service bays are now on the right: working kitchen with two staff below, large mall AHU above. Ducts, cable trays and wiring run above the timber restaurant ceiling; occupied dining space remains clear.
- Replaced the cross-section reference with a transparent, versioned illustration in the same muted style; original preserved. Caption/reading notes updated. Generated PNG master and prompt retained in task outputs. Local only.
- Validation: pnpm check passed; browser quality checks passed all 11 widths. Cross-section viewer Fit/Detail and Escape verified. Local screenshot: kitchen-ahu-section-local.png.

## 2026-11-01 — local wide bar-sheet revision
- Supersedes square composition: wider 3:2 sheet separates the left elevation/plan from an elongated rectangular bar isometric on the right. Upper suspended frame/infill ghosted; bartender and counter remain legible. Muted textures and true exterior alpha retained.
- Added optional gallerySpan wide for a two-column 3:2 detail figure, stacking to one phone column; applied only to this bar sheet. Source and prior versions preserved. Master PNG and prompts retained in task outputs. Local only.

## 2026-11-01 — retain original restaurant in cross section (local)
- Adi requested the original image on the left. The original occupied restaurant crop is now reused directly with proportional resizing; furniture, railings, terraces and perspective are preserved. Upper services and right-hand kitchen/AHU bays retained from the services illustration. Transparent canvas assembled at 1664×832.
- New versioned asset and composition metadata saved; original and all prior generated versions retained. Local only.
- Validation for original-restaurant section and wide ghosted bar: pnpm check passed; all 11 browser width checks passed, no broken images. Bar spans two gallery columns from 700px and one phone column. Shared viewer Fit/Detail and Escape verified. Screenshots: original-restaurant-section-local.png, wide-ghosted-bar-local.png.

## 2026-11-01 — cross section keeps original view and left bays (local)
- Supersedes prior right-hand service-bay arrangement. Adi clarified to keep the original view: kitchen fills the existing lower-left bay, AHU fills upper-left bay, ducts/cables fill the existing shallow band over the restaurant ceiling.
- The original restaurant crop is retained directly at x430/y278 with proportional width1094, preserving its geometry and furniture. Generated service zones retain original bay arrangement; exterior remains transparent. New v4 asset, caption and reading note installed locally. Source and prior versions retained.
- Validation: pnpm check passed; all 11 responsive browser widths passed. Cross-section Fit/Detail and Escape verified. Local screenshot: same-view-kitchen-ducts-local.png.

## 2026-11-02 — Powerhouse diagrams, editorial flow and research review (local)
- Completed 27 generated architectural programme studies with centred white margins and approximately 10% sketch character. Saved PNG masters, WebPs, prompts and source records in the Desktop Powerhouse package; installed the WebPs locally. Previous artwork preserved. See docs/powerhouse-programme-diagrams-2026-11-02.md.
- Compact abstract, historical 3×2 overview, centred image viewer, and narrative images interleaved with prose across all four chapters. Editorial reading defaults to two columns; selected complete three-image sequences can use three on wide screens; phones stack. Section 1.1 explicitly uses two columns.
- Validation: diagram pass pnpm check; editorial-flow lint, 95-page build and built-site integrity audit passed. All 116 manuscript body blocks and all 110 note callouts preserved; all 58 quantitative tables/series unchanged. Final desktop/390px phone flow spot checks passed. No new full-site responsive matrix was run.
- Completed advisory review of the four research chapters, 109 notes and 117 bibliography entries; selected primary-source checks, not full-text certification of every source. Manuscript and citations unchanged. Reports: /Users/adi/Documents/Codex/2026-11-01/ene/outputs/Powerhouse four chapter research audit.md and Powerhouse notes and bibliography audit.md.
- Adi's clarified scope: site-agnostic research before site analysis; eventual one primary design site with comparisons. Charging is the organising reason; a public court can be the physical centre. Energy income must cover free-public-space running/maintenance, while construction may use other funding. These decisions inform the audit; they have not been rewritten into the manuscript.
- No commit, push, publication or InDesign/PDF synchronization.

## 2026-11-02 — Powerhouse bibliography pruning (local)
- At Adi’s request, removed 18 entries with no identifiable use in the current four chapters, notes or figure sources. Bibliography reduced from 117 to 99. All 109 notes and every chapter body block are unchanged.
- Removed entries preserved in the active Codex outputs/Powerhouse removed bibliography entries.md; full pre-change JSON preserved in work/bibliography-cleanup. Earlier audit reports retain original entry numbering and now identify the cleanup.
- Production build passed. Source/edition mismatches documented in the audit remain unresolved; pruning does not certify the remaining references. No publication.

## 2026-11-02 — Powerhouse published
- Adi authorised commit, push and publication. Commit 1d5d1f8a5c707f5d8a9568202aa39376385aad11 contains the Powerhouse changes only; unrelated working-tree changes preserved.
- Exact staged snapshot passed pnpm check and all 363 responsive cases. GitHub deployment 41415777395 succeeded, including Firebase Hosting.
- Public advaitakelkar.com page verified: 99 bibliography entries, editorial-flow markup present, removed Cooley entry absent, and programmeRings.webp bytes match the committed asset.

## 2026-11-02 — Union Pier urban research and material palette (local)
- Added a sourced qualitative study of Ansonborough, Lodge Alley/French Quarter, civic precedents, piazzas, resident life and public waterfront continuity. Three original SVGs show proposed spatial principles, explicitly not surveyed historic plans. Research separates historical evidence from design interpretation.
- Added interactive quarter material selections derived from the canonical BIMCraft library. Twelve additive library materials and five reference-only presets include the reusable 19-selection studio family; no library textures are distributed on the website. Named swatches and role guidance accompany each quarter.
- Current Rhino material views 37–42 installed in the local gallery/cover. Canonical model saved; geometry/object IDs preserved, 230 building-body checks and all source IDs retained. Model/material reports live in the active Union Pier Codex output package.
- `pnpm check` passed: breakpoint/glyph/icon lint, editor audit, production build and built-site references/fragments. Desktop/390px/default preview and quarter-selector spot checks completed. Existing historical ARCHV alt warnings are unrelated. No commit, push or publication.

### 2026-11-11 — Habersham curated proposals (local only)

- Adi corrected the progression to Advaita + Faith → The Veil + Prism → combined studio. Added full-team credits from the final cover, stage-specific people rows and neutral gray initials where no registry portrait exists. Veil + Prism source credits name five students; no unsupported four-person label is used.
- Imported all 112 pages from the four curated Desktop PDFs and all 72 supplied final presentation PNGs. Added 18 Unveil drawings/renders from the project archive for the middle stage. Total 202 WebP derivatives, approximately 15 MB. Originals remain untouched; source slide 71 is absent and numbering is preserved.
- Added expandable presentation collections, selectable PDF/OCR text, image enlargement, previous/next controls, Escape and focus return. Retained source annotations and unreadable/occluded material as images rather than inventing text. Documentation: `docs/habersham-curated-import.md`; provenance: `docs/habersham-source-manifest.json`.
- Validation: `pnpm check` passes (house lints, 73 editor entries, 95-page build, site integrity). All 202 imported image references exist; no missing site links/fragments or duplicate IDs. Existing historical ARCHV alt findings remain outside this change. Browser checks at 320, 390, 699, 700, 834, 1023, 1024, 1280, 1366, 1600 and 1920 px found no horizontal overflow, broken loaded Habersham images or undersized presentation disclosure controls. Stage tabs, transcript expansion, image next/previous, Escape and focus return verified. Screenshot retained in the task workspace.
- Preview: http://127.0.0.1:4336/projects/habersham-hall . No commit, push, deployment or InDesign edits. Pre-existing Powerhouse edits preserved.

### 2026-11-11 — Habersham native text and 100 extracted images (local only)

- Replaced the slide-preview/transcript presentation with ordinary headings, visible paragraphs and images arranged by source topic. `src/data/habersham-story.json` now drives the page; the earlier raw archive remains preserved.
- Exactly 100 images from `Desktop/re render` appear once each in the built article, with page provenance, natural proportions, restored transparency and an image viewer. All belong to the pair-stage research and The Veil proposal. The Veil + Prism and full-studio stages retain their native text; their earlier image sets are not rendered in this pass. The listing cover uses an extracted Veil concept render.
- Repeated slide furniture and presentation builds were consolidated; native research citations and source headings retained. Obscured source words are explicitly marked. Historical scan raw OCR and original presentation text remain preserved in the prior source archive. No Desktop source files changed.
- `pnpm check` passes: lints, editor round-trip audit, 95-page build and site integrity. Built HTML verified to contain exactly 100 unique extracted project images and no prior slide-preview images. No missing links/fragments or duplicate IDs. Existing historical ARCHV alt findings are unchanged.
- Browser review at all 11 contract widths (320–1920 px): no horizontal overflow, undersized native text/index controls or broken loaded images. Source-topic navigation, image next/previous, Escape and focus return checked. Local preview remains on port 4336. No commit, push or deployment.

### 2026-11-11 — Habersham SYSTEM sequence correction (local only)

- Supersedes the earlier pair → merged pair → studio framing. Reviewed the four Stage 1 PDFs, both Stage 2 scheme asset folders and all 73 Stage 3 slides. The newly added Desktop Stage 1 PDFs match the reviewed archive copies by SHA-256.
- The website now has exactly 4 → 2 → 1 groups: The Veil, Prism, The Oasis, Aurora; then UNVEIL and METAMORPHOSIS; then Combined studio. First-stage people credits verified; absent portraits use grey initials. Exact second-stage membership branches remain undocumented and are not guessed.
- Preserved the original 100 extracted images under The Veil; added 78 source derivatives. Stage image counts: 131, 25, 22. Rebuilt native final-stage text from the revised 73-slide order, including slide 71/A10. Provenance and review notes: docs/habersham-system-sequence.md and docs/habersham-system-assets.json.
- pnpm check passed (lints, editor round-trip, 95-page production build, built-site integrity). Browser verified group counts and all 178 article images; all 11 contract widths from 320–1920 px have no horizontal overflow or broken loaded images. Stage switching, source navigation, image next control, Escape and focus return checked; mobile credits and desktop layout visually reviewed.
- Opened the updated local page visibly in the in-app browser: http://127.0.0.1:4336/projects/habersham-hall . Screenshot: /Users/adi/Documents/Codex/2026-11-11/task/output/habersham-system-preview.png.
- Separate ImageGen review package covers 100 placements / 98 unique outputs: 87 generated in this task plus 11 existing latest Edit 2 revisions adopted unchanged. All 98 files decode correctly and requested alpha is preserved. Source images remain the website evidence; rerenders are separate Desktop/re render/ImageGen review derivatives. No publication, commit, push or InDesign edits.

### 2026-11-11 — Habersham proposal-first reading layout

- The Veil now leads with the proposal, sketches, spatial studies, digital development, plans and concept views. References and case studies are separated into an explicitly labeled gallery; early briefing material remains available in its own disclosure.
- Preserved all 178 current image placements, original asset files, source attribution and the four-to-two-to-one studio sequence. Unattributed reference imagery is not credited as the team's proposal.
- Minimal Habersham-only reading surface: no chapter-card shadows, restrained text navigation, larger headings, comfortable prose measure and spacing, two-column drawing studies and single-column phone layouts. Studio-wide credits are collapsible; proposal authors remain visible.
- pnpm check and focused browser checks passed. Reviewed 320, 390, 834 and 1366px, reference expansion, separate viewer collections, previous/next and arrow keys, Escape/Close, focus return, keyboard credit disclosure and repeated stage navigation. No horizontal overflow, script errors or broken loaded images. No push or deployment.

### 2026-11-17 — Union Pier as one narrative in sliders (local)

- At Adi's request the documentation was rebuilt: eight chapters, one paragraph each, and every one of the 91 audited renders on the page in a slider. The "view the complete set" disclosures are gone. Chapter order unchanged (city, before/proposed, masterplan, blocks, parks, sections, the walk, details); Sections splits into street sections, section perspectives and site sections.
- Sections and wide drawings run the full content width; site plan + ground plan are an uncapped full-width pair; pairs (before/proposed, axonometric/cut plan, existing/proposed, peninsula studies) sit side by side from 1024px and become separate stops below it. Chapter titles reduced from 28–48px to 18–24px; the 24px lede removed; prose stays on the 14px reading token.
- Narrative and slide order live in `src/data/union-pier-documentation.ts`; the component fails the build if a render is missing or repeated. `UnionPierFigure.astro` removed (folded in). `scripts/audit-union-pier.mjs` and `docs/union-pier-documentation.md` updated to the slider structure.
- Local only; no commit, push or publication.

### 2026-11-26 — Habersham proposal selection (local)

- At Adi’s request, Proposal 1 presents The Veil and Proposal 2 presents UNVEIL, followed by the combined studio proposal. Updated chapter labels and introductions.
- Other team proposals remain in the story data and source assets, but are excluded from the rendered first two stages.
- Validation: pnpm build passed (95 pages); browser checks verified the three displayed proposal groups, excluded sections, and both proposal tabs. No push or deployment.

### 2026-11-26 — Habersham render sliders (local)

- Proposal 1 now groups its six perspective renders into one slider; Proposal 2 groups its seven perspectives into another. Plans, sections (including the rendered section), diagrams, sketches and model studies remain outside the sliders. Original image sources and captions are preserved.
- Added swipe/scroll, Previous/Next, slide counts and arrow-key navigation; image enlargement stays within the render set, and drawing viewers exclude the renders. Registered slider buttons in the shared touch-control contract.
- Validation: pnpm check passed, including the 95-page build and site integrity audit. Focused browser checks passed at 320, 390, 834 and 1366px: no horizontal page overflow, 44px controls, navigation, viewer isolation, Escape/focus return, and retained drawing counts. Desktop screenshot reviewed. Local only; no push or deployment.

### 2026-11-26 — Habersham consolidated sketch pair (local)

- At Adi’s request, used built-in image generation to consolidate the repeated Proposal 1 sketch overlays into one plan and one longitudinal section. Combined programme, circulation, planting, frame and enclosure ideas from pages 34–44 while preserving the source sketch character.
- The Sketches and spatial studies block now shows exactly two full-width images. Original 12 image records are retained as sourceImages; original files are untouched. Captions identify the AI-assisted consolidation. Prompts and provenance: docs/habersham-consolidated-sketches.json.
- Validation: pnpm check passed; desktop/mobile checks confirmed two loaded full-width sketches, no overflow, working enlargement and both render sliders retained. Reviewed the generated drawings and local page screenshot. No push or deployment.

### 2026-11-26 — UNVEIL drawing redraws (local)

- Redrew all 11 images in Plans, sections and circulation with built-in image generation: four floor/roof plans, four programme studies, one entry diagram and two rendered sections. Plans use restrained linework and white backgrounds; sections retain people and material colour with white sky and black ground cuts.
- Installed versioned assets in public/images/habersham-hall/unveil-redrawn. Original 11 image records remain under sourceImages and original files are untouched. Prompts/provenance: docs/habersham-unveil-redraws.json. Page identifies these as AI-assisted presentation redraws.
- Plans now read first, second, third, roof; diagrams follow, then entry and sections. Plans/entry/sections have full-width placement, programme studies stay paired, and perspective renders remain in the separate seven-image slider.
- Validation: pnpm check passed, including production build and built-site integrity. Focused browser checks passed at 320, 390, 834 and 1366px: all 11 images loaded, no horizontal overflow or script errors, separate render count preserved, drawing viewer navigation and Escape work. Local only; no commit, push or deployment.

### 2026-11-26 — The Veil reference collage (local)

- Combined the From containment to creation reference set into one landscape collage using built-in image generation. Material/enclosure, framework and planted/open-space source montages were recomposed into one final image; repeated source imagery consolidated and historic courtyard orientation corrected.
- Replaced the block's 18 placements with one full-width, labelled AI-assisted reference collage. Original records preserved in sourceImages and original files untouched. Prompts/provenance: docs/habersham-reference-collage.json.
- pnpm check passed. Refreshed the local dev module cache; browser confirmed one loaded full-width image, functioning lightbox and no mobile overflow. No commit, push or deployment.

### 2026-11-26 — Complete Habersham project update (local)

- Installed the remaining ten previously generated assets: Proposal 1's four minimal plans, cleaned occupied section, two frontal development sections, axonometric and two development sketches. Preserved original records; omitted one blank extracted development frame from display. Proposal 1 retains its consolidated sketch pair and reference collage; Proposal 2 retains the eleven UNVEIL redraws. Both render sliders remain separate from drawings.
- Updated the project introduction/abstract to describe the displayed The Veil → UNVEIL → combined studio sequence. Proposal 3 data is structurally identical to HEAD; browser comparison also confirmed unchanged image sources/order and no new slider in that stage.
- Provenance: docs/habersham-veil-refinements.json plus copied generation prompt records. Original assets remain untouched.
- pnpm check and git diff --check passed. All three stages loaded without script errors or horizontal overflow at 320, 390, 834 and 1366px; confirmed ten new Proposal 1 placements, eleven Proposal 2 redraws, two consolidated sketches and six/seven render counts. Local only; no commit, push or deployment.

### 2026-11-26 — Compact Proposal 3 text (local)

- At Adi's request, Proposal 3 body copy now uses the 14px reading token, 1.6 line height, two balanced columns with a 32px gap, full available text width and tighter paragraph/section spacing. Below 700px it returns to one column.
- Changes are scoped to stage 3; source wording, images, headings and Proposals 1/2 remain unchanged. Source stage data still matches HEAD.
- pnpm check passed. Browser verified 14px type, column transitions and no horizontal overflow at 320, 390, 699, 700, 834 and 1366px. Reviewed the Double skin — buffer desktop layout. No publication.

### 2026-11-29 — Habersham Hall cover slider (local)

- Added two AI-assisted courtyard rerenders to the Abstract. The Veil uses the midterm page 16 view, and UNVEIL uses the seventh perspective. Both original views remain in the proposal galleries.
- The cover sits beside the Abstract at desktop widths and directly below it on smaller screens. The site map follows with the Brief and studio credits.
- Verified both slide controls, captions, image decoding, map dimensions and horizontal fit at 320, 390, 834, 1024 and 1440 px. The production build and site integrity checks passed.

### 2026-11-29 — The Veil and UNVEIL perspective galleries (local)

- Rerendered five additional views from The Veil and six from UNVEIL. The two earlier cover renders also appear in their respective galleries. Each slide carries its proposal and AI-assisted attribution, with the original record retained in sourceImages.
- Selected an unoccupied version of the upward Interstice view to keep the steel catwalk and masonry legible.
- Verified all six Veil slides and seven UNVEIL slides, including the enlarged images, at 1440 px and 390 px. Production build and site integrity checks passed.

### 2026-11-29 — Combined studio perspective slider (local)

- Grouped six existing section, courtyard and auditorium views into a slider after the Combined studio project overview. The programme diagram and construction drawing sheets retain their original sections.
- All three proposal sliders show two images at widths of 700 px and above and one on mobile. The counter reflects the visible range.
- Checked the layouts at 390, 699, 700 and 1440 px, along with slide navigation and enlargement. The production build and site integrity check passed.

### 2026-11-29 — Habersham full-width Brief (local)

- Removed the Habersham page map. The Brief now spans the content width below the Abstract and cover slider. The Abstract and cover sit side by side from 700 px and stack on phones.
- Checked the rendered Brief width, map removal and cover position at seven viewport widths from 320 to 1440 px. The production build and site audit passed.

### 2026-11-29 — Habersham proposal introductions and material tags (local)

- The chapter tabs and headers use The Veil, UNVEIL and Float. Each proposal opens with a written abstract and the existing render slider beside it from 700 px. The abstract precedes the slider on phones.
- Rendered sections join the perspective sliders. Supporting material is filtered within each proposal using tags for its available content. Original drawings, references and studio credits are retained.
- Verified all three chapter selections, layouts, tag filters, render navigation and enlargement at 390, 700 and 1440 px. The production build and site integrity checks passed.

### 2026-11-29 — Habersham proposal column alignment (local)

- Removed the centered width limit from The Veil, UNVEIL and Float. Abstracts, sliders and tag rows now align with their chapter headers. Each intro uses equal columns from 700 px, with one full slide in the right column, and stacks on phones.
- Verified left and right edges, column widths and slider navigation for all three proposals at seven widths from 320 to 1920 px. Site checks passed.

### 2026-11-29 — The Veil background (local)

- Condensed the early pavilion brief into one sentence under Background, immediately before the proposal Abstract. The previous background link now opens this introduction. Verified the heading order on desktop and mobile.
- Background now occupies its own row above the proposal intro, with the original Threshold Atelier image on the left and the short text on the right. Both rows use equal columns from 700 px and stack on mobile. Verified at 390, 700 and 1440 px.

### 2026-11-29 — Habersham project Background and existing-building photos (local)

- Moved Background below the main team credits and above the proposal tabs. It uses the main Abstract layout and slideshow controls. The previous Veil background fragment points to the relocated text.
- Used six existing photographs from the Mac project’s 04 Renders/Final images folder. In slide order, the source files are Habersham Hall_0.jpg, Courtyard.jpg, Courtyard Cell.jpg, Cells Inside View.jpg, Large Window Perspective.jpg and Dome View.jpg. The site serves resized WebP copies.
- Verified all six slides, section order and alignment with the Abstract at 390, 700 and 1440 px. Site checks passed.
- Final photo selection from Adi’s four screenshots plus the street exterior, in display order: Habersham Hall_0.jpg, Courtyard.jpg, Upper Level Window.jpg, Entrance Corner.jpg and Courtyard Cell.jpg. Verified this exact five-slide sequence at 390, 700 and 1440 px.

### 2026-11-29 — Habersham Studio Structure and Background photo edits (local)

- Added a four-to-two-to-one studio diagram below Background and above the proposal tabs. Seven square previews open a browsable gallery. Team labels and images follow the studio presentations. Shared connectors describe the sequence without assigning undocumented team memberships.
- Added Adi’s account of consultations with SCAD’s design group and Paula Wallace, the auditorium brief and sea-level-rise research before Float.
- Background uses separate AI-assisted edits of the five selected photographs, beginning with the street exterior. Each slide identifies the edit in its caption.
- Verified the Studio Structure layout and gallery at 320, 390, 700 and 1440 px, the five-photo slider at 390, 700 and 1440 px, and the production build and integrity checks.
- The Studio Structure introduction now sits below Background in the left column beside the photographs. The diagram spans the project width, with labeled landmarks for the first review and the second review’s auditorium and sustainability brief. Verified section alignment, review order and gallery navigation at 320, 390, 700 and 1440 px.
- Replaced the seven diagram previews with separate photorealistic circular renderings using ImageGen, each with two people for scale. Float uses Adi’s blue bridge-and-water-channel image. Optimized WebPs preserve transparent corners, and the local export contains 1024 px transparent PNGs. Proposal names sit to the right of the circles. Verified gallery navigation and label placement at 320, 390, 700 and 1440 px, plus the production build and integrity checks.

### 2026-11-29 — Archidex sourced from its own repo (local)

- Archidex now lives in the private repo `advaitakelkar/archidex` at `~/Dev/Archidex`. `pnpm sync:website` there copies the deck into this repo: `src/data/archidex.ts` and `public/images/archidex/`. Do not edit those by hand.
- The Archidex page reads its card images from `/images/archidex/`. The eight images are copies of the Habersham Hall extracted files, which stay where they are for the Habersham page.
- `pnpm check` passed with no missing references. All eight card images load on the local page. Not committed or published.

### 2026-11-30 — Reading System v2: line-length cap and heading weights (local)

- Added `--cols--cap-2` (two columns of about 69 characters). The two-column prose on Powerhouse (abstract), SCAD Design Built (chapter text), Habersham (stage 2 copy) and About (bio) now starts at 1024 px and stops widening at that cap. Below 1024 px these blocks read as one column capped at `--measure--wide`.
- Heading weights follow the size scale: Powerhouse chapter titles and About card titles are 500 at 42 px, chapter card titles are 600 at 20 px. Tracking tokens added where headings had none.
- Measured at 834, 1024, 1440 and 1920 px: these blocks run 56–72 characters per line (were up to 96). Lint passes. `pnpm check` and the responsive audit were not run. Not done: third column, Knuth-Plass, the 13 px chapter text in `[slug].astro`.
- Hyphenation is on for reading prose only (the shared editorial rule in `tokens.css`): words of 7+ letters, 3 before and 3 after the break, at most 2 hyphenated lines in a row. Headings and UI are unchanged. On SCAD Design Built, 17 of 867 long words break at 1440 px and 35 at 390 px, with no horizontal overflow. Checked in the in-app browser only, not Safari or Firefox.

### 2026-11-30 — Filter tags as hashtags that open Quick Search (local)

- Every filter value (year, place, status, studio, category, discipline) is written as `#CamelCase` with no pill, with a space between tags: project mastheads (`ProjectHeader.astro`) and project cards (`ProjectStackCard.astro`). `src/lib/hashtag.ts` writes the text; the shared look is `.hashtag` in `tokens.css`. No arrow: a hovered or focused tag goes bold and italic (final, after several passes with Adi on 2026-11-30).
- A click puts the plain value into the footer Quick Search and opens the matches over the bar on the same page (project and category pages). The Database keeps filtering its own list. Where the bar is not on screen, the tag's link falls back to `/projects?q=`.
- Checked at 1440 px on Habersham Hall, Academic and the Database; lint passes. Not checked on phones, and not covered by the responsive audit run earlier the same day. Unchanged: About skill pills, Database discipline picker, Quick Search suggestion pills.
- Checks on the build made before the hashtag work: `pnpm check` passed (97 pages, 0 missing references). `pnpm audit:responsive` failed, 1056 cases: no horizontal overflow, 11 failures, all `project-skadoogee` at every width (`smallReading: 10`). The 10 are the `.skd-cote__metric` lines, set at the code size (11–12 px) but matched by the contract's `.skd-cote__list p` reading selector (14 px floor). Not touched by the reading-system or hashtag edits. Open. The hashtag change still needs its own build and audit.
- Home hero text (`.home-intro__desc`) is Inter at the reading size, not Spectral, and is no longer hyphenated; it left the shared editorial rule in `tokens.css` and is styled in `index.astro`. Adi's call, 2026-11-30.
- Home slider facts (year, place, category, discipline) are hashtags too and open Quick Search on click.
- Home hero balance: shut shows the greeting with Read more beside the links alone; open shows three paragraphs written to about the same length (8/9/8 lines at 1440 px, 7/7/7 at 1920, 11/11/12 at 1024). The archive description moved inside Read more. Copy edits: "Like my work, this archive doesn't keep things in boxes" moved from `home.yaml` intro 2 to the archive paragraph as "Like my work, it doesn't keep things in boxes"; "Glad you're here." moved from intro 1 to the start of the archive paragraph; intro 2 now says "Wander through this archive freely". Shut, from 700 px up, the greeting and links are one run of text in two balanced CSS columns with Read more under the first: 6/6 lines at 700 px, 5/5 at 834, 5/4 at 1024, 4/3 at 1280 and 1440, 3/2 at 1920 (an odd line count leaves one line of difference).
- Second run, build of 16:06 on 2026-11-30: `pnpm check` passed (97 pages, 0 missing references) and `pnpm audit:responsive` passed all 1056 cases with no horizontal overflow. The Skadoogee failure is fixed in the contract (`.skd-cote__list p:not(.skd-cote__metric)`). This build has the hashtags in their arrow-on-hover form; it predates the hero font change, the slider hashtags, the arrow removal and the hero balance, which need one more build and audit before publishing.
- No serif on the site (Adi, 2026-11-30): `--_tokens---font--editorial` now points at the Inter stack, so all reading prose is Inter; IBM Plex Mono stays for labels, tags and code. Spectral's `@font-face` rules remain for an easy revert; its preload was removed from `Base.astro`. At 1440 px the long-form prose now runs 56–67 characters per line (Inter is wider than Spectral at the same em widths), so a few single-column blocks sit just under 60.
- Project card description (`.project-card__intro` in `ProjectStackCard.astro`) is at the reading size, 16 px regular, down from the lead size (up to 20 px, weight 500). The same line on project detail pages is unchanged.
- Third run, build of 16:35 on 2026-11-30: `pnpm check` passed (97 pages, 0 missing references) and `pnpm audit:responsive` passed all 1056 cases, no horizontal overflow. Covers everything logged above for 2026-11-30 except the project card description size, which was edited after that build. Standing, not failing: clipped blocks at 320 px (two project card descriptions, Union Pier slider track) and tap targets under 44 px on Work at 1024 px.
- Location maps are off site-wide (Adi, 2026-11-30): `[slug].astro` no longer passes `siteProjectId`, so `ProjectSiteMap` renders nowhere (was Skadoogee and Tower of Quiet Witness; Habersham and Union Pier were already off). Component, data and docs are kept. The Powerhouse thesis maps are untouched. With the right column empty, `DesignProjectBrief` now puts Brief beside Abstract from 700 px whenever there is no cover, film, pictures or map; checked on Skadoogee, Tower, Karshid, Mumbai Masshousing and Union Pier at 1440 px and Skadoogee at 390 px.
- Featured slider set by Adi, 2026-11-30 (`featured:` flags in the project YAML): Unplugged, Scarpin, Virtual Gods, SHLF, Dhal Ni Pol, Architect x Architects, Deleuze and Guattari, SCAD Design Built, Union Pier, Habersham Hall. Removed: Hybrid Media, Barley and Bun, GONG, CARLO, Jude Bakery, RFLCT, EPISODE Powai, SOCIAL Malad, UTT, CONCRT, Simulation Animation and Visualisation, SOCIAL South City Mall. The live `/admin` list still returns permission denied on a public read, so these YAML flags are what the site uses.
- Slider titles with set line breaks (`SLIDER_TITLE_LINES` in `index.astro`): Union Pier / Redevelopment, Deleuze and / Guattari, SCAD Design / Built. Stored as text with a newline and `white-space: pre-line`, because the title scramble rewrites the title as plain text.
- Slider films (`SLIDER_FILMS` in `index.astro`): Habersham Hall, SCAD Design Built and Deleuze and Guattari play their film (muted, looping, not preloaded) while their slide is centred, over a poster of the film's proportions; other slides' films pause. Reduced-motion users get the poster only. Checked at 1440 px: Habersham's film played and stopped when the slider moved on. Not checked on phones or in a build.
- Slider films are now five-second clips (supersedes the full-film note above): `public/featured/<id>.mp4` and a first-frame `.jpg` poster, cut with ffmpeg, muted, about 0.15–1.35 MB each. Sources and start times: Powerhouse film v15 from 70.8 s (aerial), Union Pier film from 45 s (proposal aerial), Habersham film from 9 s (The Veil), SCAD Twelve Spaces from 0 s, Deleuze reel from 0 s. The Powerhouse is featured (`featured: true`); it has no `coverImage`, so the slider accepts a film poster in its place. Featured is now 11.
- Slider timing: film slides stay 5 s, stills 3 s, and the countdown ring follows (`--dwell`). Two fixes found on the way: the scroll watcher no longer flips back to the slide being left mid-move, and the countdown is no longer restarted when the slider's own move settles (that had made every slide run long). Measured over one 40 s pass at desktop width: stills 3.0 s, films 5.0–5.1 s, all five films played, no flip-backs.

## Outside review: mechanical fixes — local, unpushed, 6 December 2026

Typos (T4D, OSL, About, Alt Verse repeated model name), Savannah/Mumbai place tags, entry-page
titles, page descriptions, cover og:image:alt and missing share images, series thumbnail alts,
sitemap trailing slashes + lastmod + dropping the empty tag, the St Thomas link, and build-time
image width/height. Still open for Adi: factual tags, missing years, disciplines and studios,
SCAD Design Built image alts, render-view alts. Later: srcset, GIF to video, JSON-LD.

## Phase 3: Thesis wording & Chapter 5 status — local, unpushed, 6 December 2026

- `/projects/the-powerhouse` (`src/pages/projects/the-powerhouse.astro`): replaced the opening Abstract block inside `.ph__intro` with Editor's approved three-paragraph summary (`Summary`), left Phase 1's updated meta description in place, and added the `Research in progress` status pill on Chapter 5 (`The Site`). Verified local build renders all 7 filled-in Chapter 5 blocks (`ch5`, `5-1`–`5-6`) from `src/data/powerhouse-book.json` with 0 pending blocks left.
- `/about` (`src/pages/about.astro:160`) and `/academic` (`src/content/categories/academic.yaml:7`): updated thesis line from `cultural fusion` to `EV charging`. Zero other `cultural fusion` hits in the repo.
- Checks: `pnpm check` passed (lint, 73 editor entries, 96 pages built, 0 missing references/fragments/duplicate IDs); 33 responsive contract cases (3 changed routes × 11 widths, 320–1920 px) passed with 0 failures; visually verified at 1440 px and 390 px (plus 320 px Ch5 open). Waiting on Ops for the re-printed CV PDF and V5 portfolio PDF.

## Phase 2: Hide 10 imageless/course pages & remove Admin from menu — local, unpushed, 6 December 2026

- Added `draft: z.boolean().default(false)` to `src/content.config.ts` (and `keystatic.config.ts`) plus `isPublishedProject()` in `src/lib/content.ts`. Filtered all 11 `getCollection("projects")` call sites (`[slug].astro`, `projects/index.astro`, `[category].astro`, `tags/[slug].astro`, `work/[tag].astro`, `index.astro`, `sitemap.xml.ts`, `SideNav.astro`, `Breadcrumb.astro`, `Footer.astro`, `admin.astro`) and dropped the 10 routes from `src/data/responsive-contract.json`.
- Marked `draft: true` (files and images kept in repo, nothing deleted): `tower-of-the-quiet-witness`, `bom-mum`, `karshid-resort-and-homestay`, `mumbai-masshousing`, `siddharth-municipal-general-hospital`, `architectural-practice`, `computer-aided-design`, `global-practice`, `theory-criticism`, `ai-collaboration`. `/academic` now shows 7 works (B.Arch tab auto-hidden); `/projects` shows 47 works.
- Removed the `Admin` link and `/admin` from `data-page-order` in `src/components/Breadcrumb.astro`. `/admin` route itself stays intact (`noindex`).
- Lock audit: `SiteLock.astro` was only gating those 5 course pages (all 52 other projects are in `PUBLIC_PROJECT_SLUGS`); full HTML was in `dist/` behind the script overlay. With those 5 hidden, 0 locked projects remain in the public build. `SiteLock.astro` untouched.
- Checks: `pnpm check` passed (lint, 73 editor entries, 86 pages built, 0 missing references/fragments/duplicate IDs across 29,253 local refs; 0 leaks of hidden URLs or `/admin` links in `dist/` and `sitemap.xml`); `pnpm audit:responsive` passed (935 cases, 0 horizontal overflow); visually verified Home, `/projects`, `/freelancer`, `/academic`, and open Pages menu at 1440 px and 390 px. Experiments grouping plan awaiting go. Local only; unpushed.

## Portfolio PDF link via GitHub Release — local, unpushed, 7 December 2026

Pages Function `functions/Advaita-Kelkar-Portfolio-2027.pdf.js` streams the release asset named in `src/data/portfolio.js`. Home (intro and Portfolio row), SideNav and About link to it in `pnpm dev`; builds do too once the constant is set. Release `portfolio-2027` (35.6 MB PDF) was published and the constant set at 09:58 on 7 December by someone other than the Web session that built this; confirm with Adi. With the constant set, builds now show the link. Not pushed, so the live path still 404s. Steps: `docs/portfolio-release.md`. Self-check: `pnpm audit:portfolio` (part of `pnpm check`). Open: the PDF's Tower of the Quiet Witness link would 404 while that page is hidden.

## Push to main — 7 December 2026

Adi's "push" (relayed by Mac Director): the 6–7 December work and the 5 December Chapter 5 went to production, Portfolio link on (release `portfolio-2027`, 32-page V5). Supersedes the "local, unpushed" and "No release or tag yet" notes above. `pnpm check` and `pnpm audit:responsive` (935 cases) passed before the push.

## Unhide Tower of the Quiet Witness — 7 December 2026

Adi's "unhide toqw to fix" (relayed by Mac Director): removed `draft: true` from `src/content/projects/tower-of-the-quiet-witness.yaml` and restored its entry in `src/data/responsive-contract.json` so the Portfolio PDF page-12 "Complete project" link (`https://advaitakelkar.com/projects/tower-of-the-quiet-witness/`) resolves (text-only for now: abstract + brief, no project images). The other 9 hidden pages stay `draft: true`. `/projects` now lists 48 works (`/academic` lists 8); 87 pages built; `pnpm check` passed; visually checked at 1440 px and 390 px.
