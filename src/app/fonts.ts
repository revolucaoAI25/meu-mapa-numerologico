import localFont from 'next/font/local';

// Identidade da Casa dos Números: DM Serif Text (títulos e números) e DM Sans (texto), servidas pelo próprio site.
export const serif = localFont({
  src: [
    { path: './fonts/serif.woff2', weight: '400', style: 'normal' },
    { path: './fonts/serif-italic.woff2', weight: '400', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-serif',
});
export const sans = localFont({
  src: [
    { path: './fonts/sans-400.woff2', weight: '400' },
    { path: './fonts/sans-500.woff2', weight: '500' },
    { path: './fonts/sans-700.woff2', weight: '700' },
  ],
  display: 'swap',
  variable: '--font-sans',
});
