import type { APIRoute } from 'astro';
import { kok } from '../i18n';
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *
Allow: /

Sitemap: ${new URL(kok('/sitemap.xml'), site).href}
`);
