import { cars } from '@/app/data/vehicles'
import { packages } from '@/app/data/packages'
import { notFound } from 'next/navigation'

const brand = 'Elite Limousine'
const domain = 'https://www.elimoinc.com'

const pages = {
  home: {
    title: 'Elite Limousine | Limo Service in Chico, CA',
    description:
      'Elite Limousine provides luxury limousine rentals, party buses and professional transportation throughout Chico and Northern California. Request a free quote today.',
  },

  fleet: {
    title: 'Limousines, Party Buses & SUVs in Chico, CA',
    description:
      'Compare vehicles and passenger capacities in the Elite Limousine fleet to find a ride for your group in Chico or Northern California.',
  },

  packages: {
    title: 'Limousine Packages in Chico, CA',
    description:
      'Explore transportation packages for weddings, proms, airport transfers, wine tours and special occasions in Northern California.',
  },

  about: {
    title: 'About Us',
    description:
      'Learn about Elite Limousine, our drivers and more than 40 years of service in Chico and Northern California.',
  },

  book: {
    title: 'Request a Free Limo Quote',
    description:
      'Choose a vehicle and share your trip details to request a free transportation quote from Elite Limousine in Chico, CA.',
  },

  privacy: {
    title: 'Privacy Policy',
    description:
      'Read how Elite Limousine handles information you share when using our website and requesting a quote.',
  },
}

const collections = {
  fleet: cars,
  packages,
}

export const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${domain}/#website`,
      name: brand,
      alternateName: 'Elite Limo',
      url: `${domain}/`,
      publisher: {
        '@id': `${domain}/#organization`,
      },
    },
    {
      '@type': 'Organization',
      '@id': `${domain}/#organization`,
      name: brand,
      alternateName: 'Elite Limo',
      url: `${domain}/`,
      description: pages.home.description,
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
    },
  ],
}

export function createMetadata(page, slug) {
  if (!Object.hasOwn(pages, page)) {
    throw new Error(`Unknown metadata page: ${page}`)
  }

  let item = pages[page]
  let path = page === 'home' ? '/' : `/${page}`

  if (slug !== undefined) {
    const collection = collections[page]

    if (
      !collection ||
      typeof slug !== 'string' ||
      !Object.hasOwn(collection, slug)
    ) {
      notFound()
    }

    item = collection[slug]
    path += `/${encodeURIComponent(slug)}`
  }

  const name =
    item.title ||
    item.model ||
    item.name ||
    slug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  const title = page === 'home' ? name : `${name} | ${brand}`
  const description = item.description || pages[page].description
  const url = new URL(path, domain).href

  const image = item.thumbnail || item.thumbnailImage || item.images?.[0]
  const src = typeof image === 'string' ? image : image?.src
  const images = src ? [new URL(src, domain).href] : undefined

  return {
    title: {
      absolute: title,
    },

    description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: brand,
      title,
      description,
      url,
      images,
    },

    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title,
      description,
      images,
    },
  }
}
