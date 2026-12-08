# Portfolio — agent conventions

One-page portfolio for Hagen Mensa-Annan, aimed at recruiters. Static Astro 7 site, Tailwind CSS 4, strict TypeScript, npm, deployed to Cloudflare Workers (static assets) via Git integration. Public repo: never commit secrets, personal phone/postcode, or unredacted documents.

## Commands

- `npm run dev` | `npm run build` | `npm run preview`
- `npm run verify` = format:check + `astro check` + build. Run before every commit; CI runs the same.
- `npm run format` to fix formatting.

## Layout

- `src/site.ts` identity/config. `src/data/*.ts` experience and skills. `src/content/projects/*.md` projects (schema in `src/content.config.ts`).
- `src/components/` primitives; `src/components/sections/` page sections; `src/layouts/BaseLayout.astro` is the only layout.
- Styling tokens live only in `src/styles/global.css` `@theme`.

## Rules

- Content edits (copy, projects, skills) go in data/content files, never hardcoded in components.
- Static only: no SSR, no adapters, no client JS frameworks, no `client:*` islands unless the owner asks. Vanilla `<script>` only for genuinely necessary behaviour.
- Tailwind utilities in markup using semantic tokens (`bg-bg`, `text-ink`, `text-muted`, `text-accent-strong`). No hex values in components; no `tailwind.config.*`; no `@astrojs/tailwind`.
- Accent: `--color-accent` (#ec3013) is decoration only (marker brackets, bars, dots, underline colour, large graphics); it must never be used for text under 24px. Red text or text-bearing fills use `--color-accent-strong` (#c9260f, 4.99:1 on bg). Never convey meaning by red alone.
- TypeScript strict; no `any`, no `@ts-ignore`. Import `z` from `astro/zod`. Use `@/` alias for `src` imports.
- Fonts: Archivo via Astro Fonts API only. Never add Google Fonts/CDN requests, third-party scripts, or tracking beyond the Cloudflare Web Analytics snippet.
- Images: use `astro:assets` (`<Image>`) for anything in `src/assets`; `public/` is only for files needing a stable URL (favicon, og.png, robots.txt, resume.pdf).
- Resume: `public/resume.pdf` is owner-supplied. Never create or commit a placeholder. The button is gated by `src/lib/resume.ts`.
- Project slugs are the content filenames; do not rename published ones. `draft: true` hides a project; `caseStudy: true` enables its page.
- Pin: `typescript` stays on 6.x until `@astrojs/check` supports 7. Do not run `npm audit fix --force` or blanket upgrade majors.
- Keep it small: no new dependency or abstraction without a stated need. Prefer editing existing files.
- Verify visually (`npm run dev`, check mobile width ~375px and desktop) for any UI change; semantic HTML, one `<h1>`, keyboard focus visible.
- Commits: small, imperative subject; do not push to `main` with a failing `npm run verify`.

## Definition of done

verify passes; no console errors in the browser; Lighthouse (local, mobile) Performance/Accessibility/SEO >= 95 for index.
