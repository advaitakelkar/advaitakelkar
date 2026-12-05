# Cloudflare hosting migration

Migration authorized by Adi on 28 November 2026 after Firebase Spark exhausted its monthly transfer allowance.

- Website: https://advaitakelkar.com (canonical), with www preserved.
- Cloudflare account: 18c8a175d8b0b0b09de2eacde23d26cf.
- Pages project: advaitakelkar; GitHub repository advaitakelkar/advaitakelkar; production branch main.
- Build command: bash scripts/cloudflare-build.sh; output: dist.
- Build environment: NODE_VERSION=22.23.4; PNPM_VERSION=9.15.9.
- Playwright installs Chromium without `--with-deps`; the Cloudflare build user cannot run sudo. GitHub runners still install system dependencies.
- Cloudflare must pass dependency audit, pnpm check, and responsive browser checks before publishing. GitHub Actions retains quality reports and no longer deploys Firebase Hosting.
- Firebase project advaitakelkar-site remains responsible for Authentication and Firestore. Public Firebase client configuration is unchanged.
- public/_redirects preserves the existing Firebase route redirects. public/_headers keeps the Pages host out of search indexing.

## Baseline and DNS

Published baseline: e1058d391ed3e27cbfddafff49b3e4f4d437e02c (Firebase release 97cc9a22f49ec0ed). Unpublished local Habersham changes are excluded from this migration.

Porkbun records before migration (all TTL 600):

| Type | Name | Value |
| --- | --- | --- |
| A | advaitakelkar.com | 199.36.158.100 |
| CNAME | www.advaitakelkar.com | advaitakelkar-site.web.app |
| TXT | advaitakelkar.com | hosting-site=advaitakelkar-site |

No MX or other email records were present in the registrar DNS inventory. Original nameservers: curitiba.ns.porkbun.com, fortaleza.ns.porkbun.com, maceio.ns.porkbun.com, salvador.ns.porkbun.com.

## Status

Cloudflare zone is active. Porkbun nameservers were changed to `dorthy.ns.cloudflare.com` and `sid.ns.cloudflare.com`, and the .com registry and 1.1.1.1 resolver both return them. Domain registration remains at Porkbun.

First deployment failed because Playwright attempted sudo. Commit `175f8b1bb8b4978ff5742ff6b032980a84f68d3a` fixes this without removing any quality checks. Its production build passed dependency, integrity, and all 385 responsive checks. Deployment `727065f7-2201-4b7b-a302-663fc0837eef` successfully published 3,968 files at 2026-11-29 02:44 UTC (28 November local time). Both root and www custom domains have CNAME targets `advaitakelkar.pages.dev`. The Cloudflare dashboard confirms both are Active with SSL enabled.

Local baseline validation: dependency audit clear; `pnpm check` passed (144 HTML documents, 34,315 references, no missing references/fragments or duplicate IDs); all 385 responsive cases passed. The site audit still reports 43 existing image-alt findings. GitHub quality runs 46215808126 and 46216165971 passed.

Four previous Firebase Hosting versions were deleted at Adi's request. The live baseline `97cc9a22f49ec0ed` was retained. This did not reset Firebase's monthly bandwidth quota.

Cloudflare Single Redirect `ed7437f9d7754243b25d1e2e4dd75ab8` redirects requests where `http.host eq "www.advaitakelkar.com"` to `concat("https://advaitakelkar.com", http.request.uri.path)` with 301 and Preserve query string enabled. Verified both HTTP and HTTPS www requests preserve path and query.

## Live verification

Verified 28 November 2026 after publishing:

- Home, Projects, About, Union Pier, Powerhouse, and Admin return HTTP 200 over validated HTTPS.
- Resume PDF, sample project WebP, film MP4, robots.txt and sitemap.xml return HTTP 200 with correct content types. Video byte-range requests return HTTP 206.
- `/powerhouse` returns the intended 301 redirect; `/virtual-gods` no longer redirects (5 Dec 2026: it is the exhibition lobby). A nonexistent route returns the site 404.
- Root HTTP redirects to HTTPS. Both HTTP/HTTPS www redirect to the canonical domain preserving paths and query strings.
- The Pages hostname returns `X-Robots-Tag: noindex`; the canonical domain does not.
- Homepage visually verified in Chrome with design, images and navigation present.
- Both apex and www also serve the site with valid HTTPS when the canonical redirect is temporarily disabled for domain validation.
- Firebase Auth and Firestore configuration was preserved; no account credentials, authentication rules, or database data were changed.

Automatic Pages builds remain enabled on `main`. Documentation-only completion commits use `[skip ci]` so they do not repeat an already-passed production build. No paid Cloudflare services were enabled.
