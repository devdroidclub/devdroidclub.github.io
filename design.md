# Design — devdroid.club

Locked design system for the DDC commercial site. Amend intentionally; the
single-file build in `index.html` is the implementation source of truth.

## System

- Genre: modern-minimal editorial project system with a warmer, more
  authoritative commercial tone.
- Macrostructure: asymmetric product narrative organised as project documents,
  capability bands, process steps and an editorial Journal.
- Position: digital product studio; one responsible product
  partner assembling trusted specialists around the actual challenge.
- Audience: thoughtful business, product and creative readers without an
  engineering background. Technical depth stays concrete and visually calm;
  unnecessary anglicisms and engineering jargon are removed.
- Navigation: sticky three-zone utility rail with the canonical wordmark,
  primary section links, RU/EN and a signal-orange CTA. On narrow screens it
  becomes a compact top bar with an outlined Menu control.
- Theme: warm paper, near-black ink, one signal-orange accent and dark technical
  bands. No gradients, glass effects, drop shadows or decorative rounding.
- Surface: full-width document with no outer frame. Content is constrained by a
  gutter and a 1560px maximum width, while colour bands and rules stay full bleed.

## Tokens

```css
:root {
  --canvas: #f2f0e9;
  --paper: #faf9f5;
  --paper-deep: #e8e5dc;
  --ink: #11110f;
  --ink-soft: #2b2a26;
  --muted: #6b6961;
  --line: rgb(17 17 15 / 15%);
  --line-strong: rgb(17 17 15 / 32%);
  --signal: #f05b2a;
  --signal-ink: #ee5424;
  --signal-text: #bd3d15;
  --focus: #a62f0b;
  --sans: "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif;
  --mono: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
}
```

Spacing, display scale, heading scale, body scale and the 76px header are
responsive CSS tokens. Components consume tokens; colour and font values do not
appear ad hoc outside the token block.

## Typography

- Display, body and controls: Helvetica Neue / Helvetica / Arial / system
  sans-serif.
- Brand accent: the canonical `assets/ddc-wordmark.svg` contains the Mincho
  `d.d.c.` wordmark. Use this asset in the header and footer; do not recreate
  the mark as live page text or pair it with a second DDC title in the footer.
- Display and body remain Helvetica Neue / Arial in both languages so the
  hierarchy is consistent and Cyrillic never falls into an uncontrolled face.
- Navigation, metadata, field labels and compact states: SFMono-Regular /
  Consolas / Liberation Mono / Menlo.
- Body copy is at least 16px on mobile, with a 55–75-character reading measure.
- Supporting copy is generally 17–21px. Metadata and form labels are 11–14px
  with functional rather than decorative role.
- Major headings are tightly tracked, upright, left-aligned and allowed to wrap.
  Hero display scale is `clamp(52px, 6vw, 116px)`; section headings use
  `clamp(38px, 4.8vw, 78px)`.
- Major headings wrap only at spaces; never split a word to satisfy a narrow
  editorial column. Reduce the responsive display size before breaking words.
- Hero and contact use explicit line wrappers and break at compositionally
  intended points. Mobile stacks heading, description and actions in reading
  order.
- Mono is never used for long paragraphs.

## Components

- Primary CTA: rectangular signal-orange action with ink text. A dark alternative
  is used inside inverse sections; both have a minimum 50px height.
- Secondary CTA: open text link with a bottom rule and an outward arrow.
- Cards are structural groups formed by grids, borders and tonal fields rather
  than floating surfaces.
- The homepage pairs one signal CTA for the project plan with a dark
  project-start block on desktop. Its task, solution and product stages scroll
  into a closing CTA above a fixed experience line and wordmark; a signal rail
  tracks the position. On narrow screens the CTA and its short PDF note lead
  into selected work. Contact is a standard navigation link, and the case-study
  hub is linked from the selected-work heading.
- Selected work contains Arena, TLK/PacificLog and Vokrug Doma in an asymmetric
  editorial grid. Each cover reveals an approved monochrome project capture on
  hover or keyboard focus; captions and partner attribution remain readable.
  Every project connects to a longer `/cases/<project>/` case study and, where
  verified, to its public website.
- Case pages extend the editorial project language into project narratives:
  large monochrome project capture, dark facts panel, context and decision
  sections, a signal-orange product-flow band, a closing statement and a
  related-project footer. `cases/cases.css` reuses the
  Journal header/footer primitives rather than introducing a second global
  navigation system.
- Capabilities use open rows that turn into dark signal rows on hover/focus.
  Project, AI, process, engagement and principle groups use the original DDC
  icon system rather than decorative numbering.
- `assets/ddc-icons.svg` is the canonical sprite. It uses a 32-unit,
  4-unit-aligned canvas, square terminals and filled punctuation-derived nodes.
  Icons scale through role-specific sizes while strokes remain optically stable.
- The footer is a compact inverse utility block: a 152px wordmark with the
  `devdroid.club` signature, four navigation/contact groups, copyright and
  privacy access.
- Contact uses a full bleed signal-orange field, icon-only Email and Telegram
  actions with accessible names, and a paper-coloured brief. Email and consent
  are required; other fields are optional and do not carry optional badges.
  The brief posts asynchronously to Formgong and replaces itself with a
  paper-coloured success state that offers Telegram and a clean reset.

## Motion

- Section headings use a 650ms clipped reveal. Repeated content groups use a
  500ms opacity plus 12px settle with 35–70ms stagger, capped after six items.
- Project captures reveal on hover and keyboard focus only on fine pointers;
  touch layouts keep the base cover and metadata readable.
- No letter-by-letter typing, automatic carousels, cursor replacement or
  perpetual motion.
- `prefers-reduced-motion` removes transforms, clipping, delays and smooth
  scrolling, and leaves every content group visible.

## Content constraints

- No fabricated metrics, testimonials, clients, awards, team size or promises.
- Arena and TLK may use their existing public links. Do not add outcomes,
  metrics or details without owner confirmation.
- Case pages do not expose QA, audit, verification or evidence-grid copy.
  Vokrug Doma is presented as a content prototype until a public production
  launch is confirmed; do not describe it as a live site.
- Telegram bot stays generic until a verified public case is supplied.
- Preserve the established email, Telegram and GitHub contacts.
- Russian is the default language; an explicitly saved English preference is
  respected on later visits.
- The Journal is part of the public product narrative. It uses Russian-first
  editorial copy for thoughtful business and creative readers and avoids
  unexplained engineering jargon and unnecessary anglicisms.

## Privacy and analytics

- The operator is shown as provided by the owner: Стасив С.В., Москва,
  `stas.stasiv@gmail.com`.
- The personal-data policy is available from the form and the footer in a
  square, native dialog that follows the site's paper-and-ink system.
- Keep the first-visit notice compact and service-like: a small label, one
  explanatory sentence and the decision controls. Do not use a display-sized
  consent headline.
- Keep the notice provider-neutral in its visible summary; provider details
  remain explicit inside the legal policy.
- Contact actions in the header and contact section use the same square email
  and Telegram icon language. Their accessible names and title text preserve
  the destination details without adding visual noise.
- The footer keeps a compact wordmark and exposes navigation, expertise,
  contact and privacy as plain links.
- Form consent is a separate required checkbox. It must not be folded into the
  submit button label or treated as implied by submission.
- Formgong is the processor for website briefs. It stores submissions in the
  EU for up to 30 days under the current setting and delivers them to the
  owner's verified email and Telegram chat. The public Formgong access key is
  not a secret; bot tokens and private API tokens must never enter the frontend.
- The hosted form is restricted to `devdroidclub.site`. The site uses no
  in-browser Telegram token, separate application backend or local submission
  database.
- Yandex Metrika counter `110906380` is optional. Its script, Webvisor and
  clickmap must not load until the visitor explicitly allows analytics.
- Closing the first-visit notice means "necessary settings only". Store the
  decision locally and do not show the notice again unless site data is cleared.
- Necessary local storage is limited to the language and analytics choice.
- If the form delivery mechanism or analytics provider changes, update the
  policy and consent wording in the same release.

## Accessibility and responsive

- Semantic landmarks, one H1, logical H2/H3 structure, skip link.
- Visible focus states, keyboard-operable language switch and menu, Escape close.
- Mobile menu locks document scroll while open.
- Both `html` and `body` use `overflow-x: clip`.
- Test at 320, 360, 390, 768, 1024, 1440 and 1920px.
- Same-page hash links and the `/alternative/` compatibility redirect keep old
  service links from becoming dead ends on GitHub Pages.

## Provenance

- DDC identity: existing project, canonical Mincho wordmark and owner-authored
  icon direction.
- Awwwards and CargoKite informed hierarchy, object-led composition and restrained
  content motion. No reference imagery, layout or brand asset was reproduced.
- Isadora informed the contact composition and form clarity. The implementation
  remains visually and verbally specific to DDC.
- Frost Ember: positioning principle only — one integrated product partner
  instead of separate executors.
- The approved Product Dossier was promoted from `/alternative/` to `/` on
  30 November 2026.

## Historical terminal-system context — superseded 30 November 2026

The date-stamped notes below preserve the project history. Where they conflict
with the active System, Components, Motion or current Product Dossier sections,
the current sections above take precedence.

### Content hierarchy — local iteration 13 October 2026

- Shared CSS tokens: `--type-section` (32–44px desktop, 26–32px mobile), `--type-accent` (40–56px desktop, 30–40px mobile), `--type-item` (22–28px desktop, 20–24px mobile). Hero remains the main display level.
- Section and item headings use sentence case with medium weight. Source translations remain intact; presentation retains acronyms and technical terms.
- Capabilities keep all seven descriptions and results visible without accordion interactions or fixed card heights.
- Process uses four stages connected by a rule: four columns on desktop, two on tablet, a vertical sequence on mobile. Stage reveal reuses the existing primitive, with 50ms desktop increments and no mobile delay. Reduced motion removes transforms and delays.
- Operating Model retains its explanatory column and numbered list; no content or section order changed.

### Spacing, motion and footer — local iteration 13 October 2026

- Section padding uses `--section-space`: 56–88px desktop/tablet and 48px mobile. Header-to-content gaps are 32px desktop and 24px mobile.
- Hero spacing is content-driven; fixed viewport minimum height is removed.
- Footer keeps the canonical wordmark, all capability/navigation links, contact destinations, copyright and privacy access. Contact links include text labels; focus uses paper color on the dark background.
- Hero groups, section headings, content groups and footer columns reuse a once-per-element 12px settle + opacity reveal, 450ms with the existing easing token. Short 50–100ms group staggering indicates reading order. Focused content becomes visible immediately.
- Reduced motion removes transforms/delays and also disables smooth hash navigation. Preference changes are handled at runtime. No new assets or dependencies were introduced.

### Contact form origin — Isadora reference adaptation, 13 October 2026

- Contact keeps the paper-and-ink palette and native form controls. Inputs, selects and textarea use open surfaces with bottom rules and persistent labels; visible focus outlines are retained.
- Three fieldsets separate personal contact details, project parameters and task description. Desktop uses two columns within field groups; mobile reads in one column. A fine divider separates the introductory copy from the form on desktop.
- Direct Email and Telegram links have visible destination text. The email field is labelled Email because its native type is email; Telegram remains a separate direct channel.
- Required fields and consent remain required. Selects start with explicit empty prompts. Language changes preserve selected indices and typed text; consent wording and form delivery help are translated RU/EN.
- The original interaction opened a prepared email draft. This was superseded
  on 30 November 2026 by the hosted form-delivery flow below.
- Reference: `https://isadoradigitalagency.com/contact`, reached through the supplied `/i` page's Let's Talk link because `/i` displayed 404. The adopted elements are the open fields and clear form grouping, adapted to DDC branding.

## Product Dossier origin — created 21 October, promoted 30 November 2026

- The direction was first evaluated under `/alternative/`. On 30 November 2026
  it replaced the terminal-styled root and became the canonical `/` page;
  `/alternative/` is now a minimal noindex compatibility redirect.
- Direction: editorial product dossier rather than a terminal-prototype skin.
  The page uses a full-bleed canvas, an asymmetric editorial grid, product
  dossiers, a single signal-orange action colour and dark technical bands.
- Brand continuity: the canonical Mincho wordmark, Helvetica display type,
  monospace metadata, Russian-first copy, the approved project-scope language,
  partner attribution and paper/ink foundation remain intact.
- Reference study: Awwwards and CargoKite informed hierarchy, object-led
  composition and restrained motion. No reference imagery, layout or brand
  asset is reproduced. Typographic dossiers are supplemented with approved
  monochrome project captures rather than simulated UI proof.
- The homepage preserves RU/EN switching, keyboard/Escape menu behaviour,
  reduced motion, privacy policy and opt-in analytics. At 360–1920px there is
  no horizontal overflow.
- The Product Dossier uses the original 25-symbol DDC icon system in
  `assets/ddc-icons.svg`. The system is built on a 32-unit,
  4-unit-aligned canvas with a 1.6 primary stroke, 1.1 detail stroke, square
  terminals and filled nodes derived from the punctuation in `d.d.c.`. Icons
  describe product states and capabilities. Item-level numbers
  are not repeated beside icons anywhere; only section-level navigation indices
  remain. Icon markers use a larger scale in content rows and the section
  labels are set slightly larger for faster scanning. `alternative/icons.html`
  is the local noindex specimen sheet and includes optical-size tests.
- Alternative selected work now covers Arena, TLK/PacificLog and Vokrug Doma.
  TLK includes website development and branded service iconography in addition
  to the Logistics Handbook. Vokrug Doma is presented as full-cycle website
  development including logo and brand design. Emojily is linked as partner
  expertise, without merging its public author metadata with partner identity.
- Large empty fields on the alternative use the canonical wordmark as a low
  contrast background through the reusable `ddc-watermark` treatment. It is
  applied to the AI band, partner panel and contact field; it is hidden from
  assistive technology and sits below all content. The former decorative `AI`
  background letter has been removed.
- Contact form content fields are optional; email and personal-data consent are
  required. The decorative `PDF / 01` label is removed.
- Russian locale uses Russian interface labels and explanatory copy throughout;
  only names, acronyms and technology terms remain in Latin. Hero service chips
  are rendered as a plain metadata line rather than button-like boxes. The
  decorative dossier sequence `01–03` is removed, while section-level indices
  remain.
- Founder expertise is distributed through existing content rather than a
  separate personal profile: the dossier states 11+ years in IT projects and
  product/team/delivery focus; the operating model carries end-to-end delivery,
  budget, timelines, quality, integrations and sports Big Data/API context;
  contact refers to DDC’s product lead without publishing a personal name.
  Personal data from the source resume (name in page copy, birth date, address,
  phone, private email or photo) is deliberately excluded.
- The alternative footer uses the canonical `d.d.c.` wordmark with
  `devdroid.club` set directly below as the brand signature. The separate
  descriptive sentence is removed; the draft monogram is not used because it
  would replace rather than extend the established brand mark.
- Selected-work covers expose a real first-screen screenshot on hover or
  keyboard focus. The captures are stored locally in grayscale and treated as
  monochrome background evidence: multiply on light covers, inverted screen on
  the dark TLK cover. The title and project metadata remain above the image;
  screenshots are decorative to assistive technology and use lazy loading.
- Scroll-reveal uses two primitives: a 650ms clip reveal for section headings
  and a 500ms opacity plus 12px settle for content groups. Approach items,
  project cards, partner cards, capability rows, AI cards, model and process
  steps, engagement rows, principles and journal entries reveal once with
  35–70ms within-group delays, capped after six items. Both use the existing
  strong ease-out token; reduced motion removes clipping, transforms and delays.
- On desktop, process icons sit above each step at 44px. At tablet and mobile
  widths they move into the previously empty right side of each step and scale
  to 46–50px, balancing the single-column composition without adding another
  marker or card.

## Product Dossier UI polish — 24 November 2026

- Removed decorative section numbers and the hero's `/ 01`; legal section numbering and factual quantities are unaffected.
- The promoted page uses its original type system: Helvetica Neue for display,
  body and controls; SFMono-Regular for metadata and technical labels; the
  canonical Mincho SVG wordmark. Later Golos Text and Inter Tight experiments are
  not part of the active page.
- Metadata and form labels are 13–14px; supporting descriptions are generally 17–19px, with 16px dossier descriptions.
- Content icons use role-specific 44–56px boxes on desktop and 38–50px on mobile. Inline icons remain 22–28px. Non-scaling strokes are applied directly to SVG shapes so enlarging icons does not thicken their lines.
- The signal contact block uses 56px icon-only Email/Telegram actions, with accessible names and visible keyboard focus. Actual destinations are unchanged.
- Optional-field badges have been removed. Email and consent remain required as in the current implementation; other brief fields remain optional. This supersedes the earlier description that only consent was required.
- During preview the page retained `noindex,nofollow`; promotion removed it,
  added the canonical root URL and Organization/WebSite structured data.
  OG/Twitter metadata follows RU/EN. The shared sitemap lists documents only,
  without section fragments.

### Verification for the 24 November polish

- Chromium: RU/EN at 360, 390, 768, 1024, 1440 and 1920px; no document overflow or clipped checked headings/captions. Both local font subsets loaded. Optional badges and decorative numbers absent in both locales.
- Email and consent validation, policy open/Escape, mobile menu/Escape, normal reveal, reduced motion and keyboard contact focus passed. Monochrome project shots still show at hover opacity .38 and focus opacity .32. No recorded page errors or failed resource requests.
- Four public portfolio links returned HTTP 200 on 24 November. XML for the sprite and sitemap is valid; inline JS syntax and git diff --check pass.
- Token contrast: muted/canvas 4.82:1, ink/signal 5.61:1, signal/ink 5.61:1, signal-text/paper 5.19:1. This is scoped measurement, not full WCAG certification.
- Safari/Firefox, real mail-client handoff and post-deployment indexing were not
  tested at that stage. The local promotion now includes the shared assets,
  canonical root metadata and root indexability. No deployment or remote
  settings have been changed.

## Journal release pages — 30 November 2026

- Canonical Journal pages live in `journal/`. Three article pages are linked from
  the section: `first-ai-workflow/`, `prototype-to-product/` and
  `knowledge-base/`. The section is linked from the current root homepage
  navigation and footer.
- The homepage and Journal share the Product Dossier type system: Helvetica
  Neue for content and controls, SFMono for metadata, and no external font or
  framework dependency.
- The section uses a typographic lead story, a two-column secondary story index, dark editorial topic bands and a signal-orange conversion block.
- The article uses a large article header, a typographic orange cover, sticky desktop contents, a 760px reading measure, an inverse callout, a closing CTA and related-card structure.
- Pages support RU/EN, visible keyboard focus, reduced motion and responsive layouts from 360 to 1920px. Articles show publication date, reading time, author and related content without template-preview labels.
- Story groups and article body sections use the shared once-only reveal observer with 55ms sequential delays capped after eight items. Related cards link to the other published articles. Reduced motion removes transforms and all delays.
- Canonical and Open Graph URLs point to the `/journal/` release routes. Journal and article pages include JSON-LD; `robots.txt`, `sitemap.xml` and `llms.txt` describe the public Journal surface.

## Hosted contact form — 30 November 2026

- The contact brief posts to Formgong at `https://formgong.com/submit`. The
  public `fk_…` access key is safe to expose; Telegram credentials and private
  provider tokens stay in the hosted dashboard.
- The form keeps native HTML validation, requires email and personal-data
  consent, uses a visually hidden `botcheck` honeypot, submits with `fetch`,
  blocks duplicate clicks while sending and keeps the non-JavaScript form action
  as a fallback.
- A successful response replaces the brief with an inline success card and
  focuses that state for assistive technology. A failed request keeps the
  entered data, shows a localized error and re-enables the submit action.
  “Send another request” returns to a clean form.
- Formgong is configured to send each accepted brief to the owner's verified
  email and connected Telegram chat. Only `devdroidclub.site` is an allowed
  form origin. The current retention setting is 30 days.
- Local Chromium tests covered empty and invalid submissions, a mocked success,
  a mocked server error, reset, RU/EN, desktop and 390px mobile layout, focus
  management and the submitted payload. A real Formgong request returned
  `success: true`, and the delivered test message was visually confirmed in
  Telegram.

## Interactive Product Dossier — 1 December 2026

- `/dossier/` turns the homepage's Product Dossier visual language into a
  working pre-sales product. It has a separate semantic page, stylesheet and
  dependency-free script rather than an embedded marketing widget.
- Four scenarios cover a new product, an existing product, AI/process automation
  and knowledge products. Seven decisions move from an outcome sentence through
  audience, current state, evidence, constraint, uncertainty and a pre-mortem
  risk.
- A black live dossier fills in beside the questions. It reuses the warm-paper,
  signal-orange, ruled-list, mono-metadata and Mincho-wordmark system. The map
  uses "Проверить / Уточнить / Есть опора" language instead of a numeric project
  score.
- The deterministic result contains known facts, assumptions, things to verify,
  a likely failure mode, a protective first action, a confidence map, a
  recommended next stage and five project-specific questions. It can be copied,
  printed as A4/PDF or started again.
- The optional Formgong handoff carries the generated dossier into the same
  verified email and Telegram delivery path as the contact form. No output is
  stored on DDC infrastructure unless the visitor submits it.
- Motion is limited to a 220ms question entrance, a 320ms progress transform
  and a 300ms confidence transform. Repeated hover/selection motion is avoided.
  `prefers-reduced-motion` removes movement. Keyboard radio selection, focus
  transfer, skip navigation, visible focus and native validation are supported.
- The main navigation, hero dossier panel, Journal navigation and Journal CTA
  link to `/dossier/`. The route is included in `sitemap.xml`, `llms.txt` and
  WebApplication/BreadcrumbList structured data.
- Local Chromium QA covered all four generated results, 320–1920px layout,
  back/continue navigation, reset, copy, print/PDF, Formgong handoff, reduced
  motion, keyboard operation and 200 responses from every connected public
  route. No page errors, broken resources or horizontal overflow were found.

### Dossier typography preview — 3 December 2026

- The local `/dossier/` route uses variable Inter Tight for headings, interface
  actions and descriptive labels. The body uses the existing system sans stack.
  Mono marks the dossier identifier and question counters.
- The Latin and Cyrillic WOFF2 subsets are served from the former font path
  now preserved at `project/fonts/` with the
  bundled SIL Open Font License. UI labels and actions are grouped around
  12–14 px, with tighter tracking reserved for display headings.

This Inter Tight preview was superseded later on 3 December 2026 by the shared
site typography alignment below.

### Dossier typography alignment — 3 December 2026

- Dossier now uses the same Helvetica Neue/Arial/system stack as the homepage,
  Journal and Cases for display, body copy, navigation and actions. Metadata,
  progress labels and dossier identifiers use the shared monospace stack.
- Inter Tight is no longer declared or requested. Historical font files remain
  in `project/fonts/` but add no runtime requests.
- Display headings use the site's 500 weight, compact leading and tighter
  tracking. Interface labels use 10–11px mono treatment instead of a second
  sans-serif voice.
- Result recommendations now link directly to the relevant case study.
  Automation links to the Cases index. The Dossier page also exposes Cases in
  the hero and footer, and identifies itself in the main navigation.
- Dossier metadata and structured data now describe the seven-question project
  review, with a visible FAQ matched by FAQPage structured data.

### Project intake — 4 December 2026

- The public `/dossier/` concept was replaced by `/project/` — «Начать проект».
  It keeps the seven-question guided flow but frames the experience as a service
  intake rather than a project dossier.
- The result is a “предварительный план проекта”: intended result, users, current
  state, constraints, main risk, next step and questions before launch. Project
  scenario identifiers use `P—01` through `P—04`.
- Header, hero, working panel, review, handoff, success state, FAQ and metadata
  use project language throughout. Scenario results link to the relevant case
  study or the Cases index.
- The primary headline is «Определите проект до начала разработки». Customer
  copy avoids “ясная рамка”, “стартовая карта”, “карта уверенности”,
  “основания” and “сценарий провала”; those concepts are shown as “понятный
  план”, “что уже известно”, “на чём это основано”, “главный риск” and
  “следующий шаг”.
- Keyboard hints are rendered only when the actual interaction has been tested.
  The unsupported Tab/Space/Enter instruction was removed.
- `/dossier/` remains only as a noindex compatibility redirect to `/project/`.
  The main site navigation, Journal, Cases and homepage CTAs point to the new
  route, and the sitemap lists only `/project/`.
- Client-facing case pages no longer include the `05 / Доказательства` block,
  verification grids, “confirmed / unconfirmed” notes or audit commentary. That
  material belongs in internal QA reports, not in published templates.

### Dossier release polish — 3 December 2026

- The generated recommendation now follows the task summary immediately.
  A4/PDF, copy and answer-editing actions sit beside it, so the mobile result
  exposes the next step and useful actions before the long rationale.
- The existing-product branch now makes distinct recommendations. Unknown
  journey loss recommends path research; known technical limits recommend a
  scoped dependency review and minimal measurable change. Other states map to
  relaunch, multi-system or live-product diagnostics.
- Confidence labels describe each dimension rather than assigning a generic
  “foundation” state. The goal can be formulated, the audience selected, the
  current point fixed, evidence confirmed or still hypothetical and
  manageability clear or blocked.
- On screens up to 900 px, progress and the Back control stay visible while
  moving through questions. “Изменить ответы” opens a seven-row review; editing
  one answer regenerates the dossier without repeating the full sequence.

## Journal six-article release — 3 December 2026

- The Journal now has six bilingual articles. The new edition adds
  `ai-agents-in-production`, `cost-of-ai` and `dashboards-decisions`.
- The existing `first-ai-workflow`, `prototype-to-product` and `knowledge-base`
  articles were strengthened with additional practical context and source
  links while preserving their original publication date.
- Every article is reachable from the Journal index, header and footer. The
  Dossier link appears exactly once in each navigation area.
- New pages declare 3 December 2026 as publication and modification dates. The
  earlier three keep 30 November 2026 as publication date and use 3 December
  2026 as modified date.
- Sitemap and LLM discovery files include all six canonical article URLs. The
  source lists expose direct HTTPS references and distinguish primary evidence
  from secondary analysis where the topic requires it.
- The release was published to GitHub Pages on 3 December 2026. Production
  matched the release files byte-for-byte; Chromium checks and the nine-page
  production SEO audit passed without findings.

## Root promotion verification — 30 November 2026

- The approved `/alternative/` source replaced the stale root `index.html`.
  Paths now resolve to canonical `assets/` and `journal/` locations; the old
  terminal template, "current version" footer link and preview labels are gone.
- `/` declares `index,follow`, canonical `https://devdroidclub.site/`, Open Graph
  URL and valid Organization/WebSite JSON-LD. `/alternative/` is noindex and
  redirects to `/`.
- Chromium verification covered RU and EN at 320, 360, 390, 768, 1024, 1440 and
  1920px: no horizontal overflow, clipped checked content or broken images.
- Desktop/mobile navigation, Escape, skip content, project hover, privacy
  dialog, form validity, language persistence, reduced motion, Journal
  navigation, the compatibility redirect and consent-gated analytics passed.
  There were no console errors, page errors or failed resource responses.
- The full-site SEO audit covered the root, Journal index and three articles:
  84/100. Its only findings were expected localhost limitations: HTTP instead of
  production HTTPS and canonical URLs intentionally pointing to the production
  domain.
- The release was deployed to GitHub Pages on 30 November 2026. Production
  `http://` now returns a permanent redirect to `https://`, and the root,
  Journal section and three articles were accepted into the Yandex Webmaster
  reindex queue. Yandex Metrika `110906380` returned successful tag and hit
  responses after explicit consent.
- Safari, Firefox and completed indexation remain unverified. Queue acceptance
  does not prove that Yandex has indexed the pages.

## Case evidence and project-plan decision path — 4 December 2026

- Case pages may add evidence inside the existing narrative through
  `.case-detail`, `.case-deliverable` and `.case-media`. These are open
  editorial groups, not new floating cards. Existing covers keep their
  monochrome treatment; evidence media stay in their source colour unless the
  supplied asset is intentionally monochrome.
- Evidence media use intrinsic dimensions, lazy loading and readable captions.
  Each image link opens a native modal `<dialog>` at full size. Escape, backdrop
  click, close button and focus return are required; without JavaScript the same
  link opens the image directly.
- Arena includes the schedule-import story and a historical screenshot with an
  explicit validity note. TLK separates website, presentation, dictionary and
  Logistics Book evidence; the dictionary remains text-only until an approved
  export exists. Vokrug Doma shows the final SVG mark and prototype without
  claiming a live launch.
- Project Plan adds a conditional example panel beside the primary flow. It
  remains independent from the current answers and restores focus to its
  trigger.
- The “Existing product” plan uses a priority order: technical limitation →
  manual one-page journey check → integration → measurable data review. The
  selected path exposes its reason, “what to do”, “what is needed” and the
  decision criterion. Screen, copy, print and handoff content derive from the
  same result object.
- Home hero exposes three entry intents and distinguishes “Собрать план” from
  “Обсудить задачу”. The AI-cost article adds an automation-plan deep link
  while preserving its direct contact action.

## Homepage single-action hero — 4 December 2026

- The homepage hero has one primary action, «Собрать план проекта», directly
  below the short studio introduction. It supersedes the earlier three-intent
  hero treatment.
- Desktop uses the dark project-start block for task, solution and product.
  The three stages, a short outcome summary and «Начать проект» scroll
  independently; the experience line and DDC wordmark stay fixed.
- The orange rail tracks the internal scroll position and strengthens when the
  pointer is over the block or keyboard focus is inside it. The scroll region
  has its own visible focus state, a descriptive accessible name and exposes a
  current stage counter.
- Mobile removes the dark preview and keeps the compact note “7 вопросов. План
  можно сохранить в PDF.” The projects section follows immediately.
- «Обсудить задачу» is a standard text link in the main navigation. The case
  hub remains available from the projects heading instead of competing with
  the primary action in the hero.
