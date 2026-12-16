'use client'

import { useEffect, useState } from 'react'

/**
 * The tag layer: one Subway Berlin SC word, Marker Yellow, on Ink.
 *
 * The guide is unusually strict about this one, so the component is built
 * around its rules rather than around convenience:
 *
 *   p26  "Tag  Subway Berlin SC  Regular  >= H1 size  -  rotated 3-8 deg"
 *   p29  "One Subway word per layout, on Ink or a dark photo. Full strength.
 *         Set it on open Ink; if it crosses type, only a corner or tail,
 *         backed by a soft Ink haze. It's the tag layer. Used twice, it's
 *         decoration."
 *   p30  "No fallback. USE THE PNG OR SVG. Never fake the tag in another
 *         font. Use the file or leave it out."
 *   p32  "One yellow thing per frame."
 *
 * That last rule on p30 is why this is a component and not a CSS class. A
 * font stack always falls back to something, and a fallback here would be
 * "faking the tag in another font". So the word renders only once the real
 * face has actually loaded from the kit; if it never does, this returns
 * null and the layout simply carries no tag - "use the file or leave it
 * out", literally.
 *
 * Adobe kits also load faces lazily: the face sits at `unloaded` until
 * something asks for it, which is why Subway was missing from the site
 * entirely. document.fonts.load() is what asks.
 */
export function TagWord({
  word,
  className = '',
  style,
  rotate = -5,
}: {
  word: string
  className?: string
  style?: React.CSSProperties
  rotate?: number
}) {
  const [hasFace, setHasFace] = useState(false)

  useEffect(() => {
    let alive = true
    const spec = '400 1em "subway-berlin-sc"'
    document.fonts
      .load(spec)
      .then((faces) => {
        /* Count the faces. fonts.check() answers true for a family the page
           has never heard of, which would let a fallback fake the tag. */
        if (alive && faces.length > 0) setHasFace(true)
      })
      .catch(() => {
        /* no face, no tag */
      })
    return () => {
      alive = false
    }
  }, [])

  if (!hasFace) return null

  return (
    <span
      aria-hidden
      className={`pointer-events-none select-none block ${className}`}
      style={{
        fontFamily: '"subway-berlin-sc"',
        color: '#F2D21B',
        transform: `rotate(${rotate}deg)`,
        lineHeight: 1,
        ...style,
      }}
    >
      {word}
    </span>
  )
}
