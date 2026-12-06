/** Placeholder prices carry a visible "sample" mark until real prices land. */
export function Price({ value }: { value: string }) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      {value}
      <span className="ml-[0.3em] align-[0.35em] font-mono text-[max(0.45em,0.55rem)] font-medium tracking-[0.08em] uppercase opacity-65">
        sample
      </span>
    </span>
  )
}
