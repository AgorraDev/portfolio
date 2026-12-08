# Portfolio

Static one-page portfolio for Hagen Mensa-Annan. Astro 7, Tailwind CSS 4, TypeScript, deployed to Cloudflare Workers (static assets).

## Develop

Requires Node 24 (`.nvmrc`).

```sh
npm ci
npm run dev
npm run verify   # format check + astro check + build
```

## Content

- Identity and links: `src/site.ts`
- Projects: `src/content/projects/*.md`
- Experience and skills: `src/data/`
- Optional resume: add `public/resume.pdf` (a redacted copy) and the Resume button appears on next build.

## Deploy

Cloudflare dashboard, Workers & Pages, import this repo. Worker name `portfolio` (matches `wrangler.jsonc`), build command `npm run build`, deploy command `npx wrangler deploy`, build variable `NODE_VERSION=24`. After the first deploy, set `SITE_URL` in `astro.config.mjs` (and the Sitemap line in `public/robots.txt`) to the real URL.
