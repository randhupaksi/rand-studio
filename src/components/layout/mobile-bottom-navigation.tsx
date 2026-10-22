import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CircleHelp, House, Sparkles, UserRound } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

import { navigation } from '@/data/navigation'
import { cn } from '@/lib/utils'

const navigationIcons = {
  '/services': Sparkles,
  '/profile': UserRound,
  '/about': UserRound,
  '/faq': CircleHelp,
}

const primaryNavigation = [
  { label: 'Home', href: '/', icon: House },
  ...navigation.map(({ label, to }) => ({
    label,
    href: to,
    icon: navigationIcons[to as keyof typeof navigationIcons],
  })),
]

const NAVIGATION_ITEM_COUNT = primaryNavigation.length
const INITIAL_NAVIGATION_VIEWBOX_WIDTH = NAVIGATION_ITEM_COUNT * 100
const NAVIGATION_VIEWBOX_HEIGHT = 92
const NAVIGATION_TOP_EDGE = 30
const NAVIGATION_ACTIVE_NOTCH_DEPTH = 59
const NAVIGATION_ACTIVE_NOTCH_MIN_HALF_WIDTH = 44
const NAVIGATION_ACTIVE_NOTCH_SLOT_RATIO = 0.72
const NAVIGATION_ACTIVE_NOTCH_CONTROL_OFFSET = 18

function buildNavigationFramePath(activeIndex: number, navigationWidth: number) {
  if (activeIndex < 0) {
    return `M 0 ${NAVIGATION_TOP_EDGE} H ${navigationWidth} V ${NAVIGATION_VIEWBOX_HEIGHT} H 0 Z`
  }
  const navigationItemWidth = navigationWidth / NAVIGATION_ITEM_COUNT
  const activeCenter = navigationItemWidth * (activeIndex + 0.5)
  const notchHalfWidth = Math.min(
    navigationItemWidth * NAVIGATION_ACTIVE_NOTCH_SLOT_RATIO,
    Math.max(NAVIGATION_ACTIVE_NOTCH_MIN_HALF_WIDTH, navigationItemWidth * 0.46),
  )
  const notchStart = activeCenter - notchHalfWidth
  const notchEnd = activeCenter + notchHalfWidth
  const curveControl = Math.min(26, (notchEnd - notchStart) * 0.34)

  return [
    `M 0 ${NAVIGATION_TOP_EDGE}`,
    `H ${notchStart}`,
    `C ${notchStart + NAVIGATION_ACTIVE_NOTCH_CONTROL_OFFSET} ${NAVIGATION_TOP_EDGE} ${activeCenter - curveControl} ${NAVIGATION_ACTIVE_NOTCH_DEPTH} ${activeCenter} ${NAVIGATION_ACTIVE_NOTCH_DEPTH}`,
    `C ${activeCenter + curveControl} ${NAVIGATION_ACTIVE_NOTCH_DEPTH} ${notchEnd - NAVIGATION_ACTIVE_NOTCH_CONTROL_OFFSET} ${NAVIGATION_TOP_EDGE} ${notchEnd} ${NAVIGATION_TOP_EDGE}`,
    `H ${navigationWidth}`,
    `V ${NAVIGATION_VIEWBOX_HEIGHT}`,
    'H 0 Z',
  ].join(' ')
}

export function MobileBottomNavigation() {
  const navigationRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const activeIndicatorRef = useRef<HTMLSpanElement>(null)
  const [navigationWidth, setNavigationWidth] = useState(INITIAL_NAVIGATION_VIEWBOX_WIDTH)
  const { pathname } = useLocation()
  const activeIndex = primaryNavigation.findIndex(({ href }) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href),
  )
  const resolvedActiveIndex = activeIndex === -1 ? 0 : activeIndex
  const activeNavigation = primaryNavigation[resolvedActiveIndex]
  const ActiveIcon = activeNavigation.icon
  const navigationFramePath = buildNavigationFramePath(activeIndex, navigationWidth)

  useLayoutEffect(() => {
    const frame = frameRef.current
    if (!frame) return

    const updateNavigationWidth = () => {
      setNavigationWidth(Math.max(1, frame.clientWidth))
    }

    updateNavigationWidth()
    const resizeObserver = new ResizeObserver(updateNavigationWidth)
    resizeObserver.observe(frame)

    return () => resizeObserver.disconnect()
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const isCompactViewport = window.matchMedia('(max-width: 767px)').matches

      gsap.fromTo(
        navigationRef.current,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: isCompactViewport ? 0.66 : 0.78,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'willChange',
        },
      )
    }, navigationRef)

    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    const indicator = activeIndicatorRef.current
    if (!indicator) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      gsap.set(indicator, { xPercent: resolvedActiveIndex * 100, y: '0.1rem' })
      return
    }

    gsap.to(indicator, {
      xPercent: resolvedActiveIndex * 100,
      y: '0.1rem',
      duration: window.matchMedia('(max-width: 767px)').matches ? 0.42 : 0.56,
      ease: 'power3.out',
      force3D: true,
      overwrite: 'auto',
    })
  }, [resolvedActiveIndex])

  return (
    <nav
      ref={navigationRef}
      aria-label="Navigasi mobile utama"
      className="mobile-bottom-navigation"
    >
      <div ref={frameRef} className="mobile-bottom-navigation__frame">
        <svg
          aria-hidden="true"
          className="mobile-bottom-navigation__svg"
          viewBox={`0 0 ${navigationWidth} ${NAVIGATION_VIEWBOX_HEIGHT}`}
          preserveAspectRatio="none"
        >
          <path
            d={navigationFramePath}
            fill="var(--plum-2)"
            stroke="var(--line)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <span
          ref={activeIndicatorRef}
          aria-hidden="true"
          className="mobile-bottom-navigation__indicator"
          style={{ visibility: activeIndex < 0 ? 'hidden' : 'visible' }}
        >
          <span className="mobile-bottom-navigation__indicator-ring">
            <span className="mobile-bottom-navigation__indicator-core">
              <ActiveIcon
                key={activeNavigation.href}
                size={20}
                strokeWidth={2.35}
                className="mobile-bottom-navigation__active-icon"
              />
            </span>
          </span>
        </span>

        <div className="mobile-bottom-navigation__links">
          {primaryNavigation.map(({ label, href, icon: Icon }) => (
            <NavLink
              key={href}
              end={href === '/'}
              to={href}
              className={({ isActive }) =>
                cn(
                  'mobile-bottom-navigation__link',
                  (isActive || (href !== '/' && pathname.startsWith(`${href}/`))) && 'is-active',
                )
              }
            >
              {({ isActive }) => {
                const isSectionActive =
                  isActive || (href !== '/' && pathname.startsWith(`${href}/`))

                return (
                  <>
                    <Icon aria-hidden="true" size={20} strokeWidth={2.05} />
                    <span className={isSectionActive ? 'is-active-label' : undefined}>{label}</span>
                  </>
                )
              }}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
