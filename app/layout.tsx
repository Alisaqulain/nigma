import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { JsonLd } from '@/components/seo/JsonLd';

const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteName = 'Nigam Financial Services';
const defaultTitle = `${siteName} | Secure Your Future with Confidence`;
const defaultDescription =
  'Premium insurance and financial solutions in Varanasi. Life, Health, Motor, Business insurance, loans, and company registration. Trust, transparency, and fast claims.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#080d18',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: [
    'insurance Varanasi',
    'financial services Sarnath',
    'life insurance',
    'health insurance',
    'motor insurance',
    'Nigam Financial Services',
    'loans Varanasi',
    'company registration',
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: '/log1.jpeg', alt: siteName, width: 600, height: 225 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: process.env.NEXT_PUBLIC_SITE_URL ?? undefined },
  category: 'finance',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--background)] font-sans text-zinc-100 antialiased" suppressHydrationWarning>
        <JsonLd />
        <a href="#main-content" className="sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded focus:bg-[var(--gold)] focus:px-4 focus:py-2 focus:text-[var(--background)]">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="pt-[64px] sm:pt-[72px] lg:pt-[80px]" role="main">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
