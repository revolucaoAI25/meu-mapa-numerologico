import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/meu-mapa', '/mapa-liberado-r7k2', '/api/'] }] };
}
