# RandStudio — Claude Code Project Instructions

## Operating context

Before substantial analysis or implementation, read the active machine's DevBrain runtime when installed, this guide, and the relevant source files including their consumers and shared dependencies. Never hard-code another device's user-profile path. Re-check repository instructions when changing project scope.

The user's latest explicit request takes precedence over preferences here; platform and safety rules remain highest priority. Inspect `git status` before editing, preserve unrelated worktree changes, and keep the task scoped to `rand-studio` unless the user explicitly expands it. Do not stage, commit, or push unless explicitly requested. Do not edit the sibling `rand-dev` repository as part of a RandStudio task.

Treat source code as authoritative when prose docs disagree. Make the smallest complete change that solves the requested problem; avoid unrelated cleanup, broad reformatting, redesign, dependency churn, and speculative improvements. Never claim a check or visual review that was not performed.

## Product identity and business context

RandStudio is Randhu Paksi Membumi's independent digital product studio. Its focus is helping people turn meaningful work into a clear, considered website—not simply delivering code or decorating a generic template. The studio connects audience and content strategy, editorial interface design, responsive behavior, purposeful interaction, implementation, and a useful handoff.

The public positioning is **personal websites with direction**: an independent studio for personal websites, portfolios, and focused landing pages. The tone is clear, direct, thoughtful, and specific. RandStudio is intentionally small and founder-led; do not describe it as a large agency, SaaS platform, or team unless the user verifies a change.

Current audiences/product directions include freelancers, fresh graduates, and creative professionals. The site is meant to help prospective clients understand fit, approach, proof, scope, ownership, and the next step. Core business principles in `src/data/about.ts` are:

- Clarity before decoration.
- Character without noise.
- Scope without ambiguity.
- Proof without invention.

Do not invent clients, testimonials, case studies, metrics, conversion improvements, guarantees, prices, delivery dates, awards, credentials, or capabilities. RandFolio is the visible flagship product and product proof; do not represent it as a third-party client project. Publish client work or outcomes only with verified facts and permission. Pricing follows the real scope. Describe hosting/domain fees, revision boundaries, support, source access, and ownership explicitly; never imply these are included by default.

## Business offers and product boundaries

The current offers in `src/data/services.ts` are:

1. **Template setup** — content direction, personalization, responsive quality check, and launch handoff.
2. **Custom website** — discovery/direction, custom interface design, frontend development, and launch support.
3. **Website strategy** — positioning review, audience/goal mapping, content hierarchy, and a recommended next step.
4. **Source handover** — clean source, setup notes, deployment guidance, and explicit ownership terms.
5. **Maintenance** — content updates, interface refinements, technical checks, and an agreed support window.

RandFolio is presented as a flexible portfolio foundation, not just a downloadable theme. `src/data/products.ts` currently describes three audience directions (freelancer, fresh graduate, creative professional) and three ways of working with it (guided setup, custom direction, source handover). These options describe the current site's product framing; do not expand them into unverified package inclusions, prices, license/legal claims, or delivery promises.

The current proof points in `src/data/proof.ts` are the RandFolio product system, a visible brief-to-release process, and independent ownership by the founder. `src/data/process.ts` describes four phases: find the signal, shape the story, build with character, refine and release. Keep proof distinguishable from aspirations and planned work.

## Routes and intended journeys

Routes are composed in `src/App.tsx` beneath the shared `RootLayout`:

- `/` — home narrative: hero, problem framing, services, RandFolio feature, process, proof, founder, closing CTA.
- `/services` — service scope, fit, included work, and scope-first CTA.
- `/products` — RandFolio foundation, personas, external/internal product link, and setup/customization/handover choices. The `#randfolio` anchor is a supported destination.
- `/work` — honest product proof and visible process. Client-work space is intentionally reserved for verified future work.
- `/about` — studio premise, working principles, founder context, and CTA.
- `/faq` — answers about content readiness, RandFolio, custom vs template work, pricing, hosting, ownership, and outcome guarantees.
- `/brief` — project fit-check/brief preparation flow; this is not a commitment or backend submission.
- `*` — not-found page with a return-home action.

The shared header links to Services, RandFolio, Work, About, and FAQ; the prominent CTA and footer lead to `/brief`. Keep route definitions, navigation data, CTA destinations, and page content synchronized. Check both desktop and mobile navigation when editing shared layout.

## Project brief: current behavior and privacy contract

`src/components/sections/brief/brief-experience.tsx` is a single-page client-side brief, not a server-backed form. React component state holds the answers while the page is open. Native HTML validation currently requires name, email, project type, goal, and audience; material, timeline, and budget are optional. On submit it formats a readable summary and focuses the result panel. The visitor may copy the summary (Clipboard API with a browser fallback) or open a prefilled `mailto:` draft when an email is configured. Nothing is automatically sent or persisted.

Preserve these guarantees unless the user explicitly asks to change the product:

- Do not introduce a network request, API, database, local/session storage, analytics, or automatic email sending implicitly.
- Do not collect passwords, private credentials, confidential client data, or other sensitive information. Keep the privacy copy accurate if behavior ever changes.
- Preserve required/optional field semantics, form validation, result focus, copy success/failure feedback, edit-answers behavior, and the no-email fallback.
- The brief is a fit check, not an order, binding quote, or commitment. Keep copy aligned with that boundary.
- A user's form answers may contain personal data; do not log, expose, or copy them into source files or tool output.

`VITE_CONTACT_EMAIL` enables the email-draft action. `VITE_RANDFOLIO_URL` overrides the RandFolio link; otherwise it points to `/products#randfolio`. These are public Vite client values, not secrets. Do not add secret credentials to any `VITE_` variable.

## Architecture and source-of-truth map

- `src/main.tsx` — React Strict Mode, BrowserRouter, and global stylesheet entry.
- `src/App.tsx` — route declarations and shared layout boundary.
- `src/pages/` — route-level composition; pages should compose sections rather than absorb unrelated shared behavior.
- `src/components/layout/` — shared header/mobile menu, footer, and root route shell.
- `src/components/sections/home/` — home narrative sections; `src/components/sections/brief/` — brief flow.
- `src/components/ui/` — brand mark, buttons/links, page hero, section intro, product preview.
- `src/components/common/` — shared motion scope and scroll-to-top behavior.
- `src/data/` — navigation, offers, product directions, proof, process, principles, FAQs, and site metadata/contact configuration.
- `src/types/content.ts` — shared data contracts; keep actual data and types aligned.
- `src/hooks/` — page title, GSAP reveal, and Lenis scrolling lifecycle.
- `src/lib/utils.ts` — small utilities; inspect before creating duplicates.
- `src/globals.css` imports Tailwind CSS 4, `tw-animate-css`, `src/styles/design-system.css`, then `src/index.css`.
- `src/styles/design-system.css` maps existing CSS variables to Tailwind theme names. `src/index.css` currently owns most foundational tokens, layout, component styles, breakpoints, and reduced-motion rules. Inspect both before styling work; neither should be assumed to contain the whole visual system alone.
- `public/` contains public static assets (favicon/icons); `src/assets/hero.png` is a key local visual asset.

Content is partly centralized in `src/data/` and partly written directly in page/section components. Before moving or changing copy, follow the existing component's data pattern rather than imposing a wholesale content architecture. Shared components should not import route-level pages. Preserve the `@/` alias and existing file naming conventions.

## Visual direction and design language

The visual identity is an editorial, founder-led studio with a warm paper/ink base and confident, controlled accents. It combines expressive typography and asymmetrical composition with clear information hierarchy, accessible controls, and deliberate whitespace. It should feel personal, crafted, and commercially clear—not like a generic SaaS landing page or an undifferentiated agency template.

Current CSS variables in `src/index.css` include ink `#0f0a12`, plum `#160d20`, deeper plum `#23122f`, violet `#7d49e8`, bright violet `#a87aff`, paper `#f2eee5`, bright paper `#fbf8f1`, lime `#d2ff35`, coral `#ff6d58`, pink `#ff76bd`, blue `#70cdf7`, white `#fbf8ff`, and muted text tones. Use the established variables/semantic theme mappings where appropriate; confirm the source before relying on a token. Do not create a parallel palette or replace semantic colors casually.

Visual principles:

- Dark plum/ink sections alternate with warm paper sections; violet, lime, coral, blue, and pink accents have deliberate roles. Preserve this contrast rhythm.
- Geist is the primary sans family; Georgia/serif is used selectively for italic/editorial emphasis. Monospaced uppercase eyebrows and indices act as metadata, not body copy.
- Large, tightly tracked headlines and expressive line breaks establish character. Supporting copy stays readable and concise.
- Layout uses a wide centered shell (about 1420px), asymmetrical grids, numbered lists, fine borders, and limited shadows. Avoid turning every section into identical rounded cards.
- ProductPreview is an illustrative interface preview, not evidence of an unrelated deployed product. Keep its framing honest.
- Buttons are pill-shaped with clear primary lime and quieter outline/paper treatments. Every apparent control must perform an action or have a clear disabled state.
- Existing styling is predominantly authored CSS in `src/index.css`, even though Tailwind is installed and imported. Do not migrate styles to utility classes, reformat the stylesheet, or alter class naming merely for stylistic preference.
- Preserve the established UI and UX unless the task specifically requests a redesign. A code cleanup, bug fix, or documentation task is not permission to change visuals or interaction.

## Interaction, routing, and motion

- `RootLayout` composes header, `MotionScope`, route outlet, footer, `usePageMeta`, `useSmoothScroll`, and `ScrollToTop`.
- React Router handles in-app links. Use `Link`/`NavLink` for internal routes and anchors/normal links for external destinations as appropriate.
- The responsive header switches to a mobile overlay at the `max-width: 1080px` CSS breakpoint; its open state locks body scrolling, closes on route navigation, and supports Escape/focus return. Keep `aria-expanded`, `aria-controls`, `aria-hidden`, and `inert` synchronized if modifying it.
- Page titles are updated from `usePageMeta` based on the pathname; `index.html` contains initial document metadata. Keep route metadata sensible when adding/renaming pages; do not silently introduce stale or misleading titles.
- GSAP + ScrollTrigger reveals target `[data-hero-reveal]` and `[data-reveal]`, are scoped and reverted on route changes, and are skipped when reduced motion is requested. Add/remove reveal markers with care: content must remain visible and understandable without animation.
- Lenis is instantiated for smooth scrolling only when reduced motion is not requested and is destroyed with its animation frame on unmount. Avoid competing smooth-scroll systems or global scroll overrides.
- CSS reduced-motion rules force short/no transitions and reveal content. Preserve this behavior across new motion and interaction.
- Prefer existing motion systems and simple CSS transitions. Do not combine GSAP, Framer Motion, and CSS animation for one interaction without a concrete need; installed dependencies alone do not mean a library is used.

## Responsive behavior

Responsive rules live in `src/index.css`, currently with principal breakpoints at 1080px and 760px. Treat responsive layout as intentional recomposition, not just shrinking desktop geometry.

- Desktop hero is a two-column text/product-preview composition; tablet/mobile stacks it and adjusts decorative preview elements.
- At tablet width navigation becomes an overlay, selected multi-column sections collapse, and page heroes stack.
- At mobile width body text, section padding, grids, service details, brief fields, footer, and navigation are recomposed. Retain the established ordering and keep key CTAs visible and usable.
- Check for overflow from large display type, rotated product previews, floating notes, sticky rails, long content, and form controls. Do not solve overflow by hiding meaningful content.
- For visual changes, inspect at representative wide desktop, laptop/tablet, and narrow mobile widths, including the two existing breakpoints when relevant.

## Content integrity and copy rules

- Keep business, project, and outcome claims grounded in current data or facts supplied by the user. Never fabricate evidence to make the studio appear more established.
- Explain differences in scope plainly (template setup vs custom work vs strategy vs source handover vs maintenance).
- Avoid guarantees of employment, leads, growth, conversion, or commercial success. A website may improve clarity and presentation, not guarantee outcomes.
- Describe domain/hosting as explicit proposal decisions; third-party recurring costs are separate unless a verified scope says otherwise.
- Maintain the distinction between a product preview/product proof and client case study. Work page explicitly reserves space for future client work.
- Keep FAQ answers consistent with service data, product options, brief behavior, and ownership terms.
- Preserve the current English-language public-site voice unless asked to translate or localize. Be precise and human; avoid vague hype and unsupported superlatives.
- When user-supplied facts are ambiguous or materially affect a commercial promise, ask rather than inventing details.

## Accessibility and quality standards

- Use semantic landmarks and logical heading hierarchy. Maintain the skip link target `#main-content` and visible focus treatment.
- Keep keyboard behavior intact for menu, links, FAQ disclosures, form fields, and result actions. Native `<details>`/`<summary>` and native form validation are intentional current behaviors.
- Give controls accessible names; hide purely decorative icons from assistive technology where needed. Maintain useful labels, autocomplete/type semantics, status announcements, and focus management.
- Keep contrast legible across ink/paper/violet/coral sections; never rely on color alone to convey required state.
- Provide meaningful alt text for meaningful images and empty alt text for decorative imagery. Ensure external links are clearly signaled when the interface promises that behavior.
- Respect `prefers-reduced-motion`; no essential content or action may depend on an animation.
- Keep brief privacy statements accurate to actual storage/network behavior. Avoid console logging personal data.

## Engineering constraints

- Stack: Vite 8, React 19, TypeScript 6, React Router 7, Tailwind CSS 4 (Vite plugin), Oxlint, GSAP/ScrollTrigger, Lenis, Lucide React, Geist, and existing Base UI/Radix and class helper packages.
- React Hook Form and Zod are installed but the current brief uses controlled React state plus native HTML validation. Do not add a second form approach unless a requested requirement justifies it.
- Use npm and the checked-in `package-lock.json`; do not switch package managers or update unrelated packages.
- Vite aliases `@` to `src`; prefer it for source imports. Follow TypeScript's strict unused-local/parameter constraints.
- Inspect existing components/data/styles and their consumers before adding helpers, hooks, dependencies, or abstractions. Keep one-off simple markup local; do not fragment needlessly.
- Keep route composition, shared UI, feature composition, data, and type responsibilities clear. Update types when the data contract truly changes.
- Avoid unsafe HTML injection, unnecessary effects/state, stale timers, leaked event listeners/animation frames, and non-semantic click handlers.
- Do not alter deployment/hosting setup, router basename/fallback assumptions, environment contracts, or external integrations without explicit need and user authorization. No backend/API is currently part of this app.
- `.env.example` contains public config placeholders. Never commit or expose real `.env` files, credentials, private contact details not meant for publication, or client brief data.

## Implementation workflow

For meaningful code work:

1. Restate the requested outcome and identify affected route, business promise, and behavior.
2. Inspect repository status, relevant route/page/section, source data and types, styles, hooks, and all shared callers/consumers.
3. Identify existing interaction, responsive, accessibility, reduced-motion, privacy, and external-link invariants before changing code.
4. Implement the smallest coherent change in the established architecture. Do not include unrelated formatting, copy, or design changes.
5. Review the final diff for regressions, invented business claims, exposed data, dead links, and accidental UI/UX drift.
6. Run checks proportionate to risk. For code changes, use the applicable commands below. For visual/interaction changes, run the app and inspect affected route/states at relevant widths when browser/runtime access is available.
7. Report the outcome, changed files, checks actually run and their results, plus assumptions/manual checks still needed.

For commercial copy or package changes, cross-check all related pages and data (services, products, FAQs, proof, process, and brief language); local edits can otherwise create contradictory promises.

## Commands and validation

Run from the `rand-studio` repository root:

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

- `npm run lint` runs Oxlint.
- `npm run build` runs `tsc -b` followed by the Vite production build.
- `npm run preview` serves the built bundle locally; it does not replace route/deployment configuration checks.
- For UI work, lint/build do not prove visual correctness. Inspect the affected route, responsive behavior, keyboard/focus, browser console, and reduced-motion behavior as applicable.
- For documentation-only work, do not run the app or build unless requested or needed to validate an explicit claim; check document diffs and whitespace instead.
- Distinguish pre-existing warnings from regressions and state clearly when a check could not be run.

## Completion report

Keep the handoff concise and include:

- What changed from the user's perspective.
- Files changed and any preserved behavior or intended behavior changes.
- Validation actually performed and its result.
- Important assumptions, unresolved facts/placeholders, or manual verification still needed.

Do not commit or push unless the user explicitly asks.
