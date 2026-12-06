import type { ReactNode } from 'react'
import type { Product } from '../data/products'
import { Pack } from './Pack'

type Props = {
  product: Product
  /** Printed foot band contents. */
  children: ReactNode
  /** Draw the packaging on the swatch. */
  pack?: boolean
  /** Swatch body override, e.g. a paint-strip gradation. */
  body?: ReactNode
  /** Colour of whatever sits behind the chip, seen through the die-cut hole. */
  ground?: string
  className?: string
  bandClassName?: string
}

/**
 * One paint chip: a coloured swatch, a printed foot band and the die-cut hole
 * the deck's rivet passes through (1.4rem above the foot).
 */
export function Chip({
  product: p,
  children,
  pack = true,
  body,
  ground = 'var(--color-paper)',
  className = '',
  bandClassName = '',
}: Props) {
  const text = p.on === 'light' ? 'text-paper' : 'text-ink'
  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-[10px] shadow-[0_18px_40px_-16px_rgba(20,18,30,0.45),0_1px_3px_rgba(20,18,30,0.2)] ${className}`}
    >
      <div
        className={`relative min-h-0 flex-1 ${text}`}
        style={{ background: p.color }}
      >
        {body}
        <span
          className={`absolute top-2.5 left-3 font-mono text-[0.62rem] tracking-[0.12em] uppercase opacity-85 ${body ? 'text-ink' : ''}`}
        >
          {p.code}
        </span>
        {pack && (
          <Pack
            product={p}
            className="absolute top-7 bottom-[3%] left-1/2 -translate-x-1/2 drop-shadow-[0_8px_10px_rgba(10,9,16,0.28)]"
          />
        )}
      </div>
      <div
        className={`bg-paper text-ink relative px-3 pt-2 pb-[2.4rem] ${bandClassName}`}
      >
        {children}
      </div>
      <span
        aria-hidden
        className="absolute bottom-[1.4rem] left-1/2 size-3.5 -translate-x-1/2 translate-y-1/2 rounded-full shadow-[inset_0_2px_3px_rgba(20,18,30,0.6),0_1px_0_rgba(255,255,255,0.7)]"
        style={{ background: `color-mix(in oklab, ${ground} 78%, #1c1b22)` }}
      />
    </div>
  )
}
