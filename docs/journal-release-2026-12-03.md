# DDC production release — 3 December 2026

## Scope

- Product Dossier at `/dossier/`, including its four release-polish changes.
- Journal index and six canonical bilingual articles:
  - `first-ai-workflow`
  - `prototype-to-product`
  - `knowledge-base`
  - `ai-agents-in-production`
  - `cost-of-ai`
  - `dashboards-decisions`
- Dossier links in the homepage and Journal navigation.
- Updated sitemap and LLM discovery manifest.

## Dossier release polish

- The recommended next step and export/edit actions now appear directly after
  the task summary.
- Existing-product recommendations differ for unknown journey loss, known
  technical limits, relaunch, fragmented systems and a live product.
- Confidence states are evidence-specific instead of using a generic strength
  score.
- Progress and Back remain sticky during mobile questions.
- “Изменить ответы” opens a seven-row review and rebuilds the dossier after one
  answer changes.
- Inter Tight Latin and Cyrillic subsets are bundled locally under the SIL Open
  Font License.

## Editorial release

The three new articles cover agent autonomy, the real cost of AI deployment and
the gap between dashboards and decisions. The earlier articles retain their
publication date and received dated content and source improvements.

## Validation

- Static validation: six article JSON payloads, JSON-LD, canonical URLs, source
  lists, RU/EN i18n keys and Dossier navigation passed.
- Chromium: six articles in RU/EN at 320, 390, 768, 1440 and 1920 px; no
  horizontal overflow, clipped text, broken images, console errors or failed
  local resources.
- Mobile menu and Escape passed on every article.
- Reduced motion leaves all article content visible.
- Source links use HTTPS. Two publisher sites block automated HEAD/GET checks
  with 403/429 while remaining ordinary source pages; other listed sources
  returned successful responses.
- Dossier scenarios and release-polish behavior are covered by its separate
  Chromium report.

## Release boundary

- Published to GitHub Pages from commit `1962ace`.
- Production returned the exact local bytes for the homepage, Dossier, Journal
  index, six articles, sitemap and LLM discovery file.
- The production SEO audit scored 100/100 with no issues or warnings across nine
  pages.
- Yandex Webmaster accepted the Dossier, Journal index and all six article URLs
  into the reindex queue on 3 December 2026 at 22:08 Moscow time.
- Local QA artifacts and temporary audit files were not release content.
