import { cars } from '@/app/data/vehicles.js'
import { createMetadata } from '@/app/utils/metadata.js'
import FleetShowroom from './FleetShowroom'

export const metadata = createMetadata('fleet')

export default function FleetPage() {
  const vehicles = Object.entries(cars)
    .filter(([, car]) => car.inService)
    .map(([slug, { model, passengers, thumbnailImage }]) => ({
      slug, model, passengers, thumbnailImage,
    }))

  if (!vehicles.length) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-24 text-center text-primary-dark">
        <h1 className="font-serif text-5xl">Our fleet</h1>
        <p className="mt-5">No limousines are currently in service.</p>
        <a className="mt-4 inline-block text-primary underline" href="/about#contact">Contact us</a>
      </main>
    )
  }

  return (
    <main>
      <FleetShowroom vehicles={vehicles} />
    </main>
  )
}
