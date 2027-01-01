import { cars } from '@/app/data/vehicles'
import { packages } from '@/app/data/packages'
import { locations } from '@/app/data/locations'

const domain = 'https://www.elimoinc.com'

export default function sitemap() {
  const routes = [
    '',
    '/fleet',
    '/packages',
    '/about',
    '/book',

    ...Object.keys(cars)
      .filter((slug) => cars[slug].inService)
      .map((slug) => `/fleet/${slug}`),

    ...Object.keys(packages).map((slug) => `/packages/${slug}`),

    ...Object.values(locations).map((location) => location.href),
  ]

  return routes.map(route => ({
    url: `${domain}${route}`,
  }))
}
