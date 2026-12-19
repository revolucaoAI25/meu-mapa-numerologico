/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  experimental: { inlineCss: true },
  // O PDF do mapa lê as fontes do disco: inclui a pasta na função da Vercel.
  // O pdfkit carrega a Helvetica padrão do próprio pacote: precisa ficar externo e com a pasta data junto.
  outputFileTracingIncludes: {
    '/api/pdf': ['./assets/fontes/**', './node_modules/pdfkit/js/data/**', './node_modules/pdfkit/js/standard-fonts/**'],
    '/api/carta': ['./assets/fontes/**', './node_modules/pdfkit/js/data/**', './node_modules/pdfkit/js/standard-fonts/**'],
  },
  serverExternalPackages: ['@react-pdf/renderer', '@react-pdf/font', '@react-pdf/pdfkit', 'pdfkit', 'fontkit'],
  // O painel fica em /painel; /admin leva para lá.
  async redirects() {
    return [{ source: '/admin', destination: '/painel', permanent: false }];
  },
};
export default nextConfig;
