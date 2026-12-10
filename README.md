# Portfolio · Frankly Bautista

Personal site of Frankly Bautista, junior backend developer (Python & TypeScript). Bilingual: English at `/` and Spanish at `/es/`.

Built with [Astro](https://astro.build) as a static site: no client-side JavaScript, case studies written in Markdown and checked against a schema at build time.

## Run it locally

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + static build into dist/
npm run preview  # serve the built site
```

## Structure

```txt
src/
├── content/projects/{en,es}/   # one case study per project and language (Markdown)
├── content.config.ts           # schema of the case studies (title, tagline, status, stack, links…)
├── site.ts                     # contact data, CV, other projects, experience and skills
├── i18n/ui.ts                  # interface texts in English and Spanish
├── components/                 # home page, project card and case study
├── layouts/Base.astro          # <head>, header with language switch and footer
├── pages/                      # / and /projects/<slug>, plus the same under /es/
└── styles/global.css           # styles, light and dark mode from the system setting
public/                         # favicon and, later, the CV PDFs
```

## Common tasks

- **Add or edit a case study:** create `src/content/projects/en/<slug>.md` and `src/content/projects/es/<slug>.md` with the same slug. `order` sets the position on the home page and `section: data` places it under *Data & Analytics* (the section appears only when it has projects).
- **Add the CV:** put the PDFs in `public/cv/` and set their paths in `site.cv` (`src/site.ts`). The *Download CV* button appears on its own.
- **Change a text of the interface:** edit `src/i18n/ui.ts` (both languages).
- **Other projects, experience and skills:** edit `src/site.ts`.

## Deploy

Import the repository in Vercel (framework preset: Astro, no extra settings). After the first deploy, set `site` in `astro.config.mjs` to the production URL so the `hreflang` links become absolute.

CI (`.github/workflows/ci.yml`) runs `astro check` and the build on every pull request.
