import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import QuickBooking from './components/QuickBooking'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const domain = 'https://www.elimoinc.com'

import { createMetadata } from '@/app/utils/metadata.js'

export const metadata = createMetadata('home')

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Analytics />
        <SpeedInsights />
        <QuickBooking />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
