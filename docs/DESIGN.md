# Design system and experience

RandStudio uses an editorial, founder-led visual language: warm paper and dark plum/ink surfaces, expressive type, asymmetrical composition, and precise calls to action. It should feel personal and commercially clear, not like a generic SaaS interface or an undifferentiated agency template.

## Foundations

| Foundation                | Intent                                                    |
| ------------------------- | --------------------------------------------------------- |
| Ink and deep plum         | Focused, confident dark sections                          |
| Paper and bright paper    | Warm, readable contrast for explanatory and form sections |
| Violet                    | Brand continuity and controlled emphasis                  |
| Lime                      | Primary action and decisive progression                   |
| Coral, pink, blue         | Deliberate accents, not interchangeable decoration        |
| Geist / selective Georgia | Clear modern text with occasional editorial emphasis      |
| Mono eyebrows and indices | Navigation and metadata, never dense body copy            |

`src/index.css` owns most tokens, layout, component styles, breakpoints, and reduced-motion behavior. `src/styles/design-system.css` maps the theme into Tailwind. Inspect both before styling. Preserve authored CSS patterns; do not migrate the project wholesale to utilities or create a parallel palette.

## Composition

- Alternate ink/plum and paper sections to create a readable narrative rhythm.
- Use the wide centered shell, asymmetric grids, fine borders, whitespace, and numbered framing already established in the site.
- Keep large display headings expressive but readable; supporting copy should state scope plainly.
- Avoid identical rounded-card grids. Let service content, proof, process, and founder context have layouts appropriate to their role.
- Treat `ProductPreview` as an illustration of a possible personal website. Its framing must not imply client work, deployment, or proven outcomes.

## Interaction and accessibility

Every visible control needs a real outcome or an honest disabled state. Preserve pill-button hierarchy: lime is the primary decision, outline/paper actions are quieter alternatives.

- Keep the skip link target at `#main-content`, semantic landmarks, logical heading order, and visible focus styles.
- Retain keyboard operation for menu overlay, links, FAQs, fields, result actions, and native disclosure controls.
- Maintain labels, autocomplete/type semantics, status announcements, and result focus in the brief flow.
- Use meaningful image alt text; decorative media gets empty alt text. Do not rely on accent color alone for required state.
- Respect reduced motion. Essential content must not wait for GSAP, Lenis, or CSS effects.

## Responsive behavior

The main responsive breakpoints are 1080px and 760px. Responsive work is a recomposition:

- navigation becomes an accessible overlay at tablet scale;
- multi-column layouts and page heroes stack without losing CTA priority;
- brief fields, footer content, service details, and previews remain usable at narrow widths;
- large headings, rotated previews, sticky rails, and decorative notes must not create overflow;
- do not hide meaningful content merely to resolve a small-screen collision.

Review visual changes at wide desktop, laptop/tablet, and narrow mobile widths, with normal, hover, focus, and reduced-motion states. Static checks cannot validate this experience.
