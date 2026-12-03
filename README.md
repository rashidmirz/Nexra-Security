# Nexra Security

Nexra Security marketing website built with Next.js, React and TypeScript. Includes product and solution pages, a searchable integration directory, static capability diagrams and responsive navigation.

## Preview

Open `site/index.html` for the portable website preview.

## Development

Requires Node.js 20 or later.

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
