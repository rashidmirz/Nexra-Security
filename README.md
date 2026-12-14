# Nexra Security

Nexra Security marketing website built with Next.js, React and TypeScript. Includes product and solution pages, a searchable integration directory, static capability diagrams and responsive navigation.

## Preview

Open `site/index.html` for the portable website preview.

## Development

Requires Node.js 22.x.

```sh
npm ci
npm run dev
```

## Build and deployment

```sh
npm run build
```

The prebuild script regenerates the portable HTML pages. The production static export is written to `out/`; deploy its contents to a static web host.

## Editing

- `app/`: homepage and application styles.
- `components/`: shared navigation, product layouts, diagrams and footer.
- `content/`: product overview, tools, integrations and marketing copy.
- `public/site/assets/`: fonts, logos, diagrams and styles.
- `site/`: generated portable pages and assets; some company pages are maintained here.
- `.render-preview.cjs`: static page generator.

Product diagrams are illustrative. Integration operations vary by connector. Brand logos identify third-party tools and do not imply endorsement.

## Publishing checklist

Confirm contact details, product claims and legal copy before publishing. Any contact form that needs to deliver submissions requires a configured backend or form service. Production domain settings and hosting are managed separately.

## Vercel

Use repository root `./`. The committed configuration installs all build dependencies with `npm ci --include=dev`, runs `npm run build`, and lets Vercel detect the Next.js output automatically. Node.js is pinned to 22.x. No environment variables are required for the website build.

On Vercel, leave the Output Directory override disabled, including for static exports. The local static export remains available in `out/`.

## SEO release verification

After building, run `npm run seo:verify` to check all 22 exported marketing pages for unique titles, canonical URLs, robots metadata, social sharing tags, structured data and sitemap entries. The test also checks that Vercel rewrites canonical `/site/<slug>/` URLs to the generated `.html` files. Do not remove that rewrite when deploying static exports.

The canonical domain is configured in `content/seo.json` (currently `https://www.nexrasecurity.com`). Verify that it is the actual production domain and that the canonical page URLs return HTTP 200, rather than redirects or 404s. Submit `/sitemap.xml` in Google Search Console and monitor indexing and Core Web Vitals after deployment. SEO metadata alone does not guarantee search rankings.

## Cybersecurity automation discoverability

The /site/automation/ page includes an explainer with practical definitions, workflows, FAQ answers, and internal links. Its source content is `content/automation-seo.html`, which prebuild injects into portable and hosted pages. Avoid unsupported product claims and keep this content synchronized with real capabilities. Search crawlers (including OAI-SearchBot) may access the public site; appearing or ranking in AI answers is not guaranteed. Google does not require an `llms.txt` file. Review indexing in Search Console and the web server's bot access logs.


## Website enquiry delivery

Demo and partner enquiries POST to `/api/contact/`. The fixed sender and recipient are `sales@nexrasecurity.com`; the visitor address is used only as Reply-To. Set `SALES_SMTP_PASSWORD` in the Vercel Production environment to the sales mailbox password, then redeploy. Never store a password in source control. Without this variable, the endpoint returns 503 and the form displays the sales email fallback; it does not claim success.

Run `npm run test:contact` for mocked delivery, validation, body-limit, consent and abuse-control tests (no emails sent). The in-memory rate limiter is best-effort per instance, not a globally durable anti-spam service. Production delivery must be checked separately with an approved real submission.

Marketing and resource pages are generated from `content/marketing.ts`; product evaluation guides live in `content/product-guides.ts`. Do not edit generated HTML as the source of truth. Update a page's `lastmod` in `content/seo.json` when its substantive content changes.


## Product feature content

`content/feature-inventory.json` maps the owner-supplied inventory into 18 product areas. `content/feature-page-map.json` records placements, counts and material intentionally excluded from public proof. Dedicated product copy lives in `content/feature-pages.ts`; the current service choices live in `content/connector-catalog.json`. Keep provider choices separate from integrations, distinguish implemented features from production validation, and update deployment notes when product status changes. Run `npm run features:verify` after building to check complete coverage and prevent stale counts or internal QA claims.
