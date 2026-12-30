# Omkar Warik's portfolio

My personal site: projects, open-source work, GitHub activity, and a small playground for [stark](https://www.npmjs.com/package/@omkarwarik1204/stark), my React component library.

It is a static single-page app built with React 19, TypeScript, Vite and Tailwind CSS 4. There is no backend, and no environment variables are needed.

## Run it locally

You need Node.js 20.19+, 22.13+ or 24+.

```bash
git clone https://github.com/omkarwarik02/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Vite prints the local URL, usually <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npx tsc -b` | Type-check (`npm run build` does not do this) |

## Update the content

Most of the content lives in [`src/data.ts`](src/data.ts):

| Export | Controls |
| --- | --- |
| `profile` | Name, role, photo, intro and location |
| `projects` | Projects list and `/projects/:slug` pages |
| `openSource` | Open Source list and `/open-source/:slug` pages |
| `education` | Education list |
| `elsewhere` | Social, resume and email links |
| `stack` | Tech stack icons |

### Add a project

1. Put a screenshot in `public/projects/`. It displays at 16:9.
2. Add an entry to `projects`:

```ts
{
  slug: "my-project",
  title: "My Project",
  note: "One line for the home page list",
  description: "A sentence or two for the top of the project page.",
  image: { src: "/projects/my-project.jpeg", alt: "My Project screenshot" },
  details: ["A longer write-up, one string per paragraph."],
  stats: [{ value: "2026" }, { value: "Live" }],
  sections: [{ heading: "Built with", body: "React, TypeScript" }],
  links: [{ label: "GitHub", href: "https://github.com/..." }],
}
```

The home page row and the page at `/projects/my-project` are created from that entry. `image` and `details` are optional.

### Content outside `data.ts`

- GitHub username for the contribution graph: [`src/components/GitHubGrid.tsx`](src/components/GitHubGrid.tsx)
- Component demos: [`src/components/Experiments.tsx`](src/components/Experiments.tsx)
- Colours, fonts, text sizes and layout widths: the `@theme` block in [`src/index.css`](src/index.css)
- Page title and favicon: [`index.html`](index.html)

## Project structure

```text
public/          Images and favicon, served from the site root
src/
  components/    Page sections and shared UI
  pages/         Home page, detail page and header
  App.tsx        Routes
  data.ts        Site content
  index.css      Tailwind setup and theme
  main.tsx       Entry point
```

Animations use Framer Motion and smooth scrolling uses Lenis. Both respect the visitor's reduced-motion setting.

## Deployment

The repo is set up for Vercel, using the build command `npm run build` and the output directory `dist`. [`vercel.json`](vercel.json) sends every route to the app so that links like `/projects/voicedesk` work when opened directly. Any other static host needs an equivalent rewrite.
