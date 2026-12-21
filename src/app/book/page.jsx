import BookingForm from '@/app/components/booking/BookingForm.jsx'

export default function BookPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <BookingForm />
    </main>
  )
}

export const metadata = {
  alternates: {
    canonical: 'https://www.elimoinc.com/book',
  },
}
