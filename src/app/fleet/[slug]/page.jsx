import { notFound } from 'next/navigation'
import { UsersIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { cars } from '../../data/vehicles.js'
import ArrowLink from '@/app/components/ArrowLink.jsx'
import Divider from '@/app/components/Divider.jsx'
import Carousel from '@/app/components/Carousel.jsx'
import ShowMore from '@/app/components/ShowMore.jsx'
import {
  Section,
  SectionLabel,
  SectionText,
} from '@/app/components/Section'

import { createMetadata } from '@/app/utils/metadata'

export async function generateMetadata({ params }) {
  const { slug } = await params

  return createMetadata('fleet', slug)
}

export default async function VehiclePage({ params }) {
  const { slug } = await params

  if (!Object.hasOwn(cars, slug)) {
    notFound()
  }

  const car = cars[slug]

  return (
    <main>
      <Section>
        {/* Vehicle heading */}
        <div className="text-center md:text-left">
          <h1 className="font-serif text-4xl text-primary-dark lg:text-6xl">{car.model}</h1>

          <SectionText>
            <ShowMore className="mt-4 font-serif text-base italic md:text-lg" previewHeight={undefined}>
              {car.description}
            </ShowMore>
          </SectionText>
        </div>

        {/* Vehicle information */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 md:mt-8 md:grid-cols-2">
          {/* Carousel */}
          <div className="min-w-0">
            <Carousel images={[car.thumbnailImage, ...(car.images ?? [])]} alt={car.model} />
          </div>

          {/* Booking card */}
          <div className="min-w-0 border border-slate-300 bg-white p-5 sm:p-6 lg:p-8">
            <SectionLabel>Your ride</SectionLabel>

            <Divider className="my-4 md:my-5" />

            <h2 className="font-serif text-2xl italic text-primary-dark md:text-3xl">Room for your occasion.</h2>

            <p className="mt-4 flex items-center gap-3 text-primary-dark md:mt-6">
              <UsersIcon className="size-6 shrink-0" />
              Recommended for {car.passengers} guests
            </p>

            <SectionText>
              <p className="mt-4 md:mt-6">Choose your occasion and send us your trip details to request a quote.</p>
            </SectionText>

            <ArrowLink href={`/book?vehicle=${slug}`} className="mt-6 w-full md:mt-8">
              Book this vehicle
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
