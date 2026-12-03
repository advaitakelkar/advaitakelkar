#!/usr/bin/env node
/**
 * Typography & token system lint.
 *
 * Enforces:
 *   1. Every var(--_tokens---*) reference resolves to a token declared in src/styles/tokens.css
 *   2. Zero external Google Fonts links (all studio fonts are self-hosted WOFF2 in public/fonts/)
 *   3. Zero sub-11px (< 11px or < 0.6875rem) CSS font-size declarations (excluding intentional font-size: 0 resets)
 *
 *   pnpm lint:type
 */

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve('src');
const TOKENS_FILE = path.join(SRC, 'styles', 'tokens.css');

const tokensCss = await readFile(TOKENS_FILE, 'utf8');
const DEFINED_TOKENS = new Set(
  [...tokensCss.matchAll(/(--_tokens---[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]),
);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(astro|css|ts|js)$/.test(e.name)) yield p;
  }
}

const problems = [];

const SUB_11PX_RE = /\b(?:0\.\d+|[1-9](?:\.\d+)?|10(?:\.\d+)?)px\b/;
const SUB_11REM_RE = /\b0\.(?:[0-5]\d*|6[0-7]\d*|68[0-6]\d*)rem\b(?!\s*\+\s*[0-9.]+(?:vw|vh|vmin|vmax|cqw))/;

for await (const file of walk(SRC)) {
  const raw = await readFile(file, 'utf8');
  const rel = path.relative(process.cwd(), file);
  // Strip block comments while preserving line numbers so commented notes don't trigger false positives.
  const text = raw.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  const lines = text.split('\n');

  lines.forEach((line, i) => {
    const lineNo = i + 1;

    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(line)) {
      problems.push(`${rel}:${lineNo}  external Google Fonts URL — self-host in public/fonts/`);
    }

    for (const m of line.matchAll(/var\(\s*(--_tokens---[a-zA-Z0-9_-]+)/g)) {
      if (!DEFINED_TOKENS.has(m[1])) {
        problems.push(`${rel}:${lineNo}  undefined token  ${m[1]}`);
      }
    }

    // Check CSS font-size declarations (skip SVG presentation attributes or JS canvas math).
    for (const m of line.matchAll(/font-size\s*:\s*([^;}"']+)/g)) {
      const val = m[1].trim();
      if (/^0(?:\s*!important)?$/.test(val)) continue;
      const pxMatch = val.match(SUB_11PX_RE);
      if (pxMatch) {
        problems.push(`${rel}:${lineNo}  sub-11px font-size (${pxMatch[0]}) in \`font-size: ${val}\``);
      }
      const remMatch = val.match(SUB_11REM_RE);
      if (remMatch) {
        problems.push(`${rel}:${lineNo}  sub-11px rem font-size (${remMatch[0]}) in \`font-size: ${val}\``);
      }
    }
  });
}

if (problems.length) {
  console.error(`✗ ${problems.length} typography problem(s):\n`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}

console.log(`✓ typography: ${DEFINED_TOKENS.size} tokens verified, zero sub-11px CSS sizes, self-hosted fonts only`);
