// Booking dates are based on Pacific time, not the customer's browser timezone.
export function localNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)

  const { year, month, day, hour, minute } = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  )

  return `${year}-${month}-${day}T${hour}:${minute}`
}

export function maxBookingDate(now = new Date()) {
  const date = new Date(localNow(now).slice(0, 10) + 'T00:00:00Z')
  const month = date.getUTCMonth()
  date.setUTCFullYear(date.getUTCFullYear() + 1)

  // February 29 becomes February 28 in a non-leap year.
  if (date.getUTCMonth() !== month) date.setUTCDate(0)

  return date.toISOString().slice(0, 10)
}
