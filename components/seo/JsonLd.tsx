import { CONTACT_INFO, SITE_URL } from '@/utils/constants';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: 'Nigam Financial Services',
  description: 'Premium insurance and financial solutions. Life, Health, Motor, Business insurance and Investment plans. Trust, transparency, and fast claims.',
  url: SITE_URL || undefined,
  email: CONTACT_INFO.email,
  telephone: CONTACT_INFO.phones,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shiv Nagar Colony, Tadia Chakbihi, Sarnath',
    addressLocality: 'Varanasi',
    addressRegion: 'Uttar Pradesh',
    postalCode: '221007',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: CONTACT_INFO.coordinates.lat,
    longitude: CONTACT_INFO.coordinates.lng,
  },
  areaServed: { '@type': 'Country', name: 'India' },
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}
