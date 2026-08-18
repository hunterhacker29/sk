import type { Metadata } from 'next';

import {
  Inter,
  DM_Sans,
} from 'next/font/google';

import './globals.css';


const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});


const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  display: 'swap',
});


export const metadata: Metadata = {
  title:
    'Skycorn Infra | Construction, Maintenance & Painting',

  description:
    'Skycorn Infra provides construction, building maintenance, repair, leakage treatment, renovation, interior work and professional painting services in Mumbai.',

  keywords: [
    'Skycorn Infra',
    'Skycorn Infra Mumbai',
    'construction Mumbai',
    'building construction Mumbai',
    'building maintenance Mumbai',
    'building repair Mumbai',
    'painting services Mumbai',
    'house painting Mumbai',
    'building painting Mumbai',
    'leakage repair Mumbai',
    'interior renovation Mumbai',
  ],

  openGraph: {
    title:
      'Skycorn Infra | Construction & Maintenance',

    description:
      'Construction, building repair, maintenance, painting and renovation services in Mumbai.',

    type: 'website',
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${dmSans.variable}`}
      >
        {children}
      </body>
    </html>
  );
}