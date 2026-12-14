import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async rewrites() {
    // A lista de presentes é uma página própria do site (public/presentes.html).
    return [
      { source: '/presentes', destination: '/presentes.html' },
      // Link personalizado do convite (/CASA-XXXXX-XXXXX): entrega a página inicial
      // estática (CDN, sem esperar servidor); o código é lido do endereço no navegador.
      // Páginas e arquivos do site (admin, diagnostico, imagens...) têm prioridade.
      { source: '/:code([A-Za-z0-9-]{10,24})', destination: '/' },
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Fotos e scripts fixos: o navegador guarda por 7 dias (antes revalidava a cada visita).
      {
        source: '/:dir(images|vendor)/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
      },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
    ];
  },
};

export default nextConfig;
