import type { Metadata } from 'next';
import { ContactContent } from '@/components/features/contact/ContactContent';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Nigam Financial Services in Sarnath, Varanasi. Phone 7523882825, 7398185680. Email sonun170@gmail.com. Visit us at Shiv Nagar Colony, Tadia Chakbihi.',
  openGraph: {
    title: 'Contact Nigam Financial Services | Sarnath, Varanasi',
    description: 'Get in touch for insurance, loans, and company registration. We are here to help you secure your future.',
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
