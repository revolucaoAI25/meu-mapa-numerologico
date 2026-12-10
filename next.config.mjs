/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  experimental: { inlineCss: true },
  // O PDF do mapa lê as fontes do disco: inclui a pasta na função da Vercel.
  outputFileTracingIncludes: { '/api/pdf': ['./assets/fontes/**'], '/api/carta': ['./assets/fontes/**'] },
  serverExternalPackages: ['@react-pdf/renderer'],
};
export default nextConfig;
