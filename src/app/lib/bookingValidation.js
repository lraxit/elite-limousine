export const addressFormatMessage =
  'Enter a street address, airport, or named venue with its city or ZIP code.'

const letters = /\p{L}/u

const streetType =
  /\b(?:street|st|avenue|ave|road|rd|drive|dr|boulevard|blvd|lane|ln|court|ct|way|place|pl|circle|cir|highway|hwy|route|parkway|pkwy|trail|trl|terrace|ter|esplanade|freeway|fwy|point|pt|loop)\b/i

const airportType =
  /\b(?:airport|airfield|airstrip|aerodrome)\b/i

const region =
  /^(?:[a-z]{2}(?:\s+\d{5}(?:-\d{4})?)?|california|nevada|oregon|united states(?: of america)?|usa|\d{5}(?:-\d{4})?|.+ county)$/i

const generic =
  /^(?:address|street|road|airport|hotel|venue|city|test|testing|unknown|none|n\/?a|hello|asdf\w*)$/i

export function isValidAddress(value) {
  if (typeof value !== 'string') return false

  const text = value.trim().replace(/\s+/g, ' ')

  if (text.length < 5 || text.length > 250) return false
  if (!letters.test(text)) return false
  if (generic.test(text)) return false
  if (/https?:\/\/|www\.|\S+@\S+\.\S+/i.test(text)) return false

  const parts = text
    .split(',')
    .map(part => part.trim())
    .filter(Boolean)

  // Numbered street addresses and rural roads
  const streetNumber = /^\d+[a-z]?(?:[-/]\d+[a-z]?)?\s+/i

  if (
    parts.some(part => {
      if (!streetNumber.test(part)) return false

      const street = part.replace(streetNumber, '')

      return /\p{L}{2,}/u.test(street) && !generic.test(street)
    })
  ) {
    return true
  }

  // Named airports
  if (
    airportType.test(text) &&
    /\p{L}{2,}/u.test(text.replace(airportType, '').trim())
  ) {
    return true
  }

  // Street intersections
  const crossing = parts[0]?.split(
    /\s*(?:&|\s+and\s+|\s+at\s+|\s+@\s+)\s*/i,
  )

  if (
    crossing?.length === 2 &&
    crossing.every(side => letters.test(side) && !generic.test(side)) &&
    crossing.some(side => streetType.test(side))
  ) {
    return true
  }

  // Named locations with a city or ZIP code
  if (parts.length >= 2) {
    const [name, city] = parts

    const hasZip = /\b\d{5}(?:-\d{4})?\b/.test(
      parts.slice(1).join(', '),
    )

    const hasPlaceName = /\p{L}{2,}\s+\p{L}{2,}/u.test(name)

    if (hasZip && hasPlaceName && !generic.test(name)) {
      return true
    }

    return (
      letters.test(name) &&
      letters.test(city) &&
      !generic.test(name) &&
      !generic.test(city) &&
      !region.test(name) &&
      !region.test(city) &&
      name.toLowerCase() !== city.toLowerCase()
    )
  }

  return false
}
