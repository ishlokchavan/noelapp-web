export const siteConfig = {
  name: 'Noel',
  legalName: 'Noel',
  description:
    'The social media app for properties. Follow homes you love, share your listings, and discover your next place through the people you trust.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://noelapp.com',
  ogImage: '/og-image.jpg',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@noelapp.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '',
  address: {
    locality: 'Dubai',
    country: 'AE',
  },
  keywords: [
    'Noel',
    'property social media',
    'real estate app',
    'property app',
    'social network real estate',
    'discover homes',
    'property feed',
    'share listings',
  ],
} as const;
