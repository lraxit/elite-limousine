'use client'

import { usePathname } from 'next/navigation'
import { MapPinIcon, CalendarDaysIcon, GiftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

import { packages } from '@/app/data/packages'
import PickupLocation from './booking/PickupLocation'

export default function QuickBooking() {
  const pathname = usePathname()

  if (pathname === '/book') {
    return null
  }

  return (
    <form
      action="/book"
      method="GET"
      className="fixed bottom-4 left-1/2 z-50 grid w-4/5
                 max-w-7xl -translate-x-1/2 grid-cols-4 gap-3
                 rounded-xl bg-white p-4 shadow-xl"
    >
      <div className="flex items-center gap-3 border border-slate-500 p-4">
        <MapPinIcon className="size-6 shrink-0 text-primary" />

        <PickupLocation name="pickup" placeholder="Pickup location" required={false} />
      </div>

      <div className="flex items-center gap-3 border border-slate-500 p-4">
        <CalendarDaysIcon className="size-6 shrink-0 text-primary" />

        <input type="date" name="date" aria-label="Pickup date" className="w-full outline-none" />
      </div>

      <div className="flex items-center gap-3 border border-slate-500 p-4">
        <GiftIcon className="size-6 shrink-0 text-primary" />

        <select
          name="package"
          aria-label="Select package"
          defaultValue=""
          className="w-full min-w-0 cursor-pointer bg-transparent outline-none"
        >
          <option value="">Select package</option>

          {Object.entries(packages).map(([slug, pkg]) => (
            <option key={slug} value={slug}>
              {pkg.title}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="flex cursor-pointer items-center justify-between
                   gap-6 bg-primary px-5 text-sm uppercase
                   tracking-widest text-white transition-colors
                   hover:bg-primary-dark"
      >
        FREE QUOTE
        <ArrowRightIcon className="size-5 shrink-0" />
      </button>
    </form>
  )
}
