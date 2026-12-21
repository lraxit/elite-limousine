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
      className="fixed bottom-3 left-1/2 z-50 grid w-[95%] max-w-7xl
                 -translate-x-1/2 grid-cols-2 gap-2 rounded-xl
                 bg-white p-2 shadow-xl
                 lg:bottom-4 lg:w-4/5 lg:grid-cols-4 lg:gap-3 lg:p-4"
    >
      <div className="hidden items-center gap-3 border border-slate-500 p-4 lg:flex">
        <MapPinIcon className="size-6 shrink-0 text-primary" />

        <PickupLocation
          name="pickup"
          placeholder="Pickup location"
          required={false}
        />
      </div>

      <div className="hidden items-center gap-3 border border-slate-500 p-4 lg:flex">
        <CalendarDaysIcon className="size-6 shrink-0 text-primary" />

        <input
          type="date"
          name="date"
          aria-label="Pickup date"
          className="w-full outline-none"
        />
      </div>

      <div className="flex min-w-0 items-center gap-2 border border-slate-500 p-3 lg:gap-3 lg:p-4">
        <GiftIcon className="size-5 shrink-0 text-primary lg:size-6" />

        <select
          name="package"
          aria-label="Select package"
          defaultValue=""
          className="w-full min-w-0 cursor-pointer bg-transparent text-sm outline-none lg:text-base"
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
                   gap-2 bg-primary px-3 py-3 text-xs uppercase
                   tracking-wide text-white transition-colors
                   hover:bg-primary-dark
                   lg:gap-6 lg:px-5 lg:text-sm lg:tracking-widest"
      >
        FREE QUOTE
        <ArrowRightIcon className="size-4 shrink-0 lg:size-5" />
      </button>
    </form>
  )
}
