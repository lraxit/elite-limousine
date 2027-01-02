'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { preload } from 'react-dom'
import Image, { getImageProps } from 'next/image'
import Link from 'next/link'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, UsersIcon } from '@heroicons/react/24/outline'
import { animate } from 'motion/mini'

/** @type {[number, number, number, number]} */
const ease = [0.2, 0.75, 0.2, 1]
const vehicleSizes = '(max-width: 759px) 100vw, (max-width: 1440px) 58vw, 840px'
const number = value => String(value).padStart(2, '0')
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Leave models such as party buses intact. Only style a trailing "Limousine" separately.
function modelName(model) {
  return model.replace(/\s+limousine$/i, '')
}

// Animate only the incoming elements. Cancel unfinished work on rapid switches.
function useReveal(root, index, direction, initial) {
  useLayoutEffect(() => {
    if (initial || reduced()) return
    const animations = []
    function reveal(part, from, duration, delay = 0) {
      const element = root.current.querySelector(`[data-reveal="${part}"]`)
      if (!element) return
      animations.push(animate(element, {
        opacity: [0, 1],
        transform: [from, 'none'],
      }, { duration, delay, ease }))
    }

    const mobile = window.matchMedia('(max-width: 759px)').matches
    reveal('car', `translateX(${direction * (mobile ? 32 : 14)}%) scale(.97)`, mobile ? 0.4 : 0.72)
    reveal('model', 'translateY(70%)', .54, .03)
    reveal('type', 'translateY(65%)', .54, .09)
    reveal('seats', 'translateY(10px)', .42, .15)
    reveal('number', `translateY(${direction * 80}%)`, .42)

    return () => animations.forEach(animation => animation.cancel())
  }, [root, index, direction, initial])
}

export default function FleetShowroom({ vehicles }) {
  const root = useRef(null)
  const drag = useRef(null)
  const activeLayer = useRef(null)
  const [slide, setSlide] = useState({ index: 0, previous: -1, direction: 1 })
  const [pending, setPending] = useState(null)
  const { index, previous, direction } = slide
  const car = vehicles[index]
  const count = vehicles.length
  const name = modelName(car.model)
  const type = car.model.slice(name.length).trim()

  preload('/images/fleet/lakeside.webp', { as: 'image', fetchPriority: 'high' })
  useReveal(root, index, direction, previous === -1)

  function select(next, step = Math.sign(next - index)) {
    const target = (next + count) % count
    // The previous image is still mounted, so it will not fire another load event.
    if (target === previous) {
      setSlide({ index: target, previous: index, direction: step })
      setPending(null)
      return
    }
    setPending(target === index ? null : { target, step })
  }

  function move(step) {
    select((pending?.target ?? index) + step, step)
  }

  // Wait for the requested image before changing the name, links and visible car.
  function show(target) {
    if (pending?.target !== target) return
    setSlide({ index: target, previous: index, direction: pending.step })
    setPending(null)
  }

  function handleKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || count < 2) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const step = event.key === 'ArrowRight' ? 1 : -1
    const option = event.target.closest('[aria-pressed]')
    if (!option) return move(step)

    const buttons = option.parentElement.children
    const target = (Array.from(buttons).indexOf(option) + step + count) % count
    buttons[target].focus()
    select(target, step)
  }

  // Only the visible vehicle follows the finger. A completed swipe keeps its
  // offset until the image is ready and React applies the outgoing transform.
  function settle(layer) {
    const from = layer.style.transform
    if (!from || from === 'none') return
    layer.style.transform = 'none'
    if (!reduced()) {
      layer.animate([{ transform: from }, { transform: 'none' }], {
        duration: 200,
        easing: 'cubic-bezier(.2,.75,.2,1)',
      })
    }
  }

  useLayoutEffect(() => {
    if (!pending && !drag.current && activeLayer.current) settle(activeLayer.current)
  }, [pending, index])

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0 || count < 2 || drag.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      time: event.timeStamp,
      width: event.currentTarget.clientWidth,
      axis: null,
      reduce: reduced(),
      mobile: window.matchMedia('(max-width: 759px)').matches,
      layer: activeLayer.current,
    }
  }

  function followDrag(event) {
    const start = drag.current
    if (!start || start.id !== event.pointerId || start.layer !== activeLayer.current) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y

    // Ignore tap jitter and lock the axis once, leaving vertical scroll to the browser.
    if (!start.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return
      start.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y'
      if (start.axis === 'x') {
        // Start fetching only the indicated car while the finger is still down.
        const target = ((pending?.target ?? index) + (dx < 0 ? 1 : -1) + count) % count
        if (target !== previous && target !== index) {
          const { props } = getImageProps({
            src: vehicles[target].thumbnailImage,
            alt: '',
            width: 1536,
            height: 1024,
            sizes: vehicleSizes,
          })
          preload(props.src, { as: 'image', imageSrcSet: props.srcSet, imageSizes: props.sizes })
        }
        start.layer.getAnimations().forEach((animation) => animation.cancel())
      }
    }
    if (start.axis !== 'x' || start.reduce) return

    const limit = start.mobile ? Math.min(150, start.width * 0.35) : Math.min(64, start.width * 0.1)
    const offset = limit * Math.tanh(dx / limit)
    start.layer.style.transform = `translateX(${offset}px)`
  }

  function endDrag(event) {
    const start = drag.current
    if (!start || start.id !== event.pointerId) return
    drag.current = null
    if (start.layer !== activeLayer.current) return

    const dx = event.clientX - start.x
    const distance = Math.abs(dx)
    const elapsed = Math.max(1, event.timeStamp - start.time)
    const horizontal = start.axis !== 'y' && distance > Math.abs(event.clientY - start.y)
    const threshold = Math.min(64, Math.max(32, start.width * 0.12))
    const flick = distance >= 20 && distance / elapsed >= 0.45

    if (event.type === 'pointerup' && horizontal && (distance >= threshold || flick)) {
      move(dx < 0 ? 1 : -1)
    } else if (start.axis === 'x') {
      settle(start.layer)
    }
  }

  return (
    <section
      ref={root}
      data-initial={previous === -1}
      aria-label="Our fleet"
      aria-roledescription={count > 1 ? 'carousel' : undefined}
      className="elite-fleet-showroom"
      onKeyDown={handleKey}
    >
      <style>{showroomCss}</style>
      <div className="elite-fleet-scene">
        <div
          aria-hidden="true"
          className="elite-fleet-scenery"
          style={{ transform: `translateX(${count > 1 ? 1.5 - (3 * index) / (count - 1) : 0}%)` }}
        />
        <div className="elite-fleet-layout">
          <div className="elite-fleet-intro">
            <h1 className="elite-fleet-label">Our fleet</h1>
            <div aria-live="polite" aria-atomic="true">
              <h2 className="elite-fleet-title">
                <span>
                  <span data-reveal="model">{name}</span>
                </span>
                {type && (
                  <em>
                    {' '}
                    <span data-reveal="type">{type}</span>
                  </em>
                )}
              </h2>
              <p className="elite-fleet-seats" data-reveal="seats">
                <UsersIcon aria-hidden="true" /> {car.passengers} passengers
              </p>
            </div>
          </div>

          <div
            className="elite-fleet-stage"
            data-swipe={count > 1}
            onPointerDown={startDrag}
            onPointerMove={followDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={endDrag}
          >
            {vehicles.map((vehicle, i) => {
              const active = i === index
              if (!active && i !== previous && i !== pending?.target) return null
              return (
                <div
                  key={vehicle.slug}
                  ref={active ? activeLayer : null}
                  className="elite-fleet-layer"
                  aria-hidden={!active}
                  style={{
                    transform: active
                      ? 'none'
                      : `translateX(calc(${-direction} * var(--fleet-travel, 10%))) scale(.97)`,
                  }}
                >
                  <div
                    className="elite-fleet-vehicle"
                    style={{ position: 'absolute' }}
                    data-vehicle={vehicle.slug}
                    data-reveal={active ? 'car' : undefined}
                  >
                    <span className="elite-fleet-shadow" aria-hidden="true" />
                    <Image
                      width={1536}
                      height={1024}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                      src={vehicle.thumbnailImage}
                      alt={vehicle.model}
                      sizes={vehicleSizes}
                      loading="eager"
                      fetchPriority="high"
                      draggable={false}
                      onLoad={() => show(i)}
                      onError={() => show(i)}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="elite-fleet-actions">
            <Link prefetch={false} href={`/fleet/${car.slug}`} className="elite-fleet-details">
              View vehicle <ArrowRightIcon aria-hidden="true" />
            </Link>
            <Link prefetch={false} href={`/book?vehicle=${car.slug}`} className="elite-fleet-quote">
              Get a quote <ArrowUpRightIcon aria-hidden="true" />
            </Link>
          </div>

          {count > 1 && (
            <div className="elite-fleet-controls">
              <button type="button" aria-label="Previous vehicle" onClick={() => move(-1)}>
                <ArrowLeftIcon aria-hidden="true" />
              </button>
              <div className="elite-fleet-position" aria-hidden="true">
                <span data-reveal="number">{number(index + 1)}</span>
                <div className="elite-fleet-meter">
                  <div style={{ transform: `scaleX(${(index + 1) / count})` }} />
                </div>
                <span>{number(count)}</span>
              </div>
              <button type="button" aria-label="Next vehicle" onClick={() => move(1)}>
                <ArrowRightIcon aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {count > 1 && (
        <div className="elite-fleet-lineup" role="group" aria-label="Choose a vehicle">
          {vehicles.map((vehicle, i) => (
            <button
              key={vehicle.slug}
              className="elite-fleet-option"
              type="button"
              aria-label={`Show ${vehicle.model}, ${vehicle.passengers} passengers`}
              aria-pressed={index === i}
              data-pending={pending?.target === i}
              onClick={() => select(i)}
              style={{ animationDelay: `${180 + Math.min(i, 5) * 60}ms` }}
            >
              <span className="elite-fleet-thumbnail" style={{ position: 'relative' }}>
                <Image
                  width={1536}
                  height={1024}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                  src={vehicle.thumbnailImage}
                  alt=""
                  sizes="(max-width: 759px) 24vw, 152px"
                  loading={i === index ? 'eager' : 'lazy'}
                  draggable={false}
                />
              </span>
              <span className="elite-fleet-caption">
                <span>{modelName(vehicle.model)}</span>
                <small>{vehicle.passengers} passengers</small>
              </span>
            </button>
          ))}
        </div>
      )}
      <noscript>
        <nav aria-label="All vehicles" className="flex flex-wrap justify-center gap-6 py-6 underline">
          {vehicles.map((vehicle) => (
            <a href={`/fleet/${vehicle.slug}`} key={vehicle.slug}>
              {vehicle.model}
            </a>
          ))}
        </nav>
      </noscript>
    </section>
  )
}

const showroomCss = `
.elite-fleet-showroom {
  --ink: var(--color-primary-dark, #07132d);
  --blue: var(--color-primary, #092477);
  --serif: var(--font-serif, Georgia, 'Times New Roman', serif);
  --ease: cubic-bezier(.2, .75, .2, 1);
  --width: min(90%, 82rem);
  color: var(--ink);
  background: white;
}

.elite-fleet-showroom button { cursor: pointer; }
.elite-fleet-showroom svg { width: 1.25rem; height: 1.25rem; flex: none; }
.elite-fleet-showroom :is(button, a):focus-visible { outline: 3px solid var(--blue); outline-offset: 3px; }

.elite-fleet-scene {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #f1f2f2;
}

.elite-fleet-scenery, .elite-fleet-scene::after {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.elite-fleet-scenery {
  inset: -2%;
  background: url('/images/fleet/lakeside.webp') center 60% / cover no-repeat;

}

.elite-fleet-scene::after {
  content: '';
  background:
    linear-gradient(90deg, #fcfaf6f0, #fcfaf6c9 21%, #fcfaf624 49%, transparent 72%),
    linear-gradient(0deg, #f5f3ed66, transparent 26%);
}

.elite-fleet-layout {
  position: relative;
  display: grid;
  grid-template-columns: 37% 63%;
  grid-template-areas: 'intro stage' 'actions stage';
  align-content: center;
  width: var(--width);
  min-height: clamp(29rem, 42vw, 39rem);
  margin: auto;
  padding-block: 3.75rem;
}

.elite-fleet-intro { grid-area: intro; align-self: end; }

.elite-fleet-label {
  display: flex;
  align-items: center;
  gap: .9rem;
  color: var(--blue);
  font-size: .74rem;
  font-weight: 600;
  line-height: 1.3;
  text-transform: uppercase;
  letter-spacing: .24em;
}

.elite-fleet-label::before, .elite-fleet-label::after {
  content: '';
  width: 2.9rem;
  height: 1px;
  background: currentColor;
}

.elite-fleet-label::after { display: none; }

.elite-fleet-title {
  font: 400 clamp(3.2rem, 6.6vw, 6.1rem)/.99 var(--serif);
  letter-spacing: -.055em;
  margin-block: 1.3rem 1.6rem;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.elite-fleet-title > span, .elite-fleet-title em {
  display: block;
  width: fit-content;
  padding: .07em .1em .12em 0;
  margin: -.07em -.1em -.12em 0;
  overflow: hidden;
}

.elite-fleet-title em { color: var(--blue); font-style: italic; }
.elite-fleet-title [data-reveal] { display: inline-block; }

.elite-fleet-seats {
  display: flex;
  align-items: center;
  gap: .62rem;
  font-size: clamp(.94rem, 1.2vw, 1.125rem);
  line-height: 1.5;
}

.elite-fleet-seats svg { width: 1.45em; height: 1.45em; color: var(--blue); }

.elite-fleet-actions {
  grid-area: actions;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .75rem clamp(1rem, 2vw, 2rem);
  align-self: start;
  margin-top: clamp(1.8rem, 3vw, 2.8rem);
}

.elite-fleet-actions a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .8rem;
  font-size: .95rem;
  font-weight: 500;
  min-height: 3.25rem;
}

.elite-fleet-details {
  padding: .75rem 1.45rem;
  color: white;
  background: var(--blue);
  border-radius: .2rem;
}

.elite-fleet-actions .elite-fleet-quote { color: var(--ink); gap: .4rem; }
.elite-fleet-quote svg { width: 1.05rem; height: 1.05rem; stroke-width: 1.8; }

.elite-fleet-stage {
  grid-area: stage;
  align-self: center;
  position: relative;
  aspect-ratio: 3/2;
  width: 100%;
  margin-block: -3.5rem;
  user-select: none;
  -webkit-user-select: none;
}

.elite-fleet-stage[data-swipe=true] { cursor: grab; touch-action: pan-y pinch-zoom; }
.elite-fleet-stage[data-swipe=true]:active { cursor: grabbing; }
.elite-fleet-layer, .elite-fleet-vehicle { position: absolute; inset: 0; pointer-events: none; }
.elite-fleet-layer[aria-hidden=true] { opacity: 0; }
.elite-fleet-vehicle img, .elite-fleet-thumbnail img { object-fit: contain; }

/* Position the soft shadow and wheel contacts within each transparent 3:2 photo. */
.elite-fleet-vehicle {
  isolation: isolate;
  --left: 14% 81%;
  --front: 43% 86%;
  --rear: 93% 62%;
}

.elite-fleet-vehicle[data-vehicle="hummer-limousine"] { --left: 12% 84%; --front: 46% 89%; --rear: 93% 61%; }
.elite-fleet-vehicle[data-vehicle="chrysler-limousine"] { --left: 13% 80%; --front: 48% 83.5%; }
.elite-fleet-vehicle[data-vehicle="lincoln-limousine"] { --left: 14% 74%; --front: 40% 77.5%; --rear: 89% 63%; }

.elite-fleet-shadow, .elite-fleet-shadow::before, .elite-fleet-vehicle::after {
  position: absolute;
  inset: 0;
  content: '';
}

.elite-fleet-shadow { filter: blur(clamp(4px, .68vw, 11px)); }

.elite-fleet-shadow::before {
  background: #181714b8;
  clip-path: polygon(6% 71%, 76% 50%, var(--rear), var(--front), var(--left));
}

.elite-fleet-vehicle::after {
  background:
    radial-gradient(ellipse 10% 1.6% at var(--front), #0d0c0bed, transparent),
    radial-gradient(ellipse 9% 1.6% at var(--left), #0d0c0bcc, transparent),
    radial-gradient(ellipse 5% 1% at var(--rear), #0d0c0bbd, transparent);
  z-index: -1;
}


.elite-fleet-controls {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  position: absolute;
  right: 0;
  bottom: clamp(1.5rem, 2.3vw, 2.4rem);
}

.elite-fleet-controls button {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  color: var(--ink);
  background: #ffffff69;
  border: 1px solid #07132d52;
  border-radius: 50%;
}

.elite-fleet-position {
  display: flex;
  align-items: center;
  gap: .8rem;
  font-size: .84rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  letter-spacing: .04em;
  overflow: hidden;
}

.elite-fleet-position span:last-child { font-weight: 400; color: #3c4351; }
.elite-fleet-meter { width: clamp(4rem, 6.5vw, 6rem); height: 2px; background: #07132d2e; }
.elite-fleet-meter div { height: 100%; background: var(--blue); transform-origin: left; }

.elite-fleet-lineup {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: var(--width);
  margin: auto;
  padding-block: 1.6rem 2.5rem;
}

.elite-fleet-option {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 25%;
  min-width: 0;
  gap: .8rem;
  padding: 1rem .5rem;
  text-align: left;
  border-bottom: 1px solid #c7cbd2;
}

.elite-fleet-option::after {
  content: '';
  position: absolute;
  inset: auto 0 -1px;
  height: 3px;
  background: var(--blue);
  transform: scaleX(0);
}

.elite-fleet-option[data-pending=true]::after { transform: scaleX(.32); opacity: .45; }
.elite-fleet-option[aria-pressed=true]::after { transform: scaleX(1); }
.elite-fleet-option[aria-pressed=true] { color: var(--blue); }
.elite-fleet-thumbnail { position: relative; width: min(48%, 9.5rem); aspect-ratio: 3/2; flex: none; }
.elite-fleet-caption { overflow-wrap: anywhere; }
.elite-fleet-caption span { font: 400 clamp(1.3rem, 1.9vw, 1.85rem)/1.3 var(--serif); letter-spacing: -.025em; }
.elite-fleet-caption small { display: block; margin-top: .18rem; color: #515b6a; font-size: .83rem; }

@media (max-width: 68rem) {
  .elite-fleet-option { flex-direction: column; text-align: center; gap: .25rem; }
  .elite-fleet-thumbnail { width: min(72%, 8rem); }
  .elite-fleet-actions a { font-size: .875rem; min-height: 3rem; }
  .elite-fleet-details { padding: .6rem 1rem; }
}

@media (max-width: 56rem) {
  .elite-fleet-actions { gap: .6rem; }
  .elite-fleet-actions a { font-size: .81rem; gap: .35rem; }
  .elite-fleet-details { padding: .6rem .8rem; }
}

@media (max-width: 759px) {
  .elite-fleet-showroom { --width: min(94%, 34rem); }
  .elite-fleet-layout {
    min-height: 0;
    grid-template-columns: 100%;
    grid-template-areas: 'intro' 'stage' 'controls' 'actions';
    padding-block: 2rem 1.75rem;
  }
  .elite-fleet-scene::after {
    background: linear-gradient(180deg, #fcfaf6f2, #fcfaf6a8 20%, transparent 46%, transparent 67%, #faf8f1b0 93%);
  }
  .elite-fleet-scenery { background-size: auto 114%; background-position: 58% 72%; }
  .elite-fleet-intro { text-align: center; }
  .elite-fleet-label { justify-content: center; font-size: .64rem; }
  .elite-fleet-label::after { display: block; }
  .elite-fleet-label::before, .elite-fleet-label::after { width: 2rem; }
  .elite-fleet-title { font-size: clamp(2rem, 9.6vw, 3.5rem); margin-block: .9rem .8rem; }
  .elite-fleet-title > span, .elite-fleet-title em { display: inline; margin: 0; padding: 0; }
  .elite-fleet-seats { font-size: .9rem; justify-content: center; gap: .4rem; }
  .elite-fleet-stage { --fleet-travel: 40%; margin-block: .25rem -.25rem; }
  .elite-fleet-controls { grid-area: controls; position: static; justify-content: center; gap: 1rem; }
  .elite-fleet-controls button { width: 2.75rem; height: 2.75rem; }
  .elite-fleet-actions { justify-content: center; gap: clamp(1rem, 6vw, 2.2rem); margin-top: 1.35rem; }
  .elite-fleet-actions a { font-size: clamp(.825rem, 3.8vw, .9rem); gap: .45rem; }
  .elite-fleet-details { padding-inline: 1rem; }
  .elite-fleet-lineup { padding-block: .8rem 1.5rem; }
  .elite-fleet-option { padding: .75rem .12rem; gap: .4rem; }
  .elite-fleet-thumbnail { width: 94%; }
  .elite-fleet-caption span { font-size: clamp(.95rem, 4.25vw, 1.35rem); }
  .elite-fleet-caption small { display: none; }
}

@media (prefers-reduced-motion: no-preference) {
  .elite-fleet-scenery { transition: transform 1s var(--ease); }
  .elite-fleet-layer[aria-hidden=true] { transition: opacity .24s, transform .4s var(--ease); }
  .elite-fleet-meter div, .elite-fleet-option::after { transition: transform .56s var(--ease); }
  .elite-fleet-thumbnail, .elite-fleet-actions svg { transition: transform .45s var(--ease); }
  .elite-fleet-showroom[data-initial=true] .elite-fleet-vehicle { animation: elite-fleet-park .85s var(--ease); }
  .elite-fleet-showroom[data-initial=true] .elite-fleet-title [data-reveal] { animation: elite-fleet-rise .65s var(--ease) backwards; }
  .elite-fleet-showroom[data-initial=true] .elite-fleet-title em [data-reveal] { animation-delay: .08s; }
  .elite-fleet-showroom[data-initial=true] .elite-fleet-seats { animation: elite-fleet-arrive .5s .16s var(--ease) backwards; }
  .elite-fleet-actions { animation: elite-fleet-arrive .5s .2s var(--ease) backwards; }
  .elite-fleet-controls { animation: elite-fleet-arrive .5s .24s var(--ease) backwards; }
  .elite-fleet-option { animation: elite-fleet-arrive .54s var(--ease) backwards; }
  .elite-fleet-showroom button, .elite-fleet-actions a { transition: color .25s, background-color .25s, transform .24s; }
  .elite-fleet-showroom button:active, .elite-fleet-actions a:active { transform: scale(.97); }
  .elite-fleet-label::before, .elite-fleet-label::after { animation: elite-fleet-draw .68s var(--ease); transform-origin: right; }
  .elite-fleet-label::after { transform-origin: left; }
}

@keyframes elite-fleet-park { from { transform: translateX(9%) scale(.985); } }
@keyframes elite-fleet-rise { from { transform: translateY(65%); opacity: 0; } }
@keyframes elite-fleet-arrive { from { opacity: 0; transform: translateY(12px); } }
@keyframes elite-fleet-draw { from { transform: scaleX(0); } }

@media (hover: hover) {
  .elite-fleet-controls button:hover, .elite-fleet-details:hover { color: white; background-color: var(--ink); }
  .elite-fleet-option:hover, .elite-fleet-quote:hover { color: var(--blue); }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .elite-fleet-option:hover .elite-fleet-thumbnail { transform: translateY(-4px) scale(1.045); }
  .elite-fleet-details:hover svg { transform: translateX(4px); }
  .elite-fleet-quote:hover svg { transform: translate(2px,-2px); }
}

@media (scripting: none) {
  .elite-fleet-controls, .elite-fleet-lineup { display: none; }
}
`
