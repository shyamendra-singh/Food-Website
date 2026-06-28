import './globals.css';
import type { Metadata } from 'next';
import { Hind, Noto_Sans_Devanagari } from 'next/font/google';
import ThemeProvider from '@/components/theme-provider';

const hind = Hind({ subsets: ['devanagari', 'latin'], weight: ['400', '500', '600', '700'], display: 'swap' });
const noto = Noto_Sans_Devanagari({ subsets: ['devanagari', 'latin'], weight: ['400', '500', '600'], display: 'swap' });

export const metadata: Metadata = {
  title: 'घर जैसा स्वाद | होममेड फूड',
  description: 'आगरा और आसपास के गांवों के लिए ताज़ा, शुद्ध और स्वादिष्ट घरेलू भोजन।',
  metadataBase: new URL('https://www.example.com'),
  openGraph: {
    title: 'घर जैसा स्वाद',
    description: 'ताज़ा, शुद्ध और घरेलू भोजन अब आपके घर तक।',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/manifest.json',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E65100',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className={`${hind.className} ${noto.className}`}>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
