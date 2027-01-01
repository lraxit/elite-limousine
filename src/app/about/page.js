import Link from 'next/link'
import ArrowLink from '../components/ArrowLink'

import {
  Section,
  SectionLabel,
  SectionHeading,
  SectionText,
  SectionTitle,
} from '@/app/components/Section'

import { locations } from '@/app/data/locations'
import { createMetadata } from '@/app/utils/metadata.js'

export const metadata = createMetadata('about')

export default function About() {
  return (
    <main className="bg-stone-50 pb-40 text-primary-dark">
      {/* Introduction */}
      <Section className="pt-24">
        <div className="mb-10 border-b border-slate-300 pb-4 text-center">
          <p className="text-xs tracking-wide text-slate-500">
            Website developed & maintained by Connor Dennhardt
          </p>
        </div>

        <SectionLabel>About Elite Limousine</SectionLabel>

        <SectionTitle
          title="Every occasion."
          subtitle="Made exceptional."
        >
          Professional drivers, a diverse fleet, and personal attention
          from pickup to arrival. We work to make your next occasion
          your best occasion.
        </SectionTitle>
      </Section>

      {/* Elite Experience */}
      <Section columns className="border-t border-slate-300">
        <div className="text-center md:text-left">
          <SectionLabel>The Elite Experience</SectionLabel>

          <SectionHeading
            title="Service that goes"
            subtitle="the extra mile."
          />

          <ArrowLink
            href="/fleet"
            className="my-8 w-fit shrink-0 justify-center"
          >
            Browse All Vehicles
          </ArrowLink>
        </div>

        <SectionText>
          <p>
            Our professional, courteous, and well-trained staff and
            drivers are dedicated to meeting and exceeding your
            expectations. Whatever the occasion, we want you to feel
            taken care of throughout your experience.
          </p>

          <p>
            We offer VIP service to every client, with a wide selection
            of vehicles and a focus on comfort, customer service, and
            satisfaction.
          </p>

          <p>
            From a special evening out to a group celebration, our
            Standard, Elegant, and Celebration packages offer options
            for a range of occasions and budgets.
          </p>
        </SectionText>
      </Section>

      {/* Airport & Cruise Transportation */}
      <div className="bg-primary-dark text-white">
        <Section columns>
          <div>
            <SectionLabel dark>
              Airports & Cruise Transfers
            </SectionLabel>

            <SectionHeading
              title="Your trip starts"
              subtitle="at your door."
              dark
            />
          </div>

          <SectionText dark>
            <p>
              We provide 24-hour private airport transportation with
              luxury SUVs and limousines. Our service includes major
              airports throughout Northern California and nearby
              regions, including Sacramento, San Francisco, Oakland,
              San Jose, and Reno.
            </p>

            <p>
              Departing on a cruise? We also offer 24-hour transportation
              to ports in the San Francisco and Oakland Bay Area.
              Let us handle the driving.
            </p>
          </SectionText>
        </Section>
      </div>

      {/* Service Areas */}
      <Section>
        <div className="grid items-end gap-8 md:grid-cols-2 md:gap-16">
          <div>
            <SectionLabel>Our Service Area</SectionLabel>

            <SectionHeading
              title="Across Northern California."
              subtitle="Wherever you’re headed."
            />
          </div>

          <SectionText>
            <p>
              From Sacramento to the Oregon border, and from Reno and
              Tahoe to the Pacific Coast, we serve communities
              throughout the region. Explore limousine services,
              transportation options, and packages available in
              your area.
            </p>
          </SectionText>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-300 pt-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Object.values(locations)
            .filter(location => location.listedOnAbout)
            .sort((a, b) => a.city.localeCompare(b.city))
            .map(location => (
              <Link
                key={location.slug}
                href={location.href}
                className="w-fit text-sm text-slate-600 transition-colors hover:text-primary hover:underline"
              >
                {location.city}
              </Link>
            ))}
        </div>
      </Section>

      {/* Booking & Contact */}
      <section
        id="contact"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 md:px-12"
      >
        <div className="flex flex-col items-center justify-between gap-12 border-t border-slate-300 pt-12 md:flex-row">
          <div className="text-center md:text-left">
            <h2 className="font-serif text-4xl">
              Treat your sweet with Elite.
            </h2>

            <p className="mt-3 text-slate-600">
              Plan your next occasion with us. Call{' '}
              <a
                href="tel:5308935466"
                className="font-medium text-primary hover:underline"
              >
                530-893-LIMO (5466)
              </a>
              .
            </p>
          </div>

          <ArrowLink href="/book" className="shrink-0">
            Book Your Ride
          </ArrowLink>
        </div>
      </section>
    </main>
  )
}
