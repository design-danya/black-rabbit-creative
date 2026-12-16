import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Photo } from './GuidePage'

/**
 * The opening of a service page: the name of the service as large as it will
 * go, then one picture only this studio has. `split` sets the picture beside
 * the type, `band` runs it edge to edge underneath, so neighbouring pages
 * don't open the same way.
 */
export function ServiceHero({
  title,
  lead,
  actions,
  photo,
  alt = '',
  position = 'center',
  layout = 'split',
  nola,
  titleSize,
  backHref = '/services',
  children,
}: {
  title: React.ReactNode
  lead: React.ReactNode
  actions: React.ReactNode
  photo?: string
  alt?: string
  position?: string
  layout?: 'split' | 'band'
  nola?: string
  /** For a title with one long word that has to fit half the page. */
  titleSize?: string
  backHref?: string
  children?: React.ReactNode
}) {
  const split = layout === 'split'
  const picture = nola ? (
    <img src={nola} alt={alt} className="w-full max-w-[300px] lg:max-w-[440px] h-auto mx-auto" decoding="async" />
  ) : (
    <Photo
      name={photo as string}
      alt={alt}
      position={position}
      sizes={split ? '(min-width: 1024px) 50vw, 100vw' : '100vw'}
      className={split ? 'h-[clamp(280px,70vw,460px)] lg:h-full' : 'h-[clamp(260px,40vw,600px)]'}
    />
  )
  return (
    <section className="relative overflow-hidden pt-20">
      <div
        className={`relative z-[1] max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-8 lg:pt-12 pb-12 lg:pb-16 ${
          split ? 'lg:min-h-[min(780px,calc(100vh-5rem))] flex flex-col justify-between gap-14' : ''
        }`}
      >
        <Link href={backHref} className="brc-hit self-start inline-flex items-center gap-2 text-base hover:underline underline-offset-4">
          <ArrowLeft size={16} /> All services
        </Link>
        <div className={split ? 'lg:w-[48%]' : 'mt-14 lg:mt-20'}>
          <h1
            className="brc-display font-black uppercase"
            style={{ fontSize: titleSize ?? (split ? 'clamp(3.5rem, 10.5vw, 9.5rem)' : 'clamp(3.5rem, 12vw, 10.5rem)'), lineHeight: 0.88 }}
          >
            {title}
          </h1>
          <div className={split ? 'mt-8' : 'mt-8 lg:mt-12 grid lg:grid-cols-2 gap-8 items-end'}>
            <div className="text-xl leading-[1.4] max-w-[28em]">{lead}</div>
            <div className={`flex flex-wrap gap-3 ${split ? 'mt-8' : 'lg:justify-end'}`}>{actions}</div>
          </div>
        </div>
      </div>
      <div
        className={
          split
            ? `relative lg:absolute lg:top-20 lg:bottom-0 lg:right-0 lg:w-[48%] ${nola ? 'bg-[#F4F1EA] flex items-center justify-center py-12 lg:p-12' : ''}`
            : 'relative'
        }
      >
        {picture}
        {children}
      </div>
    </section>
  )
}

/** The other services, as one stack of large links. */
export function OtherServices({ items }: { items: { label: string; to: string }[] }) {
  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-16 lg:pt-20 pb-16 lg:pb-24">
      <h2 className="text-xl font-bold mb-6">Other services</h2>
      <ul>
        {items.map((s) => (
          <li key={s.to} className="border-t border-[#F4F1EA] last:border-b">
            <Link
              href={s.to}
              className="block py-4 lg:py-5 font-black uppercase transition-[padding] duration-300 hover:pl-6 focus-visible:pl-6 motion-reduce:transition-none"
              style={{ fontSize: 'clamp(2.25rem, 6vw, 5.25rem)', lineHeight: 0.95 }}
            >
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
