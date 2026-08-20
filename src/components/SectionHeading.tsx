type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'default' | 'subtle'
  href?: string
  target?: string
  rel?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'default', href, target, rel }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  const centeredWidth = align === 'center' ? 'mx-auto' : ''
  const eyebrowClass = tone === 'subtle' ? 'text-labea-skyDeep/65 sm:text-sm' : 'text-labea-skyDeep/80 sm:text-base'
  const titleClass = tone === 'subtle' ? 'text-labea-ink/90' : 'text-labea-ink'
  const descriptionClass = tone === 'subtle' ? 'text-labea-ink/72 sm:text-base lg:text-lg' : 'text-labea-ink/80 sm:text-lg lg:text-xl'

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment} ${centeredWidth}`}>
      <span className={`text-sm font-extrabold uppercase tracking-[0.32em] ${eyebrowClass}`}>
        {eyebrow}
      </span>
      <h2 className={`text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl ${titleClass}`}>
        {href ? (
          <a
            href={href}
            target={target}
            rel={rel}
            className="transition duration-300 hover:text-labea-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-labea-skyDeep/20 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
          >
            {title}
          </a>
        ) : (
          title
        )}
      </h2>
      {description ? (
        <p className={`max-w-2xl text-base leading-7 ${descriptionClass}`}>{description}</p>
      ) : null}
    </div>
  )
}
