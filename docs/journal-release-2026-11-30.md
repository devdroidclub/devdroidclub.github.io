# DDC Journal release candidate — 30 November 2026

## Candidate

- Section: `/journal/`
- Articles:
  - `/journal/first-ai-workflow/`
  - `/journal/prototype-to-product/`
  - `/journal/knowledge-base/`
- Previous `/alternative/journal/` previews redirect to the canonical routes.
- Legacy `/journal/business-ai/` redirects to the canonical Journal index.

## Editor and product outcome

All three articles were rewritten for thoughtful business and creative readers without an engineering background. The edition starts with business consequences, replaces avoidable English jargon with Russian wording, and uses technical detail only when it changes the decision.

The Journal is linked from the primary navigation and footer on both `/` and `/alternative/`. Mobile Journal navigation has its own accessible menu with scroll lock and Escape close.

## SEO and discovery

- Each released page has `index,follow`, a self-canonical production URL, unique title and description, Open Graph and Twitter metadata.
- The Journal index has `CollectionPage` and `ItemList` JSON-LD.
- Each article has `BlogPosting` and `BreadcrumbList` JSON-LD with the 30 November 2026 publication date.
- `robots.txt` allows normal search and named AI discovery crawlers and references `sitemap.xml`.
- `sitemap.xml` contains the homepage, Journal index and three released article URLs.
- `llms.txt` describes canonical pages, audience, topics, citation rules and factual boundaries for LLM discovery.

## QA evidence

- Chromium: RU/EN at 320, 360, 390, 720, 768, 1024, 1100, 1440 and 1920px.
- Four released Journal routes: one H1, no horizontal overflow, no clipped checked text, no broken images and no failed resources.
- Journal language switch, mobile menu, scroll lock, Escape, skip link, visible focus, contents anchors and reduced motion passed.
- Main and alternative header links open the canonical Journal; both legacy Journal routes redirect to `/journal/`.
- `robots.txt`, `sitemap.xml` and `llms.txt` return HTTP 200.
- Journal core tests: 5 passed.
- Journal example schema validation: passed.
- Inline JavaScript syntax, JSON-LD parsing, sitemap XML parsing, duplicate-ID checks, internal link statuses and `git diff --check`: passed.
- Full-site SEO auditor: 84/100 locally. Remaining findings are localhost-only `NOT_HTTPS` and `CANONICAL_OTHER_URL` because the canonical production URL is intentionally different from the local test host. No content, crawlability, on-page or structured-data defects remain in the audited five pages.

## Release steps

1. Review the content and pages on the local stage.
2. Deploy the updated `journal/`, homepage navigation, `robots.txt`, `sitemap.xml` and `llms.txt`.
3. Verify production HTTPS, canonical URLs, 200 responses and Search Console sitemap processing.
4. Submit or refresh the sitemap in Search Console and Yandex Webmaster if appropriate.

## Residual risks

- Safari, Firefox and assistive-technology testing were not performed.
- Production deployment, HTTPS, Search Console and AI crawler access were not verified.
- No approved social-preview image is attached to the articles.
- The static article pages are not yet generated from the Journal JSON renderer.
