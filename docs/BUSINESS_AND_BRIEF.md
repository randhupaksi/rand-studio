# Business and project-brief contract

RandStudio sells direction and implementation for meaningful personal websites. Its public copy must be clear about what is offered, what requires discussion, and what has not been proven or promised.

## Current offers

The source of truth is `src/data/services.ts`.

| Offer            | Scope focus                                                                             |
| ---------------- | --------------------------------------------------------------------------------------- |
| Template setup   | Content direction, personalization, responsive quality check, and launch handoff        |
| Custom website   | Discovery, custom interface design, frontend development, and launch support            |
| Website strategy | Positioning review, audience/goal mapping, content hierarchy, and recommended next step |
| Source handover  | Clean source, setup notes, deployment guidance, and explicit ownership terms            |
| Maintenance      | Content updates, interface refinement, technical checks, and an agreed support window   |

Pricing follows real scope. Domain/hosting charges, revision limits, support duration, source access, and ownership are proposal decisions unless verified scope says otherwise. Do not imply they are included by default.

## Honest communication rules

Keep the studio small, founder-led, and specific. The product promises clarity, character, scoped work, and accurate proof; it does not promise guaranteed commercial results.

Never invent or imply:

- clients, testimonials, case studies, awards, credentials, pricing, delivery dates, or metrics;
- conversion, employment, lead, growth, or revenue outcomes;
- team capacity, backend capability, or ongoing support beyond a verified agreement;
- that a generic product preview is client work or deployed product evidence.

When changing commercial copy, cross-check services, product directions, proof, process, FAQ, and brief language. These surfaces must describe the same scope and ownership model.

## Brief behavior

`BriefExperience` is a local fit check, not an order form or server submission.

1. The visitor enters name, email, project type, goal, audience, and optional material, timeline, and budget context.
2. Native HTML validation enforces the currently required fields.
3. Submitting produces a readable summary and moves focus to the result.
4. The visitor can copy the summary using the Clipboard API with a browser fallback.
5. If `VITE_CONTACT_EMAIL` is configured, the visitor can open a prefilled `mailto:` draft in their own mail application.
6. Nothing is sent automatically, persisted, or transmitted by the application.

The no-email state is intentional: the visitor can still copy the brief and choose a contact channel. Keep the copy/status feedback, edit-answers path, result focus, required/optional semantics, and privacy statement accurate.

## Privacy boundary

Brief answers can contain personal information. Application code must not log them, save them to browser storage, add analytics, emit them to a network service, or copy them into repository fixtures/output. Do not ask for passwords, credentials, confidential client data, or other sensitive material.

`VITE_CONTACT_EMAIL` is a public client-side setting, not a secret. Any new form delivery, storage, or analytics behavior is a product and privacy change requiring explicit authorization and updated copy/documentation.

## Reviewing a business change

Before releasing a change to offers, copy, or brief fields, verify that:

- service names and detail slugs still resolve correctly;
- FAQ, process, proof, and CTA language do not contradict the revised scope;
- requirements and optional fields still match the visible privacy explanation;
- the brief does not imply acceptance, a quote, automatic contact, or a guarantee;
- any claimed proof has a verified source and permission to publish.
