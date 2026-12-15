import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppPreferencesProvider } from '@/src/components/AppPreferencesProvider';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'pam — Alimentation générale & Proximité',
  description:
    "Site informatif de la boutique pam au Marché Massalassi à Lomé : alimentation générale, boissons, hygiène, papeterie, tarifs en FCFA, horaires et contact.",
  openGraph: {
    title: 'pam — Alimentation générale & Proximité',
    description:
      "Site informatif de la boutique pam au Marché Massalassi à Lomé : alimentation générale, boissons, hygiène, papeterie et tarifs en FCFA.",
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'pam — Alimentation générale & Proximité',
    description:
      'Boutique pam à Adidogomé, Lomé : alimentation, boissons, maison, mode et papeterie.',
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
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-white font-sans text-[#171916] antialiased transition-colors duration-200 selection:bg-[#1B4D3E]/15 selection:text-[#171916] dark:bg-[#0E100E] dark:text-[#F4F3EE] dark:selection:bg-[#86C5AA]/20 dark:selection:text-[#F4F3EE]">
        <AppPreferencesProvider>{children}</AppPreferencesProvider>
      </body>
    </html>
  );
}
