/**
 * The furniture that makes a section behave like a page of the Brand
 * Guidelines (p42: "Built like the guide"): a running head over a hairline, a
 * big numeral, a foot with the ear mark, and the photographs between them.
 *
 * Colours come from the ground each piece stands on (--brc-figure and
 * --brc-quiet in globals.css), so the same parts work on Paper and on Ink.
 */

export function RunningHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="brc-runhead font-mono text-[13px]">
      <span>{n} {title}</span>
      <span aria-hidden className="hidden sm:block">Black Rabbit Creative</span>
    </div>
  )
}

export function Numeral({ n }: { n: string }) {
  return <span aria-hidden className="brc-numeral">{n}</span>
}

export function PageFoot({ n }: { n: string }) {
  return (
    <div aria-hidden className="brc-foot font-mono text-[13px]">
      <span className="brc-foot__sig">Distinct by design.</span>
      <span>{n}</span>
    </div>
  )
}

/**
 * A B&W photograph from the studio library, uncoloured and unfiltered (p38).
 * Edges are cut hard: the guide rules out vignettes, so nothing fades out.
 */
export function Photo({
  name,
  alt,
  position = 'center',
  className = '',
  sizes = '100vw',
}: {
  name: string
  alt: string
  position?: string
  className?: string
  sizes?: string
}) {
  return (
    <img
      src={`/assets/brand/photo/${name}.webp`}
      srcSet={`/assets/brand/photo/${name}-900.webp 900w, /assets/brand/photo/${name}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      width={1600}
      height={1200}
      loading="lazy"
      decoding="async"
      className={`block w-full object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  )
}

/** One of the eight drawn scratch marks (p34). Never over copy or a logo. */
export function Scratch({
  mark,
  ink = false,
  className = '',
  style,
}: {
  mark: string
  ink?: boolean
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <img
      src={`/assets/brand/scratch-${mark}-${ink ? 'k' : 'w'}.webp`}
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      className={`pointer-events-none absolute h-auto ${className}`}
      style={style}
    />
  )
}
