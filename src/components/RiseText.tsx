import type { ReactNode } from 'react'

type Props = {
  /** Plain text: split into words that rise one after another. */
  children: string
  as?: 'h1' | 'h2'
  id?: string
  className?: string
  /** Extra wait before the first word, in ms. */
  delay?: number
}

/**
 * A heading whose words rise out of their own line, like chips pulled up from
 * the deck slot. Plays once when `useReveal` marks it `data-shown`.
 */
export function RiseText({
  children,
  as: Tag = 'h2',
  id,
  className = '',
  delay = 0,
}: Props) {
  const words = children.split(' ')
  const out: ReactNode[] = []
  words.forEach((word, i) => {
    if (i > 0) out.push(' ')
    out.push(
      // The mask: clips the word while it sits below the line. The padding
      // keeps descenders (g, y, p) inside the mask at tight leading.
      <span
        key={i}
        className="-my-[0.12em] inline-block overflow-clip py-[0.12em] align-bottom"
      >
        <span
          className="ease-viscous inline-block translate-y-[115%] transition-[translate] duration-[1100ms] group-data-shown:translate-y-0"
          style={{ transitionDelay: `${delay + Math.min(i * 55, 600)}ms` }}
        >
          {word}
        </span>
      </span>,
    )
  })

  return (
    <Tag id={id} data-reveal className={`group ${className}`}>
      {out}
    </Tag>
  )
}
