# RandStudio

RandStudio is the public website for Randhu's independent digital product studio. It presents website services, the RandFolio product foundation, studio principles, selected proof, FAQs, and a project brief experience.

The business is positioned around clear website direction and delivery, not just implementation. Current service offers are template setup, custom websites, website strategy, source handover, and maintenance. The site intentionally avoids invented client results, guarantees, and pricing.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Studio positioning, services, process, RandFolio, proof, founder, and project CTA |
| `/services` | Service offers, fit, and included work |
| `/products` | RandFolio, supported personas, and setup/handover options |
| `/work` | RandFolio product proof and the studio's visible process |
| `/about` | Studio principles and founder context |
| `/faq` | Common scope, ownership, pricing, and hosting questions |
| `/brief` | Prepare a project brief locally, then copy it or open an email draft |
| `*` | Not-found page |

## Brief flow and contact

The project brief is client-side only. Answers stay in page state while the page is open. Submitting prepares a readable summary; it does not send data to a server. The visitor can copy the summary or, when `VITE_CONTACT_EMAIL` is set, open a prefilled email in their own mail application. Nothing is sent automatically.

Set `VITE_CONTACT_EMAIL` to enable the email action. Set `VITE_RANDFOLIO_URL` to override the product link; without it, the site links to `/products#randfolio`.

```env
VITE_CONTACT_EMAIL=hello@example.com
VITE_RANDFOLIO_URL=https://example.com/randfolio
```

Do not put secrets or private credentials in Vite environment variables: values prefixed with `VITE_` are bundled for the browser.

## Stack

- React 19, TypeScript, and Vite 8
- React Router for route composition
- Tailwind CSS 4 through `@tailwindcss/vite`
- GSAP for reveal behavior and Lenis for smooth scrolling
- Lucide React for icons
- npm with the checked-in `package-lock.json`

## Source structure

```text
src/
├── components/
│   ├── common/       Route-wide wrappers and behavior
│   ├── layout/       Header, footer, and root layout
│   ├── sections/     Page and feature sections
│   └── ui/           Shared presentational components
├── data/             Centralized studio content
├── hooks/            Page metadata, reveal, and scrolling behavior
├── lib/              Small shared utilities
├── pages/            Route-level composition
├── styles/           Design tokens and shared component styles
└── types/            Shared content contracts
```

`src/globals.css` loads Tailwind, the design-system theme bridge, and shared base, navigation, control, preview, section, and footer styles. Pages compose sections; sections use local data and shared UI, and shared modules should not import route-level code. Follow the existing styles and tokens when adding presentation.

## Development and checks

Run from this directory:

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

`npm run build` runs TypeScript project checks followed by the Vite production build. `npm run lint` runs Oxlint.
