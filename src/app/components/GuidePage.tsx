/**
 * The brand pieces shared by the studio pages: photographs and scratch marks.
 *
 * The guide's running heads, page numbers and foot strips are presentation
 * furniture. Dawn took them off the website on 2026-12-16: don't bring them
 * back, and don't number sections.
 */

import { TagWord } from './TagWord'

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

/** A full-width photo carrying one Subway word in its dark, quiet part. */
export function TaggedPhoto({
  word,
  marks,
  rotate = -5,
  place,
  ...photo
}: {
  word: string
  marks?: React.ComponentProps<typeof TagWord>['marks']
  rotate?: number
  /** Position classes for the word. */
  place: string
  name: string
  alt: string
  position?: string
}) {
  return (
    <div className="relative overflow-hidden">
      <Photo {...photo} className="h-[clamp(260px,40vw,600px)]" />
      <div className={`absolute ${place}`}>
        <TagWord word={word} marks={marks} rotate={rotate} style={{ fontSize: 'clamp(3.25rem, 9vw, 8.5rem)' }} />
      </div>
    </div>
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
