import { notFound } from 'next/navigation'
import { TruckIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { packages } from '../../data/packages'
import ArrowLink from '@/app/components/ArrowLink.jsx'
import Divider from '@/app/components/Divider.jsx'
import Carousel from '@/app/components/Carousel.jsx'
import ShowMore from '@/app/components/ShowMore.jsx'
import { Section, SectionLabel, SectionText } from '@/app/components/Section'

import { createMetadata } from '@/app/utils/metadata'

export async function generateMetadata({ params }) {
  const { slug } = await params

  return createMetadata('packages', slug)
}

export function generateStaticParams() {
  return Object.keys(packages).map((slug) => ({ slug }))
}

export default async function PackagePage({ params }) {
  const { slug } = await params

  if (!Object.hasOwn(packages, slug)) {
    notFound()
  }

  const pkg = packages[slug]

  return (
    <main>
      <Section>
        {/* Package heading */}
        <div className="text-center md:text-left">
          <h1 className="font-serif text-4xl text-primary-dark lg:text-6xl">{pkg.title}</h1>

          <SectionText>
            <ShowMore className="mt-4 font-serif text-base italic md:text-lg" previewHeight={undefined}>
              {pkg.description}
            </ShowMore>
          </SectionText>
        </div>

        {/* Package information */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 md:mt-8 md:grid-cols-2">
          {/* Carousel */}
          <div className="min-w-0">
            <Carousel images={[pkg.thumbnailImage, ...(pkg.images ?? [])]} alt={pkg.title} />
          </div>

          {/* Booking card */}
          <div className="min-w-0 border border-slate-300 bg-white p-5 sm:p-6 lg:p-8">
            <SectionLabel>Your occasion</SectionLabel>

            <Divider className="my-4 md:my-5" />

            <h2 className="font-serif text-2xl italic text-primary-dark md:text-3xl">Make it memorable.</h2>

            <p className="mt-4 flex items-center gap-3 text-primary-dark md:mt-6">
              <TruckIcon className="size-6 shrink-0" />
              Choose a vehicle from our fleet
            </p>

            <SectionText>
              <p className="mt-4 md:mt-6">
                Choose your vehicle and send us your trip details to request a personalized quote.
              </p>
            </SectionText>

            <ArrowLink href={`/book?package=${slug}`} className="mt-6 w-full md:mt-8">
              Book this package
            </ArrowLink>

            <p className="mt-4 text-center text-sm text-primary-dark">
              Have a question?{' '}
              <Link href="/about#contact" className="underline hover:text-primary">
                Contact Us
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </main>
  )
}
