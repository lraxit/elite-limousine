import { connection } from 'next/server'
import BookingForm from '@/app/components/booking/BookingForm.jsx'
import { createMetadata } from '@/app/utils/metadata'

export const metadata = createMetadata('book')

export default async function BookPage() {
  await connection()

  return (
    <main>
      <BookingForm />
    </main>
  )
}
