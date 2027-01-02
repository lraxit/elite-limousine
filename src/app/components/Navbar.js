'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRightIcon, Bars3Icon, ChevronRightIcon, PhoneIcon, XMarkIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigation = [
  { title: 'Home', href: '/' },
  { title: 'Our Fleet', href: '/fleet' },
  { title: 'Packages', href: '/packages' },
  { title: 'About', href: '/about' },
]

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'

function currentPage(pathname, href) {
  if (pathname === href) return 'page'
  if (href !== '/' && pathname.startsWith(`${href}/`)) return 'location'
}

function MobileMenu({ pathname }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return

    const desktop = window.matchMedia('(min-width: 80rem)')

    function close() {
      setOpen(false)
    }

    function closeOutside(event) {
      if (!menu.current?.contains(event.target)) close()
    }

    function handleEscape(event) {
      if (event.key !== 'Escape') return
      close()
      toggle.current?.focus()
    }

    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <div ref={menu} className="mr-2 xl:hidden">
      <button
        ref={toggle}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-controls="mobile-menu"
        aria-expanded={open}
        onClick={() => setOpen(value => !value)}
        className={`flex min-h-11 w-full max-w-32 cursor-pointer items-center justify-center gap-1.5 rounded-md text-primary-dark hover:text-primary sm:gap-2 ${focusRing}`}
      >
        {open ? <XMarkIcon className="size-6" /> : <Bars3Icon className="size-6" />}
        <span className="hidden text-[13px] font-medium min-[20rem]:inline sm:text-sm">{open ? 'Close' : 'Menu'}</span>
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain border-b border-slate-200 bg-stone-50 px-5 pt-6 pb-3 shadow-xl shadow-primary-dark/10 sm:pt-10"
      >
        <div className="mx-auto max-w-lg">
          {navigation.map(({ title, href }) => {
            const current = currentPage(pathname, href)

            return (
              <Link
                key={href}
                href={href}
                aria-current={current}
                onClick={() => setOpen(false)}
                className={`flex min-h-14 items-center justify-between border-b border-slate-200 px-1 text-base hover:text-primary ${focusRing}
                  ${current ? 'font-semibold text-primary' : 'font-medium text-primary-dark'}`}
              >
                {title}
                {current ? (
                  <span aria-hidden="true" className="h-0.5 w-5 bg-primary" />
                ) : (
                  <ChevronRightIcon className="size-4 text-slate-500" />
                )}
              </Link>
            )
          })}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 px-1">
            <a
              href="tel:+15308935466"
              onClick={() => setOpen(false)}
              className={`flex min-h-12 items-center gap-2 text-sm font-semibold text-primary ${focusRing}`}
            >
              <PhoneIcon className="size-4" />
              530-893-5466
            </a>
            <Link
              href="/privacy"
              onClick={() => setOpen(false)}
              aria-current={currentPage(pathname, '/privacy')}
              className={`flex min-h-12 items-center text-xs text-slate-600 hover:underline ${focusRing}`}
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const pathname = usePathname()

  function renderLink({ title, href }) {
    const current = currentPage(pathname, href)

    return (
      <Link
        key={href}
        href={href}
        aria-current={current}
        className={`group relative py-3.5 text-xs font-medium tracking-widest whitespace-nowrap uppercase ${focusRing}
          ${current ? 'text-primary' : 'text-primary-dark hover:text-primary'}`}
      >
        {title}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-1 h-px bg-primary motion-safe:transition-transform motion-safe:duration-200
            ${current ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
        />
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-50 bg-stone-50 shadow-md shadow-primary-dark/10">
      <div className="grid items-center bg-primary-dark px-2 py-2 text-xs text-slate-200 xl:grid-cols-[1fr_auto_1fr] xl:px-6">
        <span className="hidden tracking-widest xl:block">TCP 10882</span>
        <p className="flex flex-wrap items-center justify-center gap-x-2 text-center text-[9px] tracking-wider uppercase min-[23.4375rem]:text-[10px] sm:text-xs sm:tracking-widest">
          <span>Exceptional service • Every occasion</span>
          <span className="border-l border-slate-500 pl-2 whitespace-nowrap text-slate-300 xl:hidden">TCP 10882</span>
        </p>
        <Link
          href="/privacy"
          aria-current={currentPage(pathname, '/privacy')}
          className="hidden justify-self-end hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 xl:block"
        >
          Privacy Policy
        </Link>
      </div>

      <nav aria-label="Main navigation" className="relative">
        {/* Equal side columns keep the logo centered regardless of the button widths. */}
        <div className="mx-auto grid h-16 max-w-[1536px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-3 sm:px-6 xl:h-20 xl:gap-12 xl:px-12">
          <MobileMenu key={pathname} pathname={pathname} />

          <div className="hidden items-center justify-end gap-12 xl:flex">
            {navigation.slice(0, 3).map(renderLink)}
          </div>

          <div className="pointer-events-none relative z-10 h-full w-[38vw] max-w-[176px] sm:w-[208px] sm:max-w-none xl:w-[352px]">
            <div className="absolute inset-x-0 top-0 flex h-20 items-center sm:h-24 xl:h-40">
              <div className="group relative w-full rounded-full has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2">
                <Image
                  src="/images/logo.png"
                  alt="Elite Limousine"
                  width={1860}
                  height={846}
                  sizes="(min-width: 1280px) 352px, (min-width: 640px) 208px, (min-width: 464px) 176px, 38vw"
                  loading="eager"
                  className="h-auto w-full drop-shadow-md motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:scale-105"
                />
                {/* Match the original oval so the transparent corners stay click-through. */}
                <Link
                  href="/"
                  aria-label="Elite Limousine home"
                  className="pointer-events-auto absolute inset-0 focus:outline-none"
                  style={{ clipPath: 'ellipse(50% 41.37% at 50% 48%)' }}
                />
              </div>
            </div>
          </div>

          {/* Adapt to the space beside the logo, keeping the full label on small phones. */}
          <div className="@container ml-2 flex items-center justify-end gap-12 xl:ml-0 xl:justify-start">
            <div className="hidden xl:flex">{navigation.slice(3).map(renderLink)}</div>
            <Link
              href="/book"
              aria-current={currentPage(pathname, '/book')}
              className={`group inline-flex min-h-11 w-full max-w-32 shrink-0 items-center justify-center gap-1 rounded-md bg-primary bg-linear-to-b from-[#10348d] to-primary text-center text-xs leading-tight font-semibold text-white
                shadow-sm shadow-primary-dark/20 ring-1 ring-primary-dark/10 ring-inset hover:brightness-110 active:brightness-90
                motion-safe:transition motion-safe:duration-150 motion-safe:active:scale-[0.98] ${focusRing}
                @min-[5.5rem]:max-xl:text-[13px] @min-[7.5rem]:max-xl:gap-2 @min-[7.5rem]:max-xl:text-sm
                xl:min-h-12 xl:w-auto xl:max-w-none xl:gap-4 xl:px-6 xl:font-medium xl:tracking-widest xl:uppercase`}
            >
              <span>Free Quote</span>
              <ArrowRightIcon
                strokeWidth={2}
                className="hidden size-4 shrink-0 @min-[6.75rem]:block motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 xl:size-5"
              />
            </Link>
          </div>
        </div>

        <div aria-hidden="true" className="h-1 bg-linear-to-r from-primary via-slate-300 to-primary" />
      </nav>
    </header>
  )
}
