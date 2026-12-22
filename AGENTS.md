# DevDroidClub project instructions

Follow the DDC global rules at `/Users/stasivstas/Documents/DDC/AGENTS.md`, then this project memory. Use the shared DDC operational skills only when relevant to the current task. Communicate with the owner in Russian unless requested otherwise.

## Confirmed product context

- Project: DevDroidClub / d.d.c.
- Purpose: commercial website of an independent digital product studio; it presents the “one product partner, right team for the challenge” model and leads visitors to discuss a project.
- Production: <https://devdroidclub.site/>.
- Development mode: incremental improvement of an existing production site.
- Russian is the default language; a saved English selection is respected.
- Primary audience: thoughtful business and creative readers without an engineering background. Product and technical depth should stay concrete, while jargon and unnecessary anglicisms are reduced.

## Architecture

- `index.html` is the implementation source of truth: one static long-form document with semantic HTML, inline CSS, and vanilla JavaScript.
- There is no package manager, framework, owned application backend, or build step. The public form uses the hosted Formgong service.
- Homepage flow: hero → selected work and partners → approach → capabilities → AI approach → operating model → process → engagement formats → principles → Journal → contact → footer, followed by privacy dialog and analytics consent. The hero's primary action opens the project plan. On desktop, the dark project-start block scrolls through task, solution, product and a closing CTA while its experience line and wordmark remain fixed; the right rail tracks that internal scroll. The header contact uses a standard navigation link.
- `/cases/` is the canonical case-study hub. It links to three editorial case pages: `/cases/arena/`, `/cases/tlk/` and `/cases/vokrug-doma/`. All four pages share `cases/cases.css` and `cases/cases.js`, RU/EN localization, canonical metadata and the main site navigation. Homepage project cards link to the same routes; the public nav calls the section «Кейсы» / “Case studies”.
- `/project/` uses the shared site typography: Helvetica Neue/Arial for display, body and controls; SFMono-Regular for metadata. Inter Tight is no longer requested. Result recommendations link scenario-specifically to the Vokrug Doma, Arena or TLK case, while the automation scenario links to the Cases index.
- The public Project headline is «Определите проект до начала разработки». Avoid “ясная рамка”, “стартовая карта” and internal terms such as “карта уверенности”, “основания” or “сценарий провала” in customer-facing copy. Use plain results such as “что уже известно”, “на чём это основано” and “главный риск”.
- Do not show keyboard-shortcut instructions unless the actual interaction has been tested and works as described. The unsupported Tab/Space/Enter hint was removed from Project.
- RU/EN copy and repeated cards are rendered from JavaScript objects in `index.html`.
- Navigation uses same-page hash routes, the canonical `/journal/` and the interactive `/project/`. `/alternative/` is a noindex compatibility redirect to `/`; `/dossier/` is a noindex compatibility redirect to `/project/`. The contact form uses HTML5 validation, a honeypot, an asynchronous `POST` to Formgong and a native inline success state; a no-JavaScript form submission remains as fallback. The public Formgong access key is safe for frontend use, while Telegram and email delivery are configured in the hosted dashboard.
- `/project/` is the bilingual project intake. It follows the shared language preference. Keep English scenario copy in the project-en JSON block in sync with the Russian options and preserve visitor input when switching languages. `project/index.html`, `project/project.css` and `project/project.js` implement a two-step intake (task and current situation), an optional project note, a decision brief with a practical check, two conditional next steps and an optional working note, print/PDF output, copy/reset actions and an optional handoff to the same Formgong form. The service does not call an AI model and stores no project data on DDC infrastructure unless the visitor explicitly submits the handoff form. Its print stylesheet produces a clean A4 document with the DDC print header/footer, hides interactive controls and keeps long result sections on continuous pages instead of forcing empty intermediate pages.
- `assets/` contains the canonical wordmark, favicon, the original DDC icon sprite and approved monochrome project hover imagery. `assets/ddc-wordmark.svg` is the only Mincho rendering of the d.d.c. mark.
- `design.md` is the source of truth for visual language, responsive behavior, content constraints, accessibility, and privacy decisions.
- `llms.txt` summarizes the public site and Journal for LLM discovery; page-level metadata and canonical HTML remain the factual source.
- `automation/blog-autoposting/` is the source-controlled draft pipeline for the future Journal. Its primary category is `business-ai` / «Практика бизнеса и ИИ»; automation must keep output in `draft` and require human-approved pull requests.
- `automation/journal-report/` is an independent scheduled research-and-delivery adapter. GitHub Actions runs it on Mondays at 10:00 Moscow time; it sends a review report to Telegram but cannot modify content, publish the site, or bypass human approval.
- Canonical Journal pages live in `/journal/`. The public publication set is defined by `/journal/index.html`, not by the presence of an article directory on disk. Shared `journal.css` and `journal.js` provide the design system, RU/EN switching, staggered scroll reveal, canonical metadata and article structured data. `/alternative/journal/` and the legacy `/journal/business-ai/` path contain compatibility redirects to the canonical pages. The static pages are not yet generated from the Journal JSON renderer.
- `.agents/skills/chief-editor/` is the DDC Journal editorial workflow for topic shaping, Russian-first drafting, expert-level rewriting, fact/claim review and final editorial acceptance. Its primary audience is thoughtful business and creative readers without an engineering background, so technical depth must be expressed in clear Russian; English jargon is used only when necessary. It complements, but does not replace, the publication safety rules in `devdroid-blog-publisher`.
- The homepage embeds the SVG symbols it uses directly in `index.html`; all homepage icon references resolve to local `#i-*` symbols. This keeps every icon available when `index.html` is opened as a local file. `assets/ddc-icons.svg` remains the canonical source shared by the other public pages.

## Design and interaction language

- Editorial project-document system: warm paper, near-black ink, one signal-orange accent, asymmetric grids, dark technical bands, strict rules, no gradients, shadows, glass effects, or decorative rounding.
- Helvetica Neue/Arial/system sans is used for display, body and controls; SFMono-Regular/Consolas monospace is limited to navigation, metadata, states and technical labels.
- Cards are structural groups formed by rules, not floating surfaces.
- Icons use the original 32-unit DDC sprite at role-specific 22–56 px sizes with non-scaling strokes.
- Motion uses a 650 ms clipped heading reveal and a 500 ms fade/settle for grouped content. Project captures become visible on hover or keyboard focus. Reduced motion removes transforms, clipping, delays and smooth scrolling.
- Preserve semantic landmarks, one H1, skip link, visible focus, keyboard/Escape behavior, mobile menu scroll lock, and readable content measure.
- Responsive reference widths are 320, 360, 390, 768, 1024, 1440, and 1920 px, plus short laptop viewports. Headings must not split words to preserve a composition.

## Journal publication gate

- A file at `journal/<slug>/index.html` is not a published article. Treat it as prepared or draft until the Journal index and discovery surfaces are updated in the same change.
- For every article approved for publication, update all public integration points together: the visible featured/story link in `journal/index.html`, the RU and EN card copy in `journal/index.html#journal-copy`, the `ItemList` JSON-LD in `journal/index.html`, `sitemap.xml`, `llms.txt`, and contextual `related` links between public articles.
- Deferred articles may remain on disk, but they must not appear in the Journal index, `ItemList`, sitemap, `llms.txt` or related cards of public articles.
- Validate `#journal-copy`, JSON-LD, i18n-key parity, source links and `git diff --check` before release. After deployment, verify that the article URL and its Journal card return from production; until then describe it as prepared, not published.

## Privacy and integrations

- Yandex Metrika counter `110906380` loads only after explicit analytics opt-in.
- Necessary local storage is limited to language and analytics choices.
- Form consent is a separate required checkbox. Formgong receives the submitted contact and project fields, stores submissions in the EU for up to 30 days under the current setting, and forwards them to the owner's verified email and Telegram chat. The Formgong access key is public by design and may remain in `index.html`; no Telegram bot token or private Formgong API token may be placed in the repository or frontend.
- The Formgong form is restricted to the `devdroidclub.site` origin and has Telegram connected. If form delivery, retention or analytics changes, update the policy and verification documentation in the same release.
- Do not invent metrics, clients, testimonials, awards, team size, outcomes, deadlines, or promises.
- Case pages are client-facing. Never publish QA, audit, verification, validation, evidence-grid, “confirmed / unconfirmed” or “not published without verification” copy in the case template. Keep that material in internal reports and source notes. Publish only finished client copy and never add conversion, revenue, adoption, business-impact or delivery-duration claims without evidence and owner approval. The Vokrug Doma case remains a content prototype until a production launch, current photography and service/legal facts are confirmed.
- Before every public release, scan the rendered public pages for QA/audit/verification commentary and remove it. Internal test evidence belongs in QA reports, not in production UI copy.

## Development and deployment

- Local preview: run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000/`.
- Fast static check: `git diff --check`; UI changes also require scoped browser/console, keyboard, RU/EN, responsive, and reduced-motion checks proportional to risk.
- Git: branch `main`, remote `origin` = `https://github.com/devdroidclub/devdroidclub.github.io.git`.
- Production is published by GitHub Pages from `main`; `CNAME` binds `devdroidclub.site`.
- Commit, push, deployment, and production changes require explicit authorization in the current task.
- For blog research and publication, follow `.agents/skills/devdroid-blog-publisher/SKILL.md`; a content task does not authorize a redesign.
- Blog automation assets are managed from VS Code in `automation/blog-autoposting/`. n8n credentials and API keys must remain in n8n's credential store and must never be exported into the repository.
- Scheduled report credentials live only in GitHub Actions secrets (`OPENAI_API_KEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`). Never log or commit their values.

## Progressive discovery

Use: DDC global rules → this file → files directly around the task → implementation → scoped QA. Do not reread or audit the whole repository for a focused task. Expand only when a concrete dependency or risk requires it, and add only newly confirmed durable knowledge here.

## High-level history

- 18 July 2026: initial one-page site, content and social links, early design system/mobile work, custom-domain experiments, portfolio and blog work.
- 19–20 July: production fixes, services/product-studio repositioning, continuous-scroll redesign, canonical wordmark, RU-first typography, desktop/mobile navigation, and GitHub Pages domain configuration.
- 21 July: custom domain reconnection/HTTPS work, Yandex Metrika with consent/privacy UI, form/contact polish, favicon, and typography experiments that were deliberately reverted to the established system.
- 30 November 2026: released the approved editorial Product Dossier from `/alternative/` to production `/`, connected it to the canonical Journal, added root SEO/structured data, moved canonical icons and project captures into shared assets, and retained `/alternative/` as a compatibility redirect. GitHub Pages now enforces HTTPS; Yandex Webmaster ownership was verified and the root, Journal section and three articles were queued for reindexing. Yandex Metrika `110906380` was verified to load only after analytics consent. The contact brief moved from a local `mailto:` draft to a hosted Formgong submission with native validation, inline success/error states, honeypot protection, domain restriction and verified delivery to the owner's email and Telegram chat.
- 1 December 2026: added the interactive Product Dossier MVP at `/dossier/`, linked it from the homepage, Journal and sitemap, and validated four scenarios, result generation, PDF output, keyboard/reduced-motion behavior and the optional Formgong handoff locally. It is not yet deployed to production.
- 3 December 2026: released the Product Dossier with Inter Tight typography, the recommended next step and export actions at the top of the result, state-specific recommendations inside the existing-product scenario, evidence-based confidence labels, mobile sticky progress/back controls and an edit-answer review. Added three bilingual Journal articles covering AI agents, real AI cost and dashboards-to-decisions, and updated the three earlier articles with dated changes. GitHub Pages served the exact release files, the production SEO audit scored 100/100 across nine pages, and Yandex Webmaster queued the Dossier, Journal index and six article URLs for reindexing.
- 3 December 2026: added the case-study hub and three bilingual project pages covering Arena Solntsevo, TLK / PacificLog and Vokrug Doma. Arena is described as a website first created from scratch, later redesigned and continuously developed with DDC. The pages use a shared editorial dossier system, link from the homepage and global navigation, and explicitly separate confirmed scope from unverified outcomes. Vokrug Doma is labelled as a content prototype, not a launched website.
- 3 December 2026: aligned Dossier typography with the rest of the public site, rewrote its hero and explanatory copy, fixed result links to the relevant cases, added the current Dossier navigation state and expanded static internal links and FAQ structured data.
- 4 December 2026: replaced the public Product Dossier concept with the `/project/` “Начать проект” intake, retained `/dossier/` only as a noindex compatibility redirect, updated site-wide navigation, CTA and sitemap links, and removed public evidence/verification blocks from all case-study templates. Reworked the Project copy around the headline «Определите проект до начала разработки», removed the unsupported keyboard hint and replaced internal analytical terms with plain business language.
- 4 December 2026: simplified the Project handoff to «с DDC», replaced the visible and structured-data AI FAQ with practical questions a business reader would ask, and fixed the default print/PDF layout. The A4 result now keeps headings with content, fits typical and long plans on two pages, removes UI-only controls from print and includes a document header/footer.
- 4 December 2026: simplified the homepage hero to one primary action, «Собрать план проекта». The desktop project-start block presents task, solution and product through a short internal scroll with a moving orange rail; the closing «Начать проект» action appears at the end of the list while the experience line and wordmark stay fixed. Mobile uses a compact PDF note and moves the case-study link into the projects section. Contact remains a standard navigation link. RU/EN Chromium checks passed at 360, 390, 768, 1024, 1280, 1440 and 1920 px without horizontal overflow.

## Migration notes and known follow-ups

The obsolete `ddc-claude-setup` was removed because it described an English-first two-page architecture that conflicts with the current single-file RU-default implementation. Shared Claude role memory lives only in `.claude/agent-memory/<agent-name>/`; private local notes belong in ignored `.claude/agent-memory-local/`.

Do not add case outcomes, metrics or client quotes without owner verification. The current monochrome project captures are visual evidence, not proof of unstated results.

## Product context

Before making changes to positioning, copy, homepage structure,
services, cases, CTA, Journal, or other product-facing content, read:

- `docs/product/DDC_PROJECT_MEMORY.md`
- `docs/product/DDC_CONTENT_ARCHITECTURE_V2.md`

`DDC_PROJECT_MEMORY.md` contains persistent product context and positioning rules.
`DDC_CONTENT_ARCHITECTURE_V2.md` is the current homepage content specification.

Do not invent case metrics, client results, partner roles, or portfolio claims.
If implementation conflicts with these documents, stop and report the conflict
before changing product meaning.
