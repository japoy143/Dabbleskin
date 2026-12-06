import { useEffect, useState, type CSSProperties } from 'react'
import { products } from '../data/products'
import { Chip } from './Chip'
import { Price } from './Price'

const STEP = 13
const START = -64

/**
 * The hero's six-chip fan deck, riveted at its foot. Pick a chip to pull it
 * out; the pulled chip carries its price and Shop button on its printed band.
 */
export function FanDeck() {
  const [open, setOpen] = useState(false)
  const [pulled, setPulled] = useState(2)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), 250)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (touched) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(
      () => setPulled((p) => (p + 1) % products.length),
      3800,
    )
    return () => window.clearInterval(t)
  }, [touched])

  const current = products[pulled]

  return (
    <div className="flex h-full w-full flex-col lg:block">
      <div className="relative h-[19rem] sm:h-[29rem] md:h-[34rem] lg:absolute lg:inset-0 lg:h-auto">
        {/* The rivet point every chip turns on. */}
        <div className="absolute top-[94%] left-[66%] [--spread:0.82] [--w:9rem] sm:left-[60%] sm:[--w:13rem] md:[--w:15rem] lg:top-[84%] lg:left-[64%] lg:[--spread:1] lg:[--w:clamp(11rem,min(20vw,37svh),19.5rem)]">
          <ul aria-label="The Dabbleskin range">
            {products.map((p, i) => {
              const isPulled = i === pulled
              const angle = open ? START + i * STEP : -4 + i * 0.8
              const style = {
                '--a': `${angle}deg`,
                transform:
                  isPulled && open
                    ? 'rotate(-4deg) translateY(-10%)'
                    : 'rotate(calc(var(--a) * var(--spread) * (1 + var(--fan, 0) * 0.3)))',
                transitionDelay: open ? '0ms' : `${i * 70}ms`,
                zIndex: isPulled ? 20 : i,
              } as CSSProperties

              return (
                <li
                  key={p.slug}
                  style={style}
                  className="ease-viscous absolute bottom-[-1.4rem] left-[calc(var(--w)/-2)] h-[calc(var(--w)*1.72)] w-(--w) origin-[50%_calc(100%-1.4rem)] transition-transform duration-[1100ms]"
                >
                  <Chip
                    product={p}
                    className={isPulled ? 'ring-ink ring-2' : ''}
                  >
                    <div className={isPulled ? '' : 'max-sm:invisible'}>
                      <p className="font-display truncate text-[clamp(0.85rem,1.2vw,1.15rem)] leading-tight font-bold tracking-[-0.02em]">
                        {p.name}
                      </p>
                      <p className="text-ink-soft truncate text-xs leading-snug">
                        {p.kind}
                        <span className="max-sm:hidden"> · {p.finish}</span>
                      </p>
                      {isPulled && (
                        // Price and Shop share one printed line, so the
                        // button never lands on the description above it.
                        <div className="mt-1.5 flex items-center justify-between gap-2 max-sm:hidden">
                          <p className="font-display text-base font-semibold">
                            <Price value={p.price} />
                          </p>
                          {/* z-10 lifts the link over the chip's pull button. */}
                          <a
                            href={p.shopUrl}
                            className="bg-ink text-paper hover:bg-ink/85 relative z-10 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
                          >
                            Shop<span className="sr-only"> {p.name}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </Chip>

                  <button
                    type="button"
                    className="absolute inset-0 cursor-pointer rounded-[10px]"
                    aria-pressed={isPulled}
                    aria-label={`Pull ${p.name} ${p.kind.toLowerCase()} from the deck`}
                    onClick={() => {
                      setTouched(true)
                      setPulled(i)
                    }}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* Phones: the band is too small for a button, so the pulled chip's shop link sits under the deck. */}
      <div
        className="mt-5 flex items-center justify-between gap-4 sm:hidden"
        aria-live={touched ? 'polite' : 'off'}
      >
        <p className="text-sm">
          <span className="font-semibold">{current.name}</span>{' '}
          <span className="text-ink-soft">
            · <Price value={current.price} />
          </span>
        </p>
        <a
          href={current.shopUrl}
          className="bg-ink text-paper hover:bg-ink/85 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors"
        >
          Shop {current.name}
        </a>
      </div>
    </div>
  )
}
