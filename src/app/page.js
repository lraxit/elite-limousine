import Reviews from '@/app/components/Reviews.js'
import Hero from './components/Hero.js'
import FleetPreview from '@/app/components/FleetPreview.jsx'
import { PackagePreview } from './components/PackagePreview.jsx'
import { PackageHeader, PackageQuestion } from './components/PackageShared.jsx'

export const metadata = {
  title: {
    absolute: 'Elite Limousine | Limo Service in Chico, CA',
  },
  description:
    'Elite Limousine provides luxury limousine rentals, party buses and professional transportation throughout Chico and Northern California. Request a free quote today.',
  alternates: {
    canonical: 'https://www.elimoinc.com/',
  },
  openGraph: {
    title: 'Elite Limousine | Limo Service in Chico, CA',
    description:
      'Luxury limousine and private transportation services throughout Chico and Northern California.',
    url: 'https://www.elimoinc.com/',
    siteName: 'Elite Limousine',
    type: 'website',
    locale: 'en_US',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Elite Limousine',
  alternateName: 'Elite Limo',
  url: 'https://www.elimoinc.com/',
  description:
    'Luxury limousine and private transportation services based in Chico, California.',
  areaServed: [
    {
      '@type': 'City',
      name: 'Chico',
    },
    {
      '@type': 'Place',
      name: 'Northern California',
    },
  ],
}

export default function Home() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <div className="sd:p-1 lg:p-12">
        <Hero />
        <PackageHeader />
        <PackagePreview />
        <PackageQuestion />
        <FleetPreview />
        <Reviews autoScroll={true} autoScrollInterval={500} />
      </div>
    </div>
  )
}
