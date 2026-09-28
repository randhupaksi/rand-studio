# RandStudio

RandStudio is an independent digital product studio website for presenting services, the RandFolio product, visible work, studio principles, FAQs, and a static project-brief flow.

## Stack

- React 19 and TypeScript
- Vite 8
- React Router
- Tailwind CSS 4 with semantic design tokens
- GSAP and Lenis for motion and smooth scrolling
- Lucide React for icons

## Architecture

```text
src/
├── components/
│   ├── common/       Route-wide behavior wrappers
│   ├── layout/       Header, footer, and root layout
│   ├── sections/     Page and feature sections
│   └── ui/           Reusable presentational primitives
├── data/             Centralized studio content
├── hooks/            Page behavior and motion hooks
├── lib/              Framework-agnostic utilities
├── pages/            Route composition only
├── styles/           Tokens, document base, and shared component styles
└── types/            Shared content contracts
```

Dependency flow stays one-way: pages compose sections, sections use shared UI and data, and shared modules do not import route code.

`src/globals.css` loads Tailwind, design tokens, document base styles, and CSS for shared components. Page and section-specific presentation lives with its TSX owner as Tailwind classes. Shared CSS retains the navigation notch animation and reusable page/section patterns.

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run build
```

Optional environment variables:

```env
VITE_CONTACT_EMAIL=hello@example.com
VITE_RANDFOLIO_URL=https://example.com
```
