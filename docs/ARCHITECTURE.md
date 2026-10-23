# Architecture

RandStudio is a static React application built with Vite. It describes studio services and offers a local project-brief preparation flow. It has no backend, account system, database, or automatic form delivery.

## Route tree

```text
BrowserRouter
  RootLayout
    header + motion scope + route outlet + footer + scroll/meta behavior
      home | services | service detail | profile | about | FAQ | brief | 404
```

| Route                    | Responsibility                                                                            |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| `/`                      | Studio positioning, problem framing, services, approach, process, proof, founder, and CTA |
| `/services`              | Offer overview, fit, scope, and next steps                                                |
| `/services/:serviceSlug` | Detail for a specific service’s scope, process, preparation, and CTA                      |
| `/profile`               | Founder profile and direct working approach                                               |
| `/work`                  | Legacy redirect to `/profile`                                                             |
| `/about`                 | Studio premise, working principles, founder context, and CTA                              |
| `/faq`                   | Scope, ownership, pricing, hosting, and expectation answers                               |
| `/brief`                 | Local-only fit check and brief preparation flow                                           |
| `*`                      | Not-found page                                                                            |

Keep route declarations, navigation data, shared CTA destinations, page metadata, and footer/header links synchronized. A public path should never point to an unavailable screen.

## Source boundaries

| Area                              | Responsibility                                                                                |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| `src/main.tsx`                    | Strict Mode, `BrowserRouter`, and global style entry                                          |
| `src/App.tsx`                     | Route declarations and shared layout boundary                                                 |
| `src/pages/`                      | Route-level composition                                                                       |
| `src/components/layout/`          | Header/mobile overlay, footer, and root shell                                                 |
| `src/components/sections/home/`   | Home narrative composition                                                                    |
| `src/components/sections/brief/`  | Local brief experience and its client-only state                                              |
| `src/components/ui/`              | Shared brand, button/link, page-hero, section-intro, and preview components                   |
| `src/components/common/`          | Route-wide motion and scrolling behavior                                                      |
| `src/data/`                       | Studio metadata, navigation, offers, proof, process, principles, and FAQs                     |
| `src/types/content.ts`            | Shared contracts for data modules                                                             |
| `src/hooks/`                      | Page metadata, GSAP reveal, and Lenis lifecycle                                               |
| `src/styles/` and `src/index.css` | Theme bridge, foundational tokens, components, layouts, breakpoints, and reduced-motion rules |

Content is partly centralized in data modules and partly local to page/section composition. Follow the component’s existing pattern before moving content; documentation work is not a reason to impose a new content system.

## Interaction and motion contracts

`RootLayout` owns the application-wide header, footer, motion scope, metadata, scroll-to-top behavior, and Lenis lifecycle. The mobile navigation overlay switches at the established breakpoint, locks body scrolling while open, closes after route navigation, supports Escape, and returns focus. Preserve its ARIA and inert-state synchronization.

GSAP/ScrollTrigger reveal elements marked with `data-hero-reveal` and `data-reveal`. Animations are scoped, reverted on route changes, and skipped when reduced motion is requested. Lenis only runs when reduced motion is not requested and must be destroyed cleanly. New content must stay visible and usable without either system.

## Extension guidance

| Change                                 | Preferred location                                                                  |
| -------------------------------------- | ----------------------------------------------------------------------------------- |
| Add or revise a service                | `src/data/services.ts`, related types, service detail route, FAQ, and relevant CTAs |
| Change a studio promise or proof point | The authoritative data/module plus all affected service, proof, FAQ, and brief copy |
| Add shared layout behavior             | Existing layout/common modules after checking lifecycle and accessibility contracts |
| Add a route                            | `src/App.tsx`, a page module, metadata behavior, navigation/CTA only when public    |
| Change visual foundations              | `src/index.css` and design-system bridge, retaining current style architecture      |

Do not make a shared component depend on a page, add a network service to the brief as an incidental enhancement, or use an illustrative preview as evidence of client work.
