import type { APIRoute } from 'astro';

// Search engines may crawl; the sitemap is advertised only once the real domain is live (SITE_URL set).
export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (__INDEXABLE__ && site) lines.push('', `Sitemap: ${new URL('sitemap-index.xml', site).href}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
