import type { Metadata } from 'next';
import { NoelHero } from '@/components/sections/noel-hero';

export const metadata: Metadata = {
  title: 'Noel — The social network for real estate',
  description:
    'Noel is the social media app for properties. Follow homes you love, share your listings, and discover your next place through the people you trust. Download for iOS and Android.',
  keywords:
    'Noel, property social media, real estate app, property app, social network real estate, discover homes, property feed',
  openGraph: {
    title: 'Noel — Where properties get social',
    description:
      'The social media app for properties. Download Noel on the App Store and Google Play.',
    type: 'website',
  },
};

export default function HomePage() {
  return <NoelHero />;
}
