# Portfolio

Static one-page portfolio for Hagen Mensa-Annan. Astro 7, Tailwind CSS 4, strict TypeScript, no client JS frameworks.

## Commands

- `npm run dev` start the dev server
- `npm run build` / `npm run preview` build and serve `dist/`
- `npm run format` fix formatting
- `npm run verify` format check + `astro check` + build (run before every commit; CI runs the same)

## Where content lives

- `src/site.ts` name, role, contact links, hero and About copy, analytics token
- `src/content/projects/*.md` projects (schema in `src/content.config.ts`; `draft: true` hides one)
- `src/data/experience.ts` and `src/data/skills.ts` experience timeline and skills
- `src/styles/global.css` design tokens (`@theme`)

## Resume

Add a redacted `public/resume.pdf` (no phone number or postcode; this repo is public). The Resume button in the hero appears automatically once the file exists and is hidden otherwise. Do not commit a placeholder.

## Deploy

Deployed to Cloudflare Workers (static assets) through the Git integration; `npm run deploy` runs `wrangler deploy`. When the domain changes, update `SITE_URL` in `astro.config.mjs` and the `Sitemap:` line in `public/robots.txt` together.

Analytics: paste the Cloudflare Web Analytics token into `analyticsToken` in `src/site.ts`. The beacon is only rendered in production builds and only when a token is set.
