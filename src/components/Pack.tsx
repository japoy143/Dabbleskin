import { useId } from 'react'
import type { Product } from '../data/products'

type Props = {
  product: Product
  className?: string
  /** Hide the label text (tiny renders, where it would be illegible). */
  plain?: boolean
}

/**
 * Product photo when one exists; otherwise placeholder packaging drawn in the chip colour.
 */
export function Pack({ product, className, plain = false }: Props) {
  const id = useId().replace(/:/g, '')

  if (product.photo) {
    // Same 200:370 frame as the drawn pack, so wide jars sit low and squat
    // while tall bottles fill the height.
    return (
      <div className={`aspect-[200/370] ${className ?? ''}`}>
        <img
          src={product.photo}
          alt={`${product.name} ${product.kind.toLowerCase()}, ${product.size}`}
          draggable={false}
          decoding="async"
          className="h-full w-full object-contain object-bottom"
        />
      </div>
    )
  }

  const c = product.color
  const deep = `color-mix(in oklab, ${c} 62%, #1c1b22)`
  const lift = `color-mix(in oklab, ${c} 80%, white)`

  const label = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill="#F4F5F2" />
      {!plain && (
        <>
          <text
            x={x + w / 2}
            y={y + h * 0.36}
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontWeight={700}
            fontSize={Math.min(w * 0.17, 17)}
            letterSpacing="-0.02em"
            fill="#1C1B22"
          >
            dabbleskin
          </text>
          <text
            x={x + w / 2}
            y={y + h * 0.6}
            textAnchor="middle"
            fontFamily="var(--font-sans)"
            fontWeight={600}
            fontSize={Math.min(w * 0.1, 10)}
            fill="#1C1B22"
          >
            {product.name}
          </text>
          <text
            x={x + w / 2}
            y={y + h * 0.82}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize={Math.min(w * 0.075, 7.5)}
            letterSpacing="0.08em"
            fill="#55525e"
          >
            {product.code} · {product.size.toUpperCase()}
          </text>
        </>
      )}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        fill={`url(#sheen-${id})`}
        opacity={0.55}
      />
    </g>
  )

  return (
    <svg
      viewBox="0 0 200 370"
      className={className}
      role="img"
      aria-label={`${product.name} ${product.kind.toLowerCase()}, ${product.size}`}
    >
      <defs>
        <linearGradient id={`sheen-${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.16" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.26" />
          <stop offset="0.34" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.82" stopColor="#000" stopOpacity="0.04" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <filter
          id={`shadow-${id}`}
          x="-50%"
          y="-200%"
          width="200%"
          height="500%"
        >
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <ellipse
        cx="100"
        cy="356"
        rx={product.pack === 'jar' ? 82 : 58}
        ry="9"
        fill="#1c1b22"
        opacity="0.28"
        filter={`url(#shadow-${id})`}
      />

      {product.pack === 'pump' && (
        <g>
          <rect
            x="70"
            y="40"
            width="58"
            height="20"
            rx="6"
            style={{ fill: deep }}
          />
          <rect
            x="124"
            y="44"
            width="38"
            height="10"
            rx="5"
            style={{ fill: deep }}
          />
          <rect x="93" y="58" width="12" height="36" style={{ fill: deep }} />
          <rect
            x="78"
            y="92"
            width="44"
            height="30"
            rx="5"
            style={{ fill: deep }}
          />
          <rect x="54" y="118" width="92" height="232" rx="26" fill={c} />
          <rect
            x="54"
            y="118"
            width="92"
            height="232"
            rx="26"
            fill={`url(#sheen-${id})`}
          />
          {label(66, 196, 68, 92)}
        </g>
      )}

      {product.pack === 'airless' && (
        <g>
          <rect
            x="66"
            y="34"
            width="68"
            height="78"
            rx="14"
            style={{ fill: deep }}
          />
          <rect
            x="66"
            y="34"
            width="68"
            height="78"
            rx="14"
            fill={`url(#sheen-${id})`}
          />
          <rect x="66" y="104" width="68" height="246" rx="12" fill={c} />
          <rect
            x="66"
            y="104"
            width="68"
            height="246"
            rx="12"
            fill={`url(#sheen-${id})`}
          />
          <rect
            x="66"
            y="104"
            width="68"
            height="6"
            style={{ fill: lift }}
            opacity="0.7"
          />
          {label(74, 196, 52, 96)}
        </g>
      )}

      {product.pack === 'jar' && (
        <g>
          <rect x="22" y="222" width="156" height="128" rx="20" fill={c} />
          <rect
            x="22"
            y="222"
            width="156"
            height="128"
            rx="20"
            fill={`url(#sheen-${id})`}
          />
          <rect
            x="16"
            y="176"
            width="168"
            height="54"
            rx="12"
            style={{ fill: deep }}
          />
          <rect
            x="16"
            y="176"
            width="168"
            height="54"
            rx="12"
            fill={`url(#sheen-${id})`}
          />
          <rect
            x="16"
            y="222"
            width="168"
            height="5"
            style={{ fill: deep }}
            opacity="0.6"
          />
          {label(52, 248, 96, 80)}
        </g>
      )}

      {product.pack === 'tube' && (
        <g>
          <rect
            x="68"
            y="304"
            width="64"
            height="46"
            rx="8"
            style={{ fill: deep }}
          />
          <rect
            x="68"
            y="304"
            width="64"
            height="46"
            rx="8"
            fill={`url(#sheen-${id})`}
          />
          <path
            d="M42 46 H158 L150 248 Q146 298 128 306 H72 Q54 298 50 248 Z"
            fill={c}
          />
          <path
            d="M42 46 H158 L150 248 Q146 298 128 306 H72 Q54 298 50 248 Z"
            fill={`url(#sheen-${id})`}
          />
          <rect
            x="38"
            y="30"
            width="124"
            height="20"
            rx="3"
            style={{ fill: lift }}
          />
          {[50, 62, 74, 86, 98, 110, 122, 134, 146].map((x) => (
            <rect
              key={x}
              x={x}
              y="33"
              width="2"
              height="14"
              fill="#1c1b22"
              opacity="0.12"
            />
          ))}
          {label(66, 112, 68, 100)}
        </g>
      )}
    </svg>
  )
}
