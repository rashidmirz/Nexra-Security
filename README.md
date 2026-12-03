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
