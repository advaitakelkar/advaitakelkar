// Cloudflare Pages Function: serves the portfolio from a GitHub Release, which
// has no 25 MiB file limit. The route comes from this file's name.
import { PORTFOLIO_ASSET_URL, PORTFOLIO_PATH } from '../src/data/portfolio.js';

const fail = (status, text) => new Response(text, { status, headers: { 'Cache-Control': 'no-store' } });

export async function serve(request, assetUrl) {
  const { method } = request;
  if (method !== 'GET' && method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  if (!assetUrl) return fail(404, 'Portfolio not found.');
  let upstream;
  try {
    upstream = await fetch(assetUrl, { method });
  } catch {
    return fail(502, 'Portfolio is unavailable right now.');
  }
  if (upstream.status === 404) return fail(404, 'Portfolio not found.');
  if (!upstream.ok) return fail(502, 'Portfolio is unavailable right now.');
  // shortcut: no Range requests, add forwarding if viewers need to seek in the file.
  const headers = new Headers({
    'Content-Type': 'application/pdf',
    'Content-Disposition': `inline; filename="${PORTFOLIO_PATH.slice(1)}"`,
    'Cache-Control': 'public, max-age=3600',
  });
  const length = upstream.headers.get('Content-Length');
  if (length) headers.set('Content-Length', length);
  return new Response(upstream.body, { headers });
}

export const onRequest = ({ request }) => serve(request, PORTFOLIO_ASSET_URL);
