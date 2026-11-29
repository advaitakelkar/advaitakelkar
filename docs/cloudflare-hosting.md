# Cloudflare hosting migration

Migration authorized by Adi on 28 November 2026 after Firebase Spark exhausted its monthly transfer allowance.

- Website: https://advaitakelkar.com (canonical), with www preserved.
- Cloudflare account: 18c8a175d8b0b0b09de2eacde23d26cf.
- Pages project: advaitakelkar; GitHub repository advaitakelkar/advaitakelkar; production branch main.
- Build command: bash scripts/cloudflare-build.sh; output: dist.
- Build environment: NODE_VERSION=22.23.4; PNPM_VERSION=9.15.9.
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

Deployment and DNS cutover pending. Do not treat this setup record as verification of a live migration.
