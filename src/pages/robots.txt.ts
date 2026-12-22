import type { APIRoute } from 'astro';
import { kok, mutlak } from '../data/site';
export const GET: APIRoute = () => new Response(`User-agent: *
Allow: /

Sitemap: ${mutlak(kok('/sitemap.xml'))}
`);
