import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { share } from '../parts/share';
import './globals.css';

const face = localFont({ src: './fonts/familjen4.woff2', weight: '400', display: 'block', variable: '--face', adjustFontFallback: false });

const description = 'Yuval Smith is a software engineer at Juno Journey.';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'https://yuv1.com'),
  title: { default: 'Yuval Smith, software engineer', template: '%s, Yuval Smith' },
  description,
  robots: process.env.SITE_URL ? undefined : { index: false, follow: false },
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }], apple: '/icon-180.png' },
  alternates: process.env.SITE_URL ? { canonical: '/' } : undefined,
  openGraph: share('Yuval Smith, software engineer', description),
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#1f2022', colorScheme: 'dark' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={face.variable} style={{ background: '#1f2022' }}>
      <body>{children}</body>
    </html>
  );
}
