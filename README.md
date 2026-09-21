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
├── styles/           Design-system tokens
└── types/            Shared content contracts
```

Dependency flow stays one-way: pages compose sections, sections use shared UI and data, and shared modules do not import route code.

The existing `src/index.css` remains the visual compatibility layer. `src/globals.css` activates Tailwind and design-system tokens first, then loads that stylesheet last to preserve the established interface exactly while future work migrates incrementally.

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
