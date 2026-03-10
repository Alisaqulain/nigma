import type { Metadata } from 'next';
import { ServicesContent } from '@/components/features/services/ServicesContent';

export const metadata: Metadata = {
  title: 'Insurance',
  description:
    'Nigam Financial Services offers Life, Health, Motor, Business Insurance and Investment Plans in Varanasi. Compare and get the best coverage for you and your family.',
  openGraph: {
    title: 'Insurance Plans | Nigam Financial Services',
    description: 'Comprehensive insurance solutions: Life, Health, Motor, Business & Investment. Trust and transparency in every policy.',
  },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
