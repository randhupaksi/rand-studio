import type { ReactNode } from 'react'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  intro: string
  aside?: ReactNode
  actions?: ReactNode
  className?: string
}

export function PageHero({ eyebrow, title, intro, aside, actions, className }: PageHeroProps) {
  return (
    <section className={`page-hero section-pad${className ? ` ${className}` : ''}`}>
      <div>
        <p className="eyebrow" data-hero-reveal>
          {eyebrow}
        </p>
        <h1 data-hero-reveal>{title}</h1>
        {actions ? (
          <div className="page-hero-actions" data-hero-reveal>
            {actions}
          </div>
        ) : null}
      </div>
      <div className="page-hero-copy" data-hero-reveal>
        <p>{intro}</p>
        {typeof aside === 'string' ? <span>{aside}</span> : aside}
      </div>
    </section>
  )
}
