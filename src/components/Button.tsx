import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PropsWithChildren } from 'react'

function baseClasses(variant: 'solid' | 'ghost' = 'solid') {
  const shared =
    'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-extrabold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-labea-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white'

  if (variant === 'ghost') {
    return `${shared} border border-white/30 bg-white/10 text-white hover:bg-white/16`
  }

  return `${shared} bg-white text-labea-ink shadow-soft hover:-translate-y-0.5 hover:bg-labea-cream`
}

type SharedProps = PropsWithChildren<{
  variant?: 'solid' | 'ghost'
  className?: string
}>

type ButtonAsButton = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>
type ButtonAsLink = SharedProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = 'solid', className = '', children, ...rest } = props as SharedProps &
    ButtonHTMLAttributes<HTMLButtonElement> &
    AnchorHTMLAttributes<HTMLAnchorElement>

  const classes = `${baseClasses(variant)} ${className}`.trim()

  if ('href' in props) {
    const { href, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
