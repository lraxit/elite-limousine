'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import {
  MapPinIcon,
  CalendarDaysIcon,
  GiftIcon,
  ArrowRightIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'

import { packages } from '@/app/data/packages'
import PickupLocation from './booking/PickupLocation'

export default function QuickBooking() {
  const pathname = usePathname()
  const router = useRouter()
  const [closed, setClosed] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)

    const booking = {
      pickup: form.get('pickup') || '',
      pickupLatitude: form.get('pickupLatitude') || '',
      pickupLongitude: form.get('pickupLongitude') || '',
      pickupPlaceId: form.get('pickupPlaceId') || '',
      pickupUnit: form.get('pickupUnit') || '',
      date: form.get('date') || '',
      package: form.get('package') || '',
    }

    try {
      sessionStorage.setItem('quickBooking', JSON.stringify(booking))
      router.push('/book?quick=1')
    } catch {
      router.push('/book')
    }
  }

  if (pathname === '/book' || closed) {
    return null
  }

  return (
    <form
      onSubmit={handleSubmit}
      method="POST"
      action="/book"
      className="fixed bottom-3 left-1/2 z-50 grid w-[95%] max-w-7xl
                 -translate-x-1/2 grid-cols-2 gap-2 rounded-xl
                 bg-white p-2 shadow-xl
                 lg:bottom-4 lg:w-4/5 lg:grid-cols-4 lg:gap-3 lg:p-4"
    >
      {/* Close button */}
      <button
        type="button"
        aria-label="Close quick booking"
        onClick={() => setClosed(true)}
        className="absolute -top-8 right-0 z-10 grid size-7
                   cursor-pointer place-items-center rounded-full
                   border border-slate-200 bg-white text-primary-dark
                   shadow-md hover:bg-primary hover:text-white
                   lg:-right-3 lg:-top-3 lg:size-8"
      >
        <XMarkIcon className="size-4 lg:size-5" />
      </button>

      {/* Pickup location */}
      <div className="hidden items-center gap-3 border border-slate-500 p-4 lg:flex">
        <MapPinIcon className="size-6 shrink-0 text-primary" />

        <PickupLocation
          name="pickup"
          placeholder="Pickup location"
          required={false}
        />
      </div>

      {/* Pickup date */}
      <div className="hidden items-center gap-3 border border-slate-500 p-4 lg:flex">
        <CalendarDaysIcon className="size-6 shrink-0 text-primary" />

        <input
          type="date"
          name="date"
          aria-label="Pickup date"
          className="w-full outline-none"
        />
      </div>

      {/* Package selection */}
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

      {/* Submit */}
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
