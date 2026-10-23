# RandStudio

RandStudio is the public website for Randhu's independent digital studio. It presents website and design services, the studio's working principles, selected process proof, FAQs, and a project brief experience.

## Documentation

Contributor documentation is mapped in [docs/INDEX.md](docs/INDEX.md). It covers route architecture, business and brief boundaries, the design system, and the local/CI delivery workflow.

The business is positioned around clear website direction and delivery, not just implementation. Current service offers are template setup, custom websites, website strategy, source handover, and maintenance. The site intentionally avoids invented client results, guarantees, and pricing.

## Routes

| Route                    | Purpose                                                                  |
| ------------------------ | ------------------------------------------------------------------------ |
| `/`                      | Studio positioning, services, process, proof, founder, and project CTA   |
| `/services`              | Service offers, fit, and included work                                   |
| `/services/:serviceSlug` | Detail scope, process, preparation, and next step for each service       |
| `/profile`               | Randhu Paksi Membumi's profile, direct working approach, and project CTA |
| `/work`                  | Legacy route that redirects to `/profile`                                |
| `/about`                 | Studio principles and founder context                                    |
| `/faq`                   | Common scope, ownership, pricing, and hosting questions                  |
| `/brief`                 | Prepare a project brief locally, then copy it or open an email draft     |
| `*`                      | Not-found page                                                           |

## Brief flow and contact

The project brief is client-side only. Answers stay in page state while the page is open. Submitting prepares a readable summary; it does not send data to a server. The visitor can copy the summary or, when `VITE_CONTACT_EMAIL` is set, open a prefilled email in their own mail application. Nothing is sent automatically.

Set `VITE_CONTACT_EMAIL` to enable the email action.

```env
VITE_CONTACT_EMAIL=hello@example.com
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

Use Node.js 24 LTS (declared in `.nvmrc`) and npm. If your version manager supports `.nvmrc`, select its version before installing dependencies. Run from this directory:

```bash
npm ci
npm run dev
npm run check
npm run preview
```

`npm run check` runs both CI checks locally. `npm run lint` runs Oxlint; `npm run build` runs TypeScript project checks followed by the Vite production build. `npm ci` installs the checked-in lockfile without changing dependency versions. When intentionally changing dependencies, use `npm install` and commit both package manifests.

## Continuous integration

`.github/workflows/ci.yml` runs on pull requests targeting `main`, pushes to `main`, merge-queue groups, and manual runs from the Actions tab. The stable job/check name is `Quality checks`.

Each run uses Ubuntu and Node.js 24, installs dependencies with `npm ci`, then runs lint and the TypeScript/production build. A failed command fails the check. There are no path filters or skipped quality jobs, so documentation-only changes still produce the required check. Superseded runs for the same PR/ref and event are cancelled, and a job has a 10-minute timeout.

The workflow uses read-only repository permissions, does not persist checkout credentials, and pins official actions to full commit SHAs. Only npm's download cache is reused; `node_modules` is installed fresh for the runner's operating system. No Vercel token or manually configured secrets are needed. Dependabot checks CI action updates monthly and groups them into reviewable PRs; it does not auto-merge or update application dependencies.

### Enable the merge gate in GitHub

The files alone do not enforce branch protection. After committing/pushing them and seeing a successful `Quality checks` run:

1. In the repository settings, create a branch ruleset or branch protection rule targeting `main` (subject to the repository's GitHub plan).
2. Require pull requests and status checks before merging; select `Quality checks` from GitHub Actions.
3. Require branches to be up to date before merging. If a merge queue is enabled instead, the workflow also supports its `merge_group` event.
4. Apply the rule to administrators as appropriate and avoid bypasses that allow unvalidated changes. A solo-maintained repo does not need mandatory reviewer approvals just to enforce CI.
5. Verify the rule with a disposable PR containing a deliberate lint or type error: merging should be blocked. Remove the error and confirm that the next run passes before merging.

Recommended daily flow: work on a branch, run `npm run check`, push the branch, open a PR, wait for `Quality checks`, then merge. See [GitHub's protected-branch documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

### Deployment and coverage boundaries

Vercel remains responsible for deployment; this workflow does not deploy, redeploy, or change hosting configuration. A direct push to `main` can start GitHub CI and Vercel independently, so CI alone does not delay or prevent that deployment. Use the required PR check to catch failures before changes reach `main`. For matching runtimes, verify that the Vercel project's Node.js setting is also 24.x; it is not changed by this task.

Passing CI verifies static linting, TypeScript checks, and bundle generation, not visual responsiveness, accessibility, route interactions, or the brief flow in a browser. Keep those manual checks for UI changes. When a run fails, open its failed step in Actions, reproduce with `npm ci` and `npm run check`, and fix the cause rather than disabling the check. Dependency vulnerability auditing is not part of this workflow.

## Code formatting

**npm run format** to format the repository with Prettier. **npm run format:check** checks formatting without changing files and runs as part of the local quality check and CI where configured.
