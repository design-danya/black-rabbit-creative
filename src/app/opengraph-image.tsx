import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

/**
 * The social share card that unfurls when the site is linked in iMessage,
 * LinkedIn, Slack, Facebook, etc. Applies site-wide via Next's file
 * convention; a page can still override it per route.
 *
 * On type: Satori rasterises this on the server, so it cannot reach the
 * Adobe kit the live site uses, and Vinila and Forma are licensed for the
 * studio, not for redistribution — "font files never leave the studio". So
 * the card is set in the brand's own declared fallbacks instead of in a
 * lookalike: Oswald for display (what fonts.css already falls back to for
 * Vinila) and Arimo, which is metric-compatible with Arial, for body. Both
 * are OFL, both ship with their licence beside them in src/assets/og. The
 * card therefore matches what a visitor whose kit fails to load already
 * sees, rather than introducing a third typeface.
 *
 * The name is never typeset - it is the real wordmark file, per the guide.
 */
export const alt = 'Black Rabbit Creative — Branding & Packaging Design Studio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const INK = '#0B0B0B'
const PAPER = '#F4F1EA'
const CONCRETE = '#D8D3C8'

const asset = (name: string) => join(process.cwd(), 'src/assets/og', name)

export default async function OpengraphImage() {
  const [wordmark, earTag, display, body] = await Promise.all([
    readFile(asset('wordmark-paper.png')),
    readFile(asset('ear-tag.png')),
    readFile(asset('Oswald-Bold.woff')),
    readFile(asset('Arimo-Regular.woff')),
  ])
  const wordmarkSrc = `data:image/png;base64,${wordmark.toString('base64')}`
  const earTagSrc = `data:image/png;base64,${earTag.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: INK,
          padding: '72px 80px',
          fontFamily: 'Arimo',
          position: 'relative',
        }}
      >
        {/* The one yellow thing, same as the hero: a single ear tag on open
            Ink, crossing nothing but itself, well clear of the wordmark and
            the headline. Satori has no blur, so there is no Ink haze here -
            which is fine, the ground is already Ink. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={earTagSrc}
          alt=""
          width={237}
          height={300}
          style={{ position: 'absolute', top: 54, right: 86, transform: 'rotate(-6deg)' }}
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={wordmarkSrc} alt="" width={318} height={45} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Satori collapses &nbsp; between inline spans, so the words are
              laid out as explicit flex children with a real gap. */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontFamily: 'Oswald',
              fontSize: 116,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: '0.01em',
              textTransform: 'uppercase',
              color: PAPER,
            }}
          >
            <div style={{ display: 'flex', gap: '26px' }}>
              <span>Distinct</span>
              <span style={{ color: CONCRETE }}>by</span>
            </div>
            <div style={{ display: 'flex' }}>
              <span>Design</span>
            </div>
          </div>
          <div
            style={{
              marginTop: 32,
              fontSize: 27,
              fontWeight: 400,
              lineHeight: 1.5,
              color: CONCRETE,
              opacity: 0.78,
              maxWidth: 880,
            }}
          >
            Brand identity, logo &amp; packaging design for product-based
            businesses across New England — Portsmouth, NH.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Oswald', data: display, weight: 700, style: 'normal' },
        { name: 'Arimo', data: body, weight: 400, style: 'normal' },
      ],
    },
  )
}
