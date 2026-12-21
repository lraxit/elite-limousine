'use client'

import { useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import ArrowLink from './ArrowLink'

const navigationButtons = [
  { title: 'Home', href: '/' },
  { title: 'Our Fleet', href: '/fleet' },
  { title: 'Packages', href: '/packages' },
  { title: 'About', href: '/about' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  function renderButton({ title, href }) {
    const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={active ? 'page' : undefined}
        className={`group relative py-3.5 xl:py-3 text-xs font-medium uppercase tracking-widest
          ${active ? 'text-primary' : 'text-slate-900 hover:text-primary'}`}
      >
        {title}
        <span
          className={`absolute inset-x-0 bottom-1 h-px bg-primary transition-transform duration-100
            ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
        />
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="grid items-center bg-primary-dark px-2 py-2 xl:grid-cols-[1fr_auto_1fr] xl:px-6">
        <div className="hidden xl:block" />

        <p className="text-center text-[10px] uppercase tracking-widest text-slate-200 sm:text-xs">
          Exceptional service • Every occasion
        </p>

        <Link
          href="/privacy"
          className="hidden justify-self-end text-xs text-slate-300 hover:underline xl:block"
        >
          Privacy Policy
        </Link>
      </div>

      <nav
        aria-label="Main navigation"
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
        }}
        className="bg-stone-50/95 shadow-md backdrop-blur-xl"
      >
        {/* Mobile navigation */}
        <div className="relative flex h-16 items-center justify-between px-3 sm:px-6 xl:hidden">
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="relative z-20 flex size-12 cursor-pointer
                       items-center justify-center text-primary-dark"
          >
            {open ? (
              <XMarkIcon className="pointer-events-none size-8" />
            ) : (
              <Bars3Icon className="pointer-events-none size-8" />
            )}
          </button>

          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-label="Elite Limousine home"
            className="absolute left-1/2 top-0 z-10 flex h-full
                       w-[28vw] max-w-48 -translate-x-1/2
                       items-center justify-center"
          >
            <img
              src="/images/logo.png"
              alt="Elite Limousine"
              className="h-24 w-full translate-y-5 scale-125 object-contain drop-shadow-lg
                         [clip-path:ellipse(52%_41%_at_50%_48%)]"
            />
          </Link>

          <Link
            href="/book"
            onClick={() => setOpen(false)}
            className="relative z-20 flex min-h-12 w-[31vw] min-w-24
                       max-w-40 items-center justify-center whitespace-nowrap
                       bg-primary px-3 text-xs font-medium uppercase
                       tracking-wide text-white transition-colors
                       hover:bg-primary-dark sm:text-sm"
          >
            FREE QUOTE
          </Link>
        </div>

        {/* Desktop navigation */}
        <div
          className="mx-auto hidden h-20 max-w-screen-2xl
                     grid-cols-[1fr_auto_1fr] items-center
                     gap-6 px-12 xl:grid"
        >
          <div className="flex items-center justify-end gap-12 pr-12">
            {navigationButtons.slice(0, 3).map(renderButton)}
          </div>

          <div className="relative h-full w-72">
            <Link
              href="/"
              aria-label="Elite Limousine home"
              className="absolute inset-x-0 top-0 flex justify-center"
            >
              <img
                src="/images/logo.png"
                alt="Elite Limousine"
                className="h-40 w-auto max-w-none shrink-0 object-contain
                           drop-shadow-lg transition-transform duration-100
                           hover:scale-105
                           [clip-path:ellipse(52%_41%_at_50%_48%)]"
              />
            </Link>
          </div>

          <div className="flex items-center gap-12 pl-12">
            {navigationButtons.slice(3).map(renderButton)}

            <ArrowLink href="/book" className="px-6 py-3 text-xs">
              FREE QUOTE
            </ArrowLink>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`${open ? 'flex' : 'hidden'} relative z-20
                      max-h-[60dvh] flex-col items-center
                      overflow-y-auto pb-3 pt-4 xl:hidden`}
        >
          {navigationButtons.map(renderButton)}
          {renderButton({ title: 'Privacy Policy', href: '/privacy' })}
        </div>

        <div className="h-1 bg-linear-to-r from-primary via-slate-300 to-primary" />
      </nav>
    </header>
  )
}
