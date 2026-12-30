import Image from 'next/image'
import Divider from './Divider'
import ArrowLink from './ArrowLink.jsx'
import { Section, SectionText } from '@/app/components/Section'

export default function Hero() {
  return (
    <div className="relative flex flex-col-reverse overflow-hidden rounded-2xl border-4 border-primary bg-stone-50 md:block">

      {/* Image */}
      <div className="relative aspect-video w-full md:absolute md:inset-0 md:aspect-auto">
        <Image
          src="/images/newhero.png"
          alt="Elite Limousine luxury transportation"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center md:object-right"
        />

        {/* Gradient */}
        <div
          className="
            absolute inset-0
            bg-linear-to-b from-stone-50 via-stone-50/20 to-transparent
            md:bg-linear-to-r md:from-stone-50 md:via-stone-50/60 md:to-transparent
          "
        />
      </div>

      {/* Text */}
      <Section className="relative flex flex-col items-center justify-center pt-10 pb-2 text-center md:min-h-140 md:items-start md:py-12 md:text-left lg:min-h-160">
        <h1 className="font-serif text-6xl leading-none text-primary-dark sm:text-7xl md:text-8xl lg:text-9xl">
          Arrive in
          <span className="block italic text-primary">
            Style
          </span>
        </h1>

        <Divider w="15%" className="my-5 md:my-8" />

        <SectionText>
          <p className="mb-6 font-serif text-xl italic text-slate-900 md:mb-10 md:text-2xl lg:text-4xl">
            with Elite's Luxury Transportation
          </p>
        </SectionText>

        <ArrowLink href="/fleet">
          Browse Fleet
        </ArrowLink>
      </Section>

    </div>
  )
}
