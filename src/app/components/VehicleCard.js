import Image from 'next/image'
import Link from 'next/link'
import { ArrowRightIcon, UsersIcon } from '@heroicons/react/24/outline'

export default function VehicleCard({ slug, car, priority = false }) {
  if (!car.inService) return null

  return (
    <Link
      href={`/fleet/${slug}`}
      className="group block h-full w-full min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      {/* Vehicle image */}
      <div className="relative aspect-[2/1] overflow-hidden rounded-lg bg-slate-100">
        <Image
          src={car.thumbnailImage}
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 624px"
          loading={priority ? 'eager' : 'lazy'}
          draggable={false}
          className="object-contain p-[5%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
        />
      </div>

      {/* Vehicle information */}
      <div className="flex items-center justify-between gap-4 py-5">
        <div>
          <h2 className="font-serif text-2xl leading-tight tracking-tight text-primary-dark group-hover:text-primary lg:text-3xl">
            {car.model}
          </h2>

          <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
            <UsersIcon
              aria-hidden="true"
              className="size-5 shrink-0 text-primary"
            />
            {car.passengers} passengers
          </p>
        </div>

        {/* Arrow */}
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/25 text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white"
        >
          <ArrowRightIcon className="size-5" />
        </span>
      </div>
    </Link>
  )
}
