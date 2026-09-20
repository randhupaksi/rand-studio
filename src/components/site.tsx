import Lenis from 'lenis'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useState, type PropsWithChildren, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { navigation } from '../data/studio'
import { MotionScope } from './motion'

export function SiteShell() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const pageName = location.pathname === '/' ? 'Personal websites with direction' : location.pathname.slice(1)
    document.title = `${pageName.charAt(0).toUpperCase()}${pageName.slice(1)} - RandStudio`
  }, [location.pathname])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    let frame = 0
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy() }
  }, [])
  return <div className="site-frame"><SiteHeader /><MotionScope><main id="main-content"><Outlet /></main></MotionScope><SiteFooter /></div>
}

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => { document.body.classList.toggle('nav-open', open); return () => document.body.classList.remove('nav-open') }, [open])
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="nav-shell">
        <Link className="brand" to="/" aria-label="RandStudio home"><span className="brand-mark">R/</span><span>RandStudio</span></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">{navigation.map((item) => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}</nav>
        <Link className="button button-lime header-cta" to="/brief">Start a project <ArrowRight size={17} /></Link>
        <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation"><NavLink to="/">Home</NavLink>{navigation.map((item) => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}</nav>
        <Link className="button button-lime" to="/brief">Start a project <ArrowRight size={18} /></Link>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-lead"><p className="eyebrow">A clearer place for your work</p><h2>Ready when your ideas are.</h2><Link className="text-link on-dark" to="/brief">Start with a short brief <ArrowRight size={18} /></Link></div>
      <div className="footer-grid">
        <Link className="brand" to="/"><span className="brand-mark">R/</span><span>RandStudio</span></Link>
        <p>Independent digital product studio for personal websites, portfolios, and focused landing pages.</p>
        <nav aria-label="Footer navigation">{navigation.slice(0, 4).map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</nav>
        <p className="footer-meta">Built with care by Randhu<br />Indonesia - available remotely</p>
      </div>
    </footer>
  )
}

export function PageHero({ eyebrow, title, intro, aside }: { eyebrow: string; title: ReactNode; intro: string; aside?: string }) {
  return <section className="page-hero section-pad"><div><p className="eyebrow" data-hero-reveal>{eyebrow}</p><h1 data-hero-reveal>{title}</h1></div><div className="page-hero-copy" data-hero-reveal><p>{intro}</p>{aside && <span>{aside}</span>}</div></section>
}

export function SectionIntro({ index, eyebrow, title, copy, invert = false }: { index?: string; eyebrow: string; title: ReactNode; copy?: string; invert?: boolean }) {
  return <div className={`section-intro ${invert ? 'is-invert' : ''}`} data-reveal><div className="section-kicker">{index && <span>{index}</span>}<span>{eyebrow}</span></div><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

export function ActionLink({ to, children, tone = 'lime' }: PropsWithChildren<{ to: string; tone?: 'lime' | 'outline' | 'paper' }>) {
  return <Link className={`button button-${tone}`} to={to}>{children}<ArrowRight size={18} /></Link>
}

export function ProductPreview({ compact = false }: { compact?: boolean }) {
  return <div className={`product-preview ${compact ? 'is-compact' : ''}`} aria-label="Stylized preview of the RandFolio product">
    <div className="browser-bar"><i /><i /><i /><span>randfolio.site/your-name</span></div>
    <div className="preview-nav"><strong>YOUR / NAME</strong><span>Work · About · Contact</span></div>
    <div className="preview-body"><p>INDEPENDENT CREATIVE</p><h3>A home for work worth remembering</h3><div className="preview-card"><span>THE RANDFOLIO METHOD</span><strong>Your work, made clear</strong></div></div>
    <div className="preview-note"><span /> One coherent system</div>
  </div>
}
