import type { Metadata } from 'next';
import { Montserrat, Open_Sans } from 'next/font/google';
import './globals.css';
import { AppPreferencesProvider } from '@/src/components/AppPreferencesProvider';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-opensans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PamPam — Alimentation générale & Proximité',
  description:
    "Site informatif de la boutique PamPam au Marché Massalassi à Lomé : alimentation générale, boissons, hygiène, papeterie, horaires et contact.",
  openGraph: {
    title: 'PamPam — Alimentation générale & Proximité',
    description:
      "Site informatif de la boutique PamPam au Marché Massalassi à Lomé : alimentation générale, boissons, hygiène, papeterie, horaires et contact.",
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PamPam — Alimentation générale & Proximité',
    description:
      'Boutique PamPam à Adidogomé, Lomé : alimentation, boissons, maison, mode et papeterie.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${montserrat.variable} ${openSans.variable}`}
    >
      <body className="min-h-screen bg-white font-sans text-[#171916] antialiased transition-colors duration-200 selection:bg-[#1B4D3E]/15 selection:text-[#171916] dark:bg-[#0E100E] dark:text-[#F4F3EE] dark:selection:bg-[#86C5AA]/20 dark:selection:text-[#F4F3EE]">
        <AppPreferencesProvider>{children}</AppPreferencesProvider>
      </body>
    </html>
  );
}
