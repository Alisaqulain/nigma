import type { Metadata } from 'next';
import { LoansContent } from '@/components/features/loans/LoansContent';

export const metadata: Metadata = {
  title: 'Loans',
  description:
    'Apply for Personal, Home, Business, Education, Car, Gold, Loan Against Property, Startup & MSME loans in Varanasi. Fast approval and competitive rates at Nigam Financial Services.',
  openGraph: {
    title: 'Loans | Nigam Financial Services',
    description: 'Personal, Home, Business, Education, Car, Gold & MSME loans. Quick processing and expert guidance.',
  },
};

export default function LoansPage() {
  return <LoansContent />;
}
