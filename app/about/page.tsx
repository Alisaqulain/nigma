import type { Metadata } from 'next';
import { AboutContent } from '@/components/features/about/AboutContent';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Nigam Financial Services in Varanasi—our mission, vision, founders Sonu Nigam & Km Savita, core values, and growth journey. Trusted insurance and financial solutions.',
  openGraph: {
    title: 'About Nigam Financial Services | Mission, Vision & Team',
    description: 'Meet the team behind Nigam Financial Services. Our mission, vision, and commitment to your financial security in Varanasi and beyond.',
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
