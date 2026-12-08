// sharozeiftikhar.com edge Worker: Markdown for agents on a static GitHub Pages site.
//
// Every live page has a Markdown copy at <path>index.md (built by tools/build_markdown.py).
// A GET/HEAD for a page URL (ending in "/") that prefers text/markdown gets that copy.
// Everything else goes to the origin unchanged; HTML responses get Vary: Accept, and pages
// with a copy also get a Link rel="alternate" header. Direct /.../index.md URLs get noindex
// so the copies never compete with the HTML pages in search.
//
// Zone Redirect Rules (for example /hubspot-trainer/ -> /hubspot-training/) run before
// Workers, so they never reach this code. Origin redirects (/about -> /about/) pass through.
// Negotiation logic mirrors ~/Projects/agentreadyinbound-astro/worker/index.js.

import mdPages from './md-pages.json';

const MD_PAGES = new Set(mdPages);

// q-value of the first media range in the Accept header that matches `type` exactly.
function q(accept, type) {
  for (const part of accept.split(',')) {
    const [range, ...params] = part.trim().toLowerCase().split(';').map((s) => s.trim());
    if (range !== type) continue;
    const qp = params.find((p) => p.startsWith('q='));
    const v = qp ? Number(qp.slice(2)) : 1;
    return Number.isFinite(v) ? v : 0;
  }
  return 0;
}

// Markdown only when the client names it and does not rank HTML higher.
// Browsers never name text/markdown, so they keep getting HTML.
export function prefersMarkdown(accept) {
  if (!accept) return false;
  const md = q(accept, 'text/markdown');
  return md > 0 && md >= q(accept, 'text/html');
}

// ORIGIN is unset in production: subrequests go to the same host, which Cloudflare sends to
// the GitHub Pages origin (a Worker's own subrequests do not re-enter the Worker).
// For local tests only, .dev.vars can point ORIGIN at another server.
function toOrigin(url, env) {
  if (!env.ORIGIN) return url;
  const o = new URL(env.ORIGIN);
  const u = new URL(url);
  u.protocol = o.protocol;
  u.host = o.host;
  return u;
}

function mutable(res) {
  return new Response(res.body, res);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // The Worker's own source sits in the Pages repo; do not serve it as part of the site.
    if (url.pathname.startsWith('/edge-worker/')) return new Response('Not found', { status: 404 });
    const readable = request.method === 'GET' || request.method === 'HEAD';

    if (readable && url.pathname.endsWith('/') && prefersMarkdown(request.headers.get('Accept'))) {
      const mdPath = `${url.pathname}index.md`;
      const md = await fetch(toOrigin(new URL(mdPath, url), env), {
        method: request.method,
        redirect: 'manual',
        // .md paths are outside the zone's HTML cache rule; cache them the same 6h.
        // The deploy's purge_everything clears them with the HTML.
        cf: { cacheEverything: true, cacheTtl: 21600 },
      });
      if (md.ok) {
        const out = mutable(md);
        out.headers.set('Content-Type', 'text/markdown; charset=utf-8');
        out.headers.set('Content-Location', mdPath);
        out.headers.append('Vary', 'Accept');
        // This response lives at the page URL, so it must not carry the copies' noindex.
        out.headers.delete('X-Robots-Tag');
        return out;
      }
      // No Markdown copy (redirect stub, draft, 404): fall through to the HTML.
    }

    const upstream = env.ORIGIN ? new Request(toOrigin(url, env), request) : request;
    const res = await fetch(upstream);

    if (url.pathname.endsWith('.md')) {
      const out = mutable(res);
      out.headers.set('X-Robots-Tag', 'noindex');
      if (res.ok) out.headers.set('Content-Type', 'text/markdown; charset=utf-8');
      return out;
    }

    if ((res.headers.get('Content-Type') ?? '').startsWith('text/html')) {
      const out = mutable(res);
      out.headers.append('Vary', 'Accept');
      if (res.status === 200 && MD_PAGES.has(url.pathname)) {
        out.headers.append('Link', `<${url.pathname}index.md>; rel="alternate"; type="text/markdown"`);
      }
      return out;
    }
    return res;
  },
};
