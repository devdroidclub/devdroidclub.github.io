# DevDroidClub project instructions

Follow the DDC global rules at `/Users/stasivstas/Documents/DDC/AGENTS.md`, then this project memory. Use the shared DDC operational skills only when relevant to the current task. Communicate with the owner in Russian unless requested otherwise.

## Confirmed product context

- Project: DevDroidClub / d.d.c.
- Purpose: commercial website of an independent digital product studio; it presents the “one product partner, right team for the challenge” model and leads visitors to discuss a project.
- Production: <https://devdroidclub.site/>.
- Development mode: incremental improvement of an existing production site.
- Russian is the default language; a saved English selection is respected.

## Architecture

- `index.html` is the implementation source of truth: one static long-form document with semantic HTML, inline CSS, and vanilla JavaScript.
- There is no package manager, framework, backend, or build step.
- Main flow: hero → model → services → operating model → selected work → process → engagement → principles → contact → footer, followed by privacy dialog and analytics consent.
- RU/EN copy and repeated cards are rendered from JavaScript objects in `index.html`.
- Navigation uses hash routes and compatibility aliases. The contact form validates in the browser and opens a prepared `mailto:` draft; there is no confirmed server-side form backend.
- `assets/` contains the canonical wordmark and favicon. `assets/ddc-wordmark.svg` is the only Mincho rendering of the d.d.c. mark.
- `design.md` is the source of truth for visual language, responsive behavior, content constraints, accessibility, and privacy decisions.
- `llms.txt` contains stale architecture details and is not a source of truth until separately updated.

## Design and interaction language

- Modern-minimal terminal/editorial system: warm paper, near-black ink, strict rules, no gradients, shadows, glass effects, or decorative rounding.
- Helvetica Neue/Arial/system sans is used for display and body; Hack/monospace for navigation, metadata, states, and buttons.
- Cards are structural groups formed by rules, not floating surfaces.
- Motion is limited to short reveal/settling behavior and is disabled appropriately for reduced motion.
- Preserve semantic landmarks, one H1, skip link, visible focus, keyboard/Escape behavior, mobile menu scroll lock, and readable content measure.
- Responsive reference widths are 360, 390, 768, 1024, 1440, and 1920 px, plus short laptop viewports. Headings must not split words to preserve a composition.

## Privacy and integrations

- Yandex Metrika counter `110906380` loads only after explicit analytics opt-in.
- Necessary local storage is limited to language and analytics choices.
- Form consent is a separate required checkbox. If form delivery or analytics changes, update policy and consent copy in the same release.
- Do not invent metrics, clients, testimonials, awards, team size, outcomes, deadlines, or promises.

## Development and deployment

- Local preview: run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000/`.
- Fast static check: `git diff --check`; UI changes also require scoped browser/console, keyboard, RU/EN, responsive, and reduced-motion checks proportional to risk.
- Git: branch `main`, remote `origin` = `https://github.com/devdroidclub/devdroidclub.github.io.git`.
- Production is published by GitHub Pages from `main`; `CNAME` binds `devdroidclub.site`.
- Commit, push, deployment, and production changes require explicit authorization in the current task.
- For blog research and publication, follow `.agents/skills/devdroid-blog-publisher/SKILL.md`; a content task does not authorize a redesign.

## Progressive discovery

Use: DDC global rules → this file → files directly around the task → implementation → scoped QA. Do not reread or audit the whole repository for a focused task. Expand only when a concrete dependency or risk requires it, and add only newly confirmed durable knowledge here.

## High-level history

- 18 July 2026: initial one-page site, content and social links, early design system/mobile work, custom-domain experiments, portfolio and blog work.
- 19–20 July: production fixes, services/product-studio repositioning, continuous-scroll redesign, canonical wordmark, RU-first typography, desktop/mobile navigation, and GitHub Pages domain configuration.
- 21 July: custom domain reconnection/HTTPS work, Yandex Metrika with consent/privacy UI, form/contact polish, favicon, and typography experiments that were deliberately reverted to the established system.

## Migration notes and known follow-ups

The obsolete `ddc-claude-setup` was removed because it described an English-first two-page architecture that conflicts with the current single-file RU-default implementation. Shared Claude role memory lives only in `.claude/agent-memory/<agent-name>/`; private local notes belong in ignored `.claude/agent-memory-local/`.

`index.html` contains explicit TODO comments for adding approved screenshots and verified outcomes to selected-work entries. Treat them as unapproved content placeholders, not permission to invent case results.
