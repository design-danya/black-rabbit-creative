/**
 * The brand pieces shared by the studio pages: photographs and scratch marks.
 *
 * The guide's running heads, page numbers and foot strips are presentation
 * furniture. Dawn took them off the website on 2026-12-16: don't bring them
 * back, and don't number sections.
 */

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
