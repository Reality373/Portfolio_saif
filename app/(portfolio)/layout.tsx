import type { Metadata } from 'next';
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from 'next/font/google';
import Shell from '@/components/work/Shell';
import './portfolio.css';

const text = Sofia_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-text' });
const big = Sofia_Sans_Extra_Condensed({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-big' });

const SITE_URL = 'https://saifx.space';
const TITLE = 'Saif Shikalgar — Software & Embedded Systems Engineer';
const SUMMARY = 'Automotive CAN intrusion-prevention firmware, a published Android app, local-first AI image search, and drive-by-wire vehicle systems.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { template: '%s — Saif Shikalgar', default: TITLE },
  description:
    'Portfolio of Saif Shikalgar: automotive CAN intrusion-prevention firmware, a published Android app (FiberOpticCalc), local-first AI image search, and drive-by-wire vehicle systems.',
  keywords: [
    'Saif Shikalgar',
    'embedded systems engineer',
    'full-stack developer',
    'AI engineer',
    'CAN bus',
    'STM32',
    'ESP32',
    'Android developer',
    'Cybersecurity',
  ],
  openGraph: { title: TITLE, description: SUMMARY, url: SITE_URL, siteName: 'Saif Shikalgar', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: SUMMARY },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${big.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
