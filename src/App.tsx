import { Fragment, useState } from 'react'
import { FanDeck } from './components/FanDeck'
import { Chip } from './components/Chip'
import { Pack } from './components/Pack'
import { Price } from './components/Price'
import {
  brand,
  needs,
  products,
  type Need,
  type Product,
} from './data/products'
import { useParallax } from './hooks/useParallax'
import { fadeUp, useReveal } from './hooks/useReveal'
import { RiseText } from './components/RiseText'

export default function App() {
  useParallax()
  useReveal()

  return (
    <div id="top" className="overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <section id="deck" aria-label="The range, chip by chip">
          {products.map((p, i) => (
            <Fragment key={p.slug}>
              {/* Link target. The sheets are sticky, and a jump to a sticky
                  element lands where it is stuck, not where it sits in the
                  page; this plain marker always marks the sheet's real start. */}
              <div id={p.slug} aria-hidden />
              <ProductChip product={p} first={i === 0} />
            </Fragment>
          ))}
        </section>
        <FindYours />
        <Textures />
        <Close />
      </main>
      <Footer />
    </div>
  )
}

function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden>
      <rect
        x="9"
        y="2"
        width="10"
        height="22"
        rx="2"
        fill="#2F6B5A"
        transform="rotate(-24 14 22)"
      />
      <rect
        x="9"
        y="2"
        width="10"
        height="22"
        rx="2"
        fill="#F2994A"
        transform="rotate(0 14 22)"
      />
      <rect
        x="9"
        y="2"
        width="10"
        height="22"
        rx="2"
        fill="#5B2A4A"
        transform="rotate(24 14 22)"
      />
      <circle cx="14" cy="22" r="1.8" fill="#f4f5f2" />
    </svg>
  )
}

function Nav() {
  return (
    <header className="border-ink/10 bg-paper sticky top-0 z-50 border-b">
      <nav className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 no-underline">
          <Mark className="size-7" />
          <span className="font-display text-xl font-bold tracking-[-0.03em]">
            dabbleskin
          </span>
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          <li>
            <a href="#deck" className="hover:underline">
              The deck
            </a>
          </li>
          <li>
            <a href="#find" className="hover:underline">
              Find yours
            </a>
          </li>
          <li>
            <a href="#textures" className="hover:underline">
              Textures
            </a>
          </li>
        </ul>
        <a
          href={brand.shopUrl}
          className="bg-ink text-paper hover:bg-ink/85 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
        >
          Shop
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section
      id="hero"
      data-parallax-root
      className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[90rem] gap-6 px-5 pt-10 pb-10 sm:px-8 lg:h-[calc(100svh-4rem)] lg:max-h-[60rem] lg:min-h-[38rem] lg:grid-cols-12 lg:pt-16"
    >
      <div className="flex flex-col lg:col-span-6 lg:pb-16" data-speed="0.12">
        <RiseText
          as="h1"
          delay={150}
          className="font-display text-[clamp(3rem,min(7vw,11svh),6rem)] leading-[0.92] font-bold tracking-[-0.04em]"
        >
          Six textures. Pull the one your skin is asking for.
        </RiseText>
        <p
          data-reveal
          className={`text-ink-soft mt-6 max-w-[38ch] text-lg leading-relaxed delay-[650ms] ${fadeUp}`}
        >
          Body lotions and face moisturizers from water-light gel to whipped
          butter. Every texture has its own colour, so finding yours takes one
          look.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={brand.shopUrl}
            className="bg-ink text-paper hover:bg-ink/85 rounded-full px-6 py-3.5 font-semibold transition-colors"
          >
            Shop the range
          </a>
          <a href="#find" className="font-semibold underline">
            Find your texture
          </a>
        </div>
        <p className="text-ink-soft mt-auto hidden pt-12 font-mono text-xs tracking-[0.08em] uppercase lg:block">
          Pick a chip to pull it from the deck
        </p>
      </div>
      <div className="relative lg:col-span-6 lg:min-h-[36rem]">
        <FanDeck />
      </div>
    </section>
  )
}

function ProductChip({
  product: p,
  first,
}: {
  product: Product
  first: boolean
}) {
  const light = p.on === 'light'
  const tint = `color-mix(in oklab, ${p.color} 58%, white)`

  return (
    <article
      data-parallax-root
      aria-labelledby={`${p.slug}-name`}
      className={`stack:sticky stack:top-0 stack:h-svh stack:rounded-t-[2rem] relative overflow-hidden ${first ? '' : 'shadow-[0_-30px_60px_-30px_rgba(20,18,30,0.45)]'} ${light ? 'text-paper' : 'text-ink'}`}
      style={{ background: p.color }}
    >
      <div className="mx-auto grid h-full max-w-[90rem] items-center gap-10 px-5 pt-24 pb-14 sm:px-8 lg:grid-cols-12 lg:pt-20 lg:pb-10">
        <div className="lg:col-span-6">
          <RiseText
            id={`${p.slug}-name`}
            className="font-display text-[clamp(3.25rem,8vw,6rem)] leading-[0.9] font-bold tracking-[-0.04em]"
          >
            {p.name}
          </RiseText>
          <div data-reveal className={`delay-[250ms] ${fadeUp}`}>
            <p className="mt-5 max-w-[36ch] text-lg leading-relaxed opacity-90">
              {p.line}
            </p>
          </div>
          <dl className="mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-2.5 border-t border-current/25 pt-5 text-sm">
            <dt className="font-mono text-xs tracking-[0.1em] uppercase opacity-75">
              Chip
            </dt>
            <dd className="font-mono">
              {p.code} · {p.kind}
            </dd>
            <dt className="font-mono text-xs tracking-[0.1em] uppercase opacity-75">
              Finish
            </dt>
            <dd>{p.finish}</dd>
            <dt className="font-mono text-xs tracking-[0.1em] uppercase opacity-75">
              Size
            </dt>
            <dd className="font-mono tabular-nums">{p.size}</dd>
            <dt className="font-mono text-xs tracking-[0.1em] uppercase opacity-75">
              Skin
            </dt>
            <dd>{p.skin}</dd>
            <dt className="font-mono text-xs tracking-[0.1em] uppercase opacity-75">
              Key
            </dt>
            <dd>{p.ingredients}</dd>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <span className="font-display text-4xl font-semibold tabular-nums">
              <Price value={p.price} />
            </span>
            <a
              href={p.shopUrl}
              className={`bg-ink text-paper hover:bg-ink/85 rounded-full px-6 py-3.5 font-semibold whitespace-nowrap transition-colors ${light ? 'ring-paper/60 ring-1' : ''}`}
            >
              Shop {p.name}
            </a>
          </div>
        </div>

        <div className="relative h-[min(56svh,32rem)] lg:col-span-6 lg:h-[min(72svh,40rem)]">
          <div
            data-speed="0.1"
            className="absolute inset-[6%_4%_6%_16%] rotate-[4deg] overflow-hidden rounded-[14px]"
            style={{ background: tint }}
          >
            <img
              src={p.texture}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover mix-blend-multiply"
            />
            <span className="bg-paper text-ink absolute top-3 right-3 rounded-[4px] px-2 py-1 font-mono text-[0.62rem] tracking-[0.1em] uppercase">
              Texture · stock photo
            </span>
          </div>
          <Pack
            product={p}
            className="absolute bottom-0 left-[2%] h-[92%] drop-shadow-[0_24px_30px_rgba(10,9,16,0.35)] sm:left-[10%]"
          />
        </div>
      </div>
    </article>
  )
}

function FindYours() {
  const [need, setNeedState] = useState<Need | 'all'>(() => {
    const q = new URLSearchParams(window.location.search).get('need')
    return needs.find((n) => n.id === q)?.id ?? 'all'
  })
  // Keep the filter in the URL so a filtered deck can be shared.
  const setNeed = (next: Need | 'all') => {
    setNeedState(next)
    const url = new URL(window.location.href)
    if (next === 'all') url.searchParams.delete('need')
    else url.searchParams.set('need', next)
    window.history.replaceState(null, '', url)
  }
  const matches = (p: Product) => need === 'all' || p.needs.includes(need)
  const count = products.filter(matches).length
  const label = needs.find((n) => n.id === need)?.label.toLowerCase()

  return (
    <section
      id="find"
      className="bg-paper relative z-10 -mt-8 overflow-hidden rounded-t-[2rem] shadow-[0_-30px_60px_-30px_rgba(20,18,30,0.45)]"
    >
      <div className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 lg:pt-32">
        <div className="max-w-2xl">
          <RiseText className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] font-bold tracking-[-0.035em]">
            Not sure which chip is yours?
          </RiseText>
          <p
            data-reveal
            className={`text-ink-soft mt-5 max-w-[46ch] text-lg delay-[300ms] ${fadeUp}`}
          >
            Tell the deck what your skin needs. The chips that fit step forward
            and the rest sink back into the deck.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by skin need"
        >
          {needs.map((n) => (
            <button
              key={n.id}
              type="button"
              aria-pressed={need === n.id}
              onClick={() => setNeed(n.id)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                need === n.id
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/25 hover:border-ink'
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>
        <p
          className="text-ink-soft mt-4 font-mono text-xs tracking-[0.08em] uppercase"
          aria-live="polite"
        >
          {need === 'all' ? 'All 6 chips' : `${count} of 6 chips for ${label}`}
        </p>

        {/* The chips stand in a slot; non-matching chips sink into it. */}
        <ul className="mt-12 grid grid-cols-3 gap-x-3 gap-y-6 sm:flex sm:gap-0">
          {products.map((p, i) => {
            const on = matches(p)
            const tilt = i % 2 ? 'rotate-[2.5deg]' : '-rotate-[2.5deg]'
            return (
              <li
                key={p.slug}
                style={{ zIndex: on ? 10 + i : i }}
                className={`ease-viscous relative aspect-[5/10.5] transition-[translate,rotate,scale,opacity,filter] duration-[900ms] sm:aspect-[5/8.6] sm:w-[19%] sm:shrink-0 sm:not-first:-ml-[2.8%] ${
                  on
                    ? need === 'all'
                      ? tilt
                      : '-translate-y-[6%] rotate-0'
                    : `translate-y-[4%] scale-[0.92] opacity-50 saturate-[0.3] sm:translate-y-[34%] sm:scale-100 ${i % 2 ? 'sm:rotate-[6deg]' : 'sm:-rotate-[6deg]'}`
                }`}
              >
                <a
                  href={`#${p.slug}`}
                  tabIndex={on ? 0 : -1}
                  aria-hidden={!on}
                  className="group ease-viscous block h-full no-underline transition-transform duration-500 hover:-translate-y-3"
                >
                  <Chip product={p}>
                    <p className="font-display text-[clamp(0.95rem,1.4vw,1.2rem)] leading-tight font-bold tracking-[-0.02em]">
                      {p.name}
                    </p>
                    <p className="text-ink-soft text-xs leading-snug">
                      {p.kind}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      <Price value={p.price} />
                    </p>
                  </Chip>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
      <div
        className="bg-stock relative z-30 h-16 shadow-[0_-10px_24px_-14px_rgba(20,18,30,0.4)] sm:h-24"
        aria-hidden
      />
    </section>
  )
}

/** Paint-strip steps from a tint of the chip colour down to the full colour. */
const STEPS = [22, 42, 62, 82, 100]

function Textures() {
  const ordered = [...products].sort((a, b) => a.richness - b.richness)
  return (
    <section
      id="textures"
      data-parallax-root
      className="bg-stock relative z-10 scroll-mt-24 overflow-hidden pt-8 pb-24 lg:pb-32"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <RiseText className="font-display max-w-3xl text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] font-bold tracking-[-0.035em]">
          From water-light to butter-rich.
        </RiseText>
        <p
          data-reveal
          className={`text-ink-soft mt-5 max-w-[50ch] text-lg delay-[300ms] ${fadeUp}`}
        >
          The deck runs from the lightest texture to the richest. Go left for
          skin that gets shiny, and right for skin that feels tight.
        </p>

        <div className="text-ink-soft mt-14 flex justify-between font-mono text-xs tracking-[0.1em] uppercase">
          <span>← Lightest</span>
          <span>Richest →</span>
        </div>
        <ol className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {ordered.map((p, i) => (
            <li
              key={p.slug}
              data-speed={(0.03 * (i - 2.5)).toFixed(3)}
              className="aspect-[5/9]"
            >
              <a href={`#${p.slug}`} className="block h-full no-underline">
                <Chip
                  product={p}
                  pack={false}
                  ground="var(--color-stock)"
                  body={
                    <div className="absolute inset-0 flex flex-col" aria-hidden>
                      {STEPS.map((pct) => (
                        <span
                          key={pct}
                          className="flex-1"
                          style={{
                            background: `color-mix(in oklab, ${p.color} ${pct}%, white)`,
                          }}
                        />
                      ))}
                    </div>
                  }
                >
                  <p className="font-display text-[clamp(0.95rem,1.4vw,1.2rem)] leading-tight font-bold tracking-[-0.02em]">
                    {p.name}
                  </p>
                  <p className="text-ink-soft font-mono text-xs tracking-[0.08em] uppercase">
                    {p.finish}
                  </p>
                </Chip>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Close() {
  return (
    <section
      id="shop"
      className="bg-ink text-paper relative z-10 scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-[90rem] px-5 pt-28 pb-16 sm:px-8 lg:pt-36">
        <RiseText className="font-display max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.92] font-bold tracking-[-0.04em]">
          Find the shade of soft your skin keeps asking for.
        </RiseText>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="#find"
            className="bg-paper text-ink hover:bg-paper/85 rounded-full px-6 py-3.5 font-semibold transition-colors"
          >
            Help me choose
          </a>
        </div>

        {/* The shop: every Shop link on the page lands on a strip here, and the
            strip it targets opens wide. */}
        <ul className="mt-20 flex flex-col gap-1.5 sm:h-[26rem] sm:flex-row">
          {products.map((p) => (
            <li
              key={p.slug}
              id={`shop-${p.slug}`}
              className={`ease-viscous target:ring-paper relative flex h-28 min-w-0 scroll-mt-24 flex-row items-center justify-between rounded-[8px] px-4 transition-[flex-grow,box-shadow] duration-700 target:ring-2 hover:flex-[2.4] sm:h-auto sm:min-h-0 sm:flex-1 sm:flex-col sm:items-start sm:py-4 sm:target:flex-[2.4] ${p.on === 'light' ? 'text-paper' : 'text-ink'}`}
              style={{ background: p.color }}
            >
              <span className="font-mono text-[0.65rem] tracking-[0.12em] uppercase opacity-85">
                {p.code}
              </span>
              <Pack
                product={p}
                className="absolute top-3 bottom-3 left-1/2 -translate-x-1/2 drop-shadow-[0_10px_14px_rgba(10,9,16,0.35)] sm:top-10 sm:bottom-24"
              />
              <span className="relative text-right sm:text-left">
                <span className="font-display block text-lg leading-tight font-bold tracking-[-0.02em]">
                  {p.name}
                </span>
                <span className="block text-xs opacity-85">
                  {p.size} · <Price value={p.price} />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-paper/70 border-paper/10 border-t">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span className="flex items-center gap-2">
          <Mark className="size-6" />
          <span className="font-display text-paper font-bold">dabbleskin</span>
        </span>
        <p className="max-w-[60ch]">
          Placeholder brand: product names, prices and details are sample data.
          Texture photos from Unsplash.
        </p>
      </div>
    </footer>
  )
}
