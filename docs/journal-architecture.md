# DDC Journal — product and architecture

## A. Current state

The existing `automation/blog-autoposting/` MVP provides:

- an importable n8n draft-intake workflow;
- a Russian editorial prompt;
- a version 1 draft JSON schema and dependency-free validator;
- a valid example draft;
- VS Code tasks for validation and local preview;
- a safety rule that automation may create only `draft` content.

The canonical `/journal/` route contains a public Journal index and three
hand-authored released articles with RU/EN content, canonical metadata, Article
structured data and shared editorial presentation. These pages are not yet
generated from the JSON article contract.

## B. Gaps

- There is no generic JSON-to-HTML article renderer; current public pages are
  hand-authored from the same editorial and design system.
- `business-ai` is embedded in the legacy schema and validator instead of being
  one entry in an extensible rubric registry.
- The legacy draft is an automation payload, not a complete publishing model.
- Candidate qualification, editorial QA, approval, Git operations, adapters,
  distribution, and analytics are not separate components yet.
- There is no idempotency contract or observable run record yet.

## C. Architecture

```text
source adapters
  manual | Telegram | URL | GitHub | internal | RSS
        ↓ normalize
content_candidate
        ↓ qualification
reject | backlog | draft
        ↓ research + model adapter
journal_article (draft)
        ↓ editorial QA
needs_revision | rejected | review
        ↓ human approval
approved
        ↓ Git branch + reviewable PR
published static Journal
        ↓
distribution + consent-aware analytics
```

Component boundaries:

1. **Journal core** owns rubrics, article contracts, validation, rendering, and
   publication-state rules. It knows nothing about Telegram, GitHub, or an AI
   provider.
2. **Editorial pipeline** owns candidate qualification, research provenance,
   drafting, QA, and run diagnostics. It consumes and produces core contracts.
3. **Model adapter** owns provider-specific invocation. Prompts, input/output
   contracts, validation, and provider credentials remain separate.
4. **Source adapters** normalize external input into `content_candidate`; they
   cannot publish.
5. **Publishing adapter** creates a branch/PR from approved content. It cannot
   bypass the `approved` state and never pushes scheduled output to `main`.

Core invariants:

- A rubric is data in `journal/data/rubrics.json`, not an enum compiled into the
  renderer.
- Automation cannot perform `draft → published`.
- Public builds include only `published` articles.
- Draft preview and public build are different commands and output locations.
- Source facts, DDC experience, analysis, and assumptions remain distinguishable
  in later editorial contracts.
- Stable candidate/article IDs and source fingerprints will provide idempotency
  before adapters are connected.

## D. Data contracts

### Phase 1

- `rubrics.json`: public labels, descriptions, and stable rubric IDs.
- `article.schema.json` v2: provider-neutral Journal article with localized body,
  sources, SEO metadata, lifecycle state, and timestamps.
- legacy draft v1 adapter: normalizes the existing n8n payload into article v2
  without changing the existing workflow.

### Phase 2

- `content-candidate.schema.json`: normalized source input, fingerprint,
  qualification score, decision, reasons, audience, angle, and business value.
- `editorial-review.schema.json`: content/fact/style/product/SEO checks and the
  `approved | needs_revision | rejected` result.
- `pipeline-run.schema.json`: source ID, decision trail, validation and errors,
  timestamps, without prompt secrets or credentials.

Each Phase 2 field must be consumed by qualification, QA, observability, or UI;
no speculative storage is added merely for completeness.

## E. Roadmap

1. **Journal foundation** — extensible rubrics, article v2, legacy adapter,
   static index/rubric routes, safe draft preview, SEO-ready article renderer.
2. **Editorial pipeline** — candidate → qualification → research → draft → QA.
3. **Approval and Git** — explicit approval record, branch, diff, PR, merge gate.
4. **Source adapters** — manual/URL first, then Telegram, GitHub, internal, RSS.
5. **Distribution and analytics** — only after publication is stable; reuse the
   site's consent-aware analytics boundary.

### Progress — 2026-09-08

The first safe core slice is implemented in `journal/scripts/journal-core.mjs`:

- article v2 and active rubric validation;
- explicit lifecycle transitions;
- public-build filtering (`published` only);
- legacy draft normalization that always remains `draft`;
- dependency-free CLI validation and tests.

The canonical static Journal pages and LLM discovery files were released locally
on 2026-11-30. The next slice is the owner-only Telegram adapter. It will call the core for
candidate selection and draft transitions, but will not own publication rules.

## F. Phase 1 file plan

Create:

- `journal/data/rubrics.json`
- `journal/schemas/article.schema.json`
- `journal/fixtures/article.example.json`
- `journal/scripts/journal-core.mjs`
- `journal/scripts/build.mjs`
- `journal/scripts/validate-article.mjs`
- `journal/tests/journal.test.mjs`
- generated `/journal/` and `/journal/business-ai/` static pages

Modify:

- VS Code tasks and JSON schema associations;
- Journal/automation documentation;
- sitemap and durable project architecture notes.

Keep unchanged:

- the active n8n container and its credentials;
- the legacy draft schema/workflow contract;
- the commercial homepage structure and production deployment.

## Phase 1 acceptance criteria

- Article v2 and rubric registry validate independently.
- Adding a rubric requires a registry entry, not a schema/renderer migration.
- A valid v1 draft normalizes to v2 and renders in preview.
- Invalid or unknown-rubric content fails before rendering.
- Public builds exclude `draft`, `review`, `approved`, and invalid content.
- Journal index and rubric routes have semantic empty states.
- Rendered articles contain real metadata only: title, description, canonical,
  OpenGraph, dates, and `BlogPosting` JSON-LD when the data exists.
- Existing n8n workflow remains importable and no secret enters Git.
