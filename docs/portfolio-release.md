# Publishing the portfolio PDF

`/Advaita-Kelkar-Portfolio-2027.pdf` is served by `functions/Advaita-Kelkar-Portfolio-2027.pdf.js`,
which streams one GitHub Release asset. Every step below is public: do it only on Adi's go.

Set the local file (Adi still chooses: 32-page V5 or the 6-project variant). The asset name
comes from the file name, so upload a correctly named copy:

```sh
cp "<PATH TO THE CHOSEN PDF>" /tmp/Advaita-Kelkar-Portfolio-2027.pdf
gh release create portfolio-2027 /tmp/Advaita-Kelkar-Portfolio-2027.pdf \
  --repo advaitakelkar/advaitakelkar --title "Portfolio 2027" --notes "Advaita Kelkar, portfolio 2027."
```

The tag `portfolio-2027` is created on GitHub's current `main`. Then change the one line in
`src/data/portfolio.js`:

```js
export const PORTFOLIO_ASSET_URL = 'https://github.com/advaitakelkar/advaitakelkar/releases/download/portfolio-2027/Advaita-Kelkar-Portfolio-2027.pdf';
```

Run `pnpm check`, commit, push `main` (deploys), then verify:

```sh
curl -I https://advaitakelkar.com/Advaita-Kelkar-Portfolio-2027.pdf   # 200, application/pdf, inline
```

Replacing the file later: `gh release upload portfolio-2027 <file> --clobber` (same URL, up to an
hour of browser cache), or upload under a new tag and change the line.

## Deployment note

This is the site's first Pages Function. The build command and `dist` output do not change;
Cloudflare's Git build picks up `functions/` from the repository root and routes only this path to
it, so static pages stay static. Calls to this path count against the free Workers allowance
(100,000 a day). After the first deploy, check the deployment log lists the Function.
