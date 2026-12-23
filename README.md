# portfolio-source-astro

Personal portfolio website built with [Astro](https://astro.build), featuring blog posts, projects, work experience, skills and education. Live at [janwagenaar.nl](https://www.janwagenaar.nl).

## 🚀 Project Structure

```text
/
├── public/                        # Static assets served as-is
│   ├── favicon.svg
│   ├── favicon16.png
│   └── favicon97.png
├── src/
│   ├── assets/                    # Images and other assets processed by Astro
│   ├── components/
│   │   ├── content/               # Reusable content components (Prose, Tag, Slider)
│   │   ├── interaction/           # Interactive UI components
│   │   ├── navigation/            # Navigation bar, menu, theme toggle
│   │   └── screens/               # Full-page screen components
│   ├── content/                   # All site content (Astro Content Collections)
│   │   ├── posts/                 # Blog post MDX files + post images (img/)
│   │   ├── work/                  # Project/work MDX files + project images (img/)
│   │   ├── education.json         # Education & certifications
│   │   ├── experience.json        # Work experience entries
│   │   └── skills.json            # Skills list
│   ├── layouts/                   # Shared page layouts (Layout.astro, Head.astro, etc.)
│   ├── lib/                       # Utility functions and constants
│   │   ├── consts.ts              # Site-wide constants
│   │   ├── datetime/              # Date formatting helpers
│   │   └── obfuscate/             # Code obfuscation utilities (contact details)
│   ├── pages/                     # File-based routing
│   │   ├── index.astro            # Home page
│   │   ├── about.astro            # About page
│   │   ├── blog.astro             # Blog listing page
│   │   ├── blog/[slug].astro      # Individual blog post page
│   │   ├── contact.astro          # Contact page
│   │   ├── designsystems.astro    # Design systems page
│   │   ├── projects.astro         # Projects listing page
│   │   └── projects/[slug].astro  # Individual project page
│   ├── styles/
│   │   └── global.css             # Global styles (Tailwind CSS v4)
│   ├── types/                     # Shared TypeScript type definitions
│   └── content.config.ts          # Astro Content Collections schema definitions
├── astro.config.mjs               # Astro configuration
├── eslint.config.js               # ESLint configuration
├── package.json
├── tsconfig.json
└── vite.config.ts                 # Vitest configuration
```

## 🧞 Commands

All commands are run from the root of the project:

| Command         | Action                                      |
| :-------------- | :------------------------------------------ |
| `bun install`   | Install dependencies                        |
| `bun dev`       | Start local dev server at `localhost:4321`  |
| `bun build`     | Build production site to `./dist/`          |
| `bun preview`   | Preview the production build locally        |
| `bun lint`      | Run ESLint                                  |
| `bun format`    | Run Prettier on all files                   |
| `bun test`      | Run Vitest tests                            |
| `bun coverage`  | Run tests with coverage report              |
| `bun astro ...` | Run Astro CLI commands (e.g. `astro check`) |

### Contact details

The contact email and phone number are supplied at build time and are not stored
in the repository. For local builds, copy `.env.example` to `.env.local` and set
`CONTACT_EMAIL`, `CONTACT_PHONE`, and `PUBLIC_CONTACT_MASK_SEED`.

The deployment workflow reads these values from GitHub Actions repository
variables with the same names. Add them under **Settings → Secrets and variables
→ Actions → Repository variables**. The build will fail if any value is missing.

These values are included in the obfuscated contact-link JavaScript sent to
visitors, so obfuscation discourages automated scraping but does not make the
details secret from someone inspecting the deployed site. The mask seed is also
public in the generated client-side code; it only controls the obfuscation and
must not be treated as a secret.

### Deployment

Pushes to `main` build the site with Bun and deploy the `dist/` output to
GitHub Pages. Enable **Settings → Pages → Build and deployment → GitHub Actions**
for this repository. The workflow uses the `production` environment for the
build and deploys through the `github-pages` environment.

The site uses `www.janwagenaar.nl` as its custom domain. Configure that domain
under **Settings → Pages** and point its DNS CNAME record to
`jan-wagenaar.github.io`. The `public/CNAME` file preserves the domain in each
deployment.

## ✍️ Adding a Blog Post

1. Create a new `.mdx` file in `src/content/posts/` using the naming convention:
   `post-<your-post-slug>.mdx`

2. Add the required frontmatter at the top of the file:

```mdx
---
slug: "your-post-slug"
title: "Your Post Title"
cover: "./img/your-cover-image.png" # optional
SEO:
  metaTitle: "SEO title (max 60 chars)" # optional
  metaDescription: "SEO description (max 160 chars)" # optional
  keywords: "comma, separated, keywords" # required
createdAt: "2024-01-01T00:00:00.000Z"
updatedAt: "2024-01-01T00:00:00.000Z"
---

Your post content here (supports MDX/Markdown).
```

3. Place any post images in `src/content/posts/img/`.

4. The post will automatically appear on the `/blog` listing page and be accessible at `/blog/<slug>`.

## 🗂️ Adding a Project

1. Create a new `.mdx` file in `src/content/work/` using the naming convention:
   `work-<your-project-slug>.mdx`

2. Add the required frontmatter at the top of the file:

```mdx
---
slug: "your-project-slug"
name: "Project Name"
type: "web-development" # "web-development" or "low-code"
demoURL: "https://example.com" # optional: URL to a live demo
featuredImage: "img/your-featured-image.png" # optional
workphotos: # optional: array of additional screenshots
  - "img/screenshot-1.png"
  - "img/screenshot-2.png"
createdAt: "2024-01-01T00:00:00.000Z"
updatedAt: "2024-01-01T00:00:00.000Z"
---

Short description of the project.
```

3. Place any project images in `src/content/work/img/`.

4. The project will automatically appear on the `/projects` listing page and be accessible at `/projects/<slug>`.

## 👤 Updating Other Content

### Skills — `src/content/skills.json`

Add or edit objects in the array. Each skill has:

| Field             | Type                                           | Description                         |
| :---------------- | :--------------------------------------------- | :---------------------------------- |
| `id`              | `number`                                       | Unique integer ID                   |
| `name`            | `string`                                       | Skill name                          |
| `level`           | `"Elementary" \| "Intermediate" \| "Advanced"` | Proficiency level                   |
| `order`           | `number`                                       | Display order (ascending)           |
| `organizationURL` | `string \| null`                               | Optional link to the skill/org site |

### Work Experience — `src/content/experience.json`

Add or edit objects in the array. Each entry has:

| Field              | Type             | Description                             |
| :----------------- | :--------------- | :-------------------------------------- |
| `id`               | `number`         | Unique integer ID                       |
| `jobTitle`         | `string`         | Job title                               |
| `organizationName` | `string`         | Employer name                           |
| `organizationURL`  | `string \| null` | Optional employer website URL           |
| `startedOn`        | `string` (date)  | Start date, e.g. `"2023-11-01"`         |
| `leftOn`           | `string \| null` | End date, or `null` if current position |
| `description`      | `string`         | Description of the role                 |

### Education & Certifications — `src/content/education.json`

Add or edit objects in the array. Each entry has:

| Field              | Type             | Description                          |
| :----------------- | :--------------- | :----------------------------------- |
| `id`               | `number`         | Unique integer ID                    |
| `name`             | `string`         | Course / degree / certification name |
| `organizationName` | `string`         | Issuing organization                 |
| `organizationURL`  | `string \| null` | Optional organization website URL    |
| `description`      | `string`         | Short description                    |
| `date`             | `string` (date)  | Completion date, e.g. `"2024-06-01"` |

## TODO

- blog
  - extract images from external cdn
  - fix headings of blog posts
- Customize 404 page
- add seo content
- footer
