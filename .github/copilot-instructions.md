# Copilot Instructions

## Project Overview

This is a personal portfolio website for Jan Wagenaar, built with **Astro 5** (SSG). It displays blog posts, projects, work experience, skills, and education. The live site is at `https://www.janwagenaar.nl`.

## Tooling & Package Manager

This repository uses **Bun** (v1.3.10) exclusively as the package manager and runtime.

- Use `bun install` for dependency installation
- Use `bun run <script>` for scripts
- **Never** use npm, yarn, or pnpm
- Do not generate `package-lock.json`
- The lockfile for this project is `bun.lock`

## Key Commands

Always run `bun install` first if dependencies may have changed.

| Purpose | Command |
|---|---|
| Start dev server (localhost:4321) | `bun run dev` |
| Production build | `bun run build` |
| Preview production build | `bun run preview` |
| Run tests (Vitest) | `bun run test` |
| Run tests with coverage | `bun run coverage` |
| Lint (ESLint) | `bun run lint` |
| Format code (Prettier) | `bun run format` |

**Validation sequence before committing:**
1. `bun run lint` — must pass with no errors
2. `bun run test` — all tests must pass
3. `bun run build` — production build must succeed

## Project Layout

```
.github/
  copilot-instructions.md
  dependabot.yml
src/
  assets/            # Images and illustrations (processed by Astro)
  components/
    base/            # Footer.astro
    content/         # Prose.astro, Tag.astro, slider/
    interaction/     # Accordion, Button, Link components
    navigation/      # Navigation, Menu, ThemeToggle
    screens/         # about/, contact/ page-specific components
  content/           # Astro Content Collections
    posts/           # Blog posts as *.mdx files
    work/            # Project entries as *.mdx files
    education.json
    experience.json
    skills.json
  layouts/           # Layout.astro, Head.astro, Container, Hero, Row
  lib/
    consts.ts        # Site-wide constants
    datetime/        # formatDate(), formatMonthYear() utilities + tests
    obfuscate/       # Contact detail obfuscation (obfuscated in production)
    url/             # isExternalUrl() utility + tests
  pages/             # File-based routing
    index.astro, about.astro, contact.astro, blog.astro, projects.astro
    blog/[slug].astro, projects/[slug].astro
  styles/
    global.css       # Global styles (Tailwind CSS v4)
  types/             # navigation.ts, work.ts
  content.config.ts  # Content collection schemas
astro.config.mjs     # Astro config (Tailwind, Icon, MDX, Google Fonts, obfuscator)
tsconfig.json        # TypeScript strict config with path aliases
eslint.config.js     # ESLint (TypeScript + Astro + Prettier)
vite.config.ts       # Vitest test config
.prettierrc          # Prettier (prettier-plugin-astro, prettier-plugin-tailwindcss)
```

## TypeScript Path Aliases

Defined in `tsconfig.json`:
- `@components/*` → `src/components/*`
- `@layouts/*` → `src/layouts/*`
- `@app-types/*` → `src/types/*`
- `@assets/*` → `src/assets/*`
- `@lib/*` → `src/lib/*`

## Architecture Notes

- **Framework:** Astro 5 (static site generation, file-based routing)
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` Vite plugin; config is in `src/styles/global.css`, not a separate config file)
- **Content:** Astro Content Collections with MDX. Schemas defined in `src/content.config.ts`. Blog posts go in `src/content/posts/`, projects in `src/content/work/`.
- **Icons:** `astro-icon` integration with `@iconify-json/fa7-solid` icon set
- **Fonts:** Montserrat via Astro's experimental Google Fonts provider (configured in `astro.config.mjs`)
- **Obfuscation:** `vite-plugin-javascript-obfuscator` obfuscates `src/lib/obfuscate/*.ts` in production to protect contact details
- **Testing:** Vitest with Astro container API for component snapshot tests. Test files are co-located with source files as `*.test.ts`
- **Pre-commit hooks:** Husky runs `lint-staged` (Prettier + ESLint auto-fix on staged `.js`, `.ts`, `.astro` files)

## Adding Content

**Blog post** — create `src/content/posts/post-<slug>.mdx` with frontmatter: `title`, `description`, `pubDate`, `tags[]`, `draft` (optional), `heroImage` (optional).

**Project** — create `src/content/work/work-<slug>.mdx` with frontmatter: `title`, `description`, `pubDate`, `tags[]`, `draft` (optional), `heroImage` (optional), `links[]` (optional).

**Structured data** (skills, experience, education) — edit `src/content/skills.json`, `src/content/experience.json`, or `src/content/education.json`.

## CI / Pre-commit Validation

- **Pre-commit:** Husky runs `bunx lint-staged` (auto-fixes formatting and linting on staged files)
- **Dependabot:** Configured for monthly npm ecosystem dependency updates
- Manually verify with `bun run lint && bun run test && bun run build` before raising a PR
