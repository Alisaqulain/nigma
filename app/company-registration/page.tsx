import type { Metadata } from 'next';
import { CompanyRegistrationContent } from '@/components/features/company/CompanyRegistrationContent';

export const metadata: Metadata = {
  title: 'Company Registration',
  description:
    'Register your business with Nigam Financial Services. Private Limited, LLP, OPC, Partnership, GST, MSME, Trademark, Startup India & ISO certification. Easy and compliant.',
  openGraph: {
    title: 'Company Registration | Nigam Financial Services',
    description: 'Complete business registration: Private Limited, LLP, OPC, GST, MSME, Trademark. Expert support in Varanasi.',
  },
};

export default function CompanyRegistrationPage() {
  return <CompanyRegistrationContent />;
}
