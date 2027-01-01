import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { UsersIcon } from '@heroicons/react/24/outline'

import { cars } from '@/app/data/vehicles'
import { packages } from '@/app/data/packages'
import { getLocation, locationSlugs, getLocationVehicles } from '@/app/data/locations'

import ArrowLink from '@/app/components/ArrowLink'
import Divider from '@/app/components/Divider'
import { Section } from '@/app/components/Section'

const domain = 'https://www.elimoinc.com'

export function generateStaticParams() {
  return locationSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const location = getLocation(slug)

  if (!location) notFound()

  return {
    title: { absolute: location.title },
    description: location.description,
    alternates: {
      canonical: `${domain}${location.href}`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: location.title,
      description: location.description,
      url: `${domain}${location.href}`,
      siteName: 'Elite Limousine',
      type: 'website',
      images: ['/images/newhero.png'],
    },
  }
}

export default async function LocationPage({ params }) {
  const { slug } = await params
  const location = getLocation(slug)

  if (!location) notFound()

  const vehicles = getLocationVehicles(cars)

  const nearby = (location.nearby ?? []).map(getLocation).filter(Boolean)

  const services = location.packages.map((service) => {
    const packageSlug = service.slug

    return {
      ...service,
      slug: packageSlug,
      href: `/packages/${packageSlug}`,
      thumbnail: packages[packageSlug]?.thumbnailImage,
      exists: Object.hasOwn(packages, packageSlug),
    }
  })

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: location.h1,
    description: location.description,
    url: `${domain}${location.href}`,
    serviceType: 'Limousine and private transportation',
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${domain}/#business`,
      name: 'Elite Limousine',
      url: domain,
      telephone: '+1-530-893-5466',
    },
    areaServed: {
      '@type': 'Place',
      name: `${location.city}, California`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Transportation services',
      itemListElement: services
        .filter((service) => service.exists)
        .map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            url: `${domain}${service.href}`,
          },
        })),
    },
  }

  return (
    <main>
      {!location.requiresServiceConfirmation && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      )}

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary-dark text-white">
        <Image src="/images/newhero.png" alt="" fill preload sizes="100vw" className="object-cover" />

        <div className="absolute inset-0 bg-linear-to-r from-primary-dark/95 via-primary-dark/80 to-primary-dark/30" />

        <Section>
          <div className="relative max-w-3xl py-16 md:py-28">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
              Elite Limousine · {location.county} County
            </p>

            <h1 className="text-4xl font-light leading-tight md:text-6xl">{location.h1}</h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{location.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/book"
                className="bg-white px-7 py-4 text-sm font-medium uppercase tracking-wider text-primary transition hover:bg-stone-200"
              >
                Request a quote
              </Link>

              <a href="tel:+15308935466" className="text-sm text-white/90 hover:text-white">
                (530) 893-5466
              </a>
            </div>

            <p className="mt-8 text-xs tracking-widest text-white/60">TCP 10882</p>
          </div>
        </Section>
      </section>

      {/* Local information */}
      <Section>
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-primary">Private transportation</p>

            <h2 className="mb-5 text-3xl font-light text-primary-dark">{location.heading}</h2>

            <div className="space-y-4 leading-relaxed text-slate-600">
              {location.content.slice(0, 2).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="border border-stone-200 bg-stone-50 p-7">
            <p className="mb-3 text-xs uppercase tracking-widest text-primary">Inspiration for your trip</p>

            <h3 className="mb-4 text-xl font-medium text-primary-dark">A day in {location.city}</h3>

            <p className="leading-relaxed text-slate-600">{location.itinerary}</p>

            <div className="mt-6">
              <ArrowLink href="/book">Plan your trip</ArrowLink>
            </div>
          </aside>
        </div>
      </Section>

      <Divider />

      {/* Packages */}
      <Section>
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs uppercase tracking-widest text-primary">Every occasion</p>

          <h2 className="text-3xl font-light text-primary-dark md:text-4xl">Limousine packages in {location.city}</h2>

          <p className="mt-4 leading-relaxed text-slate-600">
            Explore transportation options for your next celebration, business trip or special occasion.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden border border-stone-200 bg-white transition-shadow duration-300 hover:shadow-lg"
            >
              {service.thumbnail && (
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={service.thumbnail}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                {service.heading === location.packages[0].heading && (
                  <p className="mb-3 text-xs uppercase tracking-widest text-primary">Featured experience</p>
                )}

                <h3 className="mb-4 text-xl font-medium text-primary-dark">{service.heading}</h3>

                <p className="mb-6 text-sm leading-relaxed text-slate-600">{service.description}</p>

                {service.exists && (
                  <div className="mt-auto">
                    <ArrowLink href={service.href}>Explore package</ArrowLink>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Divider />

      {/* Fleet */}
      <Section>
        <div className="mb-10">
          <p className="mb-3 text-xs uppercase tracking-widest text-primary">Travel in comfort</p>

          <h2 className="text-3xl font-light text-primary-dark md:text-4xl">Explore our limousine fleet</h2>

          <p className="mt-4 text-slate-600">Find the right vehicle for your occasion in {location.city}.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((vehicle) => (
            <Link
              key={vehicle.slug}
              href={vehicle.href}
              className="group overflow-hidden border border-stone-200 bg-stone-50"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={vehicle.thumbnailImage}
                  alt={vehicle.model}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="font-medium text-primary-dark">{vehicle.model}</h3>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                  <UsersIcon className="h-4 w-4" />
                  {vehicle.passengers} passengers
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{vehicle.description}</p>

                <p className="mt-4 text-xs uppercase tracking-widest text-primary">View vehicle →</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Divider />

      {/* FAQs */}
      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-primary">Helpful information</p>

            <h2 className="text-3xl font-light text-primary-dark">Frequently asked questions</h2>

            <p className="mt-4 leading-relaxed text-slate-600">
              Planning limousine transportation in {location.city}? Here's what to know before requesting a quote.
            </p>
          </div>

          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {location.faq.map(({ question, answer }) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-primary-dark">
                  {question}

                  <span aria-hidden="true" className="text-xl text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-relaxed text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* Booking CTA */}
      <div className="bg-primary-dark text-white">
        <Section>
          <div className="mx-auto max-w-3xl py-8 text-center">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-white/60">Your occasion. Your experience.</p>

            <h2 className="text-3xl font-light md:text-4xl">Arrive in style in {location.city}</h2>

            <p className="mt-5 leading-relaxed text-white/75">{location.planning}</p>

            <Link
              href="/book"
              className="mt-8 inline-block bg-white px-8 py-4 text-sm font-medium uppercase tracking-widest text-primary transition hover:bg-stone-200"
            >
              Request a quote
            </Link>
          </div>
        </Section>
      </div>

      {/* Internal location links */}
      {nearby.length > 0 && (
        <Section>
          <h2 className="mb-5 text-xl font-light text-primary-dark">Nearby locations</h2>

          <div className="flex flex-wrap gap-3">
            {nearby.map((city) => (
              <Link
                key={city.slug}
                href={city.href}
                className="border border-stone-200 px-4 py-2 text-sm text-slate-600 transition hover:border-primary hover:text-primary"
              >
                {city.city}, CA
              </Link>
            ))}
          </div>
        </Section>
      )}
    </main>
  )
}
