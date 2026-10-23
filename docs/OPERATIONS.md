# Development, CI, and delivery

## Local commands

Use the Node.js version in `.nvmrc`, npm, and the committed lockfile.

```sh
npm ci
npm run dev
npm run lint
npm run format:check
npm run build
npm run check
npm run preview
```

`npm run check` combines linting, Prettier verification, and the production build. `npm run format` writes formatting changes and should be used deliberately.

For documentation-only edits, review the document diff and run whitespace/format checks. Do not run the application or a build unless it verifies an explicit claim or the task requests it.

## Continuous integration

The `Quality checks` workflow runs for pull requests and pushes to `main`, merge-queue groups, and manual dispatch. It uses Ubuntu with the Node version from `.nvmrc`, performs a locked install without audit/fund noise, then runs lint, formatting verification, and the TypeScript/Vite production build.

The workflow has read-only repository permission, does not retain checkout credentials, uses only npm download caching, and requires no secrets. It verifies source quality and bundle generation; it does not prove visual responsiveness, accessibility, route interaction, or brief-flow behavior.

Branch protection/required-status policy is configured in GitHub, not created by repository files. Deployment remains a Vercel configuration concern. Do not change CI, branch rules, Vercel settings, or external integrations as incidental documentation maintenance.

## Static hosting

The Vite output is `dist/`. Because routing is client-side, hosts must return the application entry for direct visits to public routes such as `/services/<slug>` and `/brief`. Preserve existing Vercel/router fallback assumptions when changing deployment-related files.

## Public configuration

`VITE_CONTACT_EMAIL` is the only documented runtime configuration. It enables a `mailto:` draft from the local brief result. It is exposed to visitors because Vite bundles `VITE_` values into the client. Never place secrets or private credentials in it.

## Change-based review

| Change                  | Minimum review                                                                                                 |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| Documentation           | Diff, Markdown links, formatting, and Git whitespace                                                           |
| Content or services     | Check related routes, destination links, commercial consistency, and honest proof/placeholder wording          |
| Brief UI or behavior    | Validate fields, native validation, result focus, copy fallback, no-email state, and no automatic transmission |
| Shared layout or motion | Inspect keyboard/focus, reduced motion, desktop/mobile navigation, and relevant responsive widths              |
| Dependencies/CI/build   | Run `npm run check` and update affected documentation                                                          |

State the checks actually performed and keep pre-existing warnings separate from new regressions.
