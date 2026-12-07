# Portfolio

My personal portfolio: the apps I designed and built, where I've worked, and how to reach me.

**Live:** [tiffanyphilippi.com](https://www.tiffanyphilippi.com)

![Portfolio home page](docs/screenshot.png)

## Highlights

- **Projects from a CMS.** Project content, images and links are managed in Sanity, with the Studio embedded at `/studio`.
- **Interactive experience timeline.** Built with `d3-scale` and `d3-time` for the math and plain JSX/SVG for rendering. Works with mouse, keyboard and screen readers, and switches to a list on small screens.
- **Responsive and accessible.** Checked at 360 to 1280px, with a skip link, one `h1`, labelled sections and visible focus states.
- **Design tokens.** Colors, spacing and type live in one theme file, so the whole site changes from one place.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4, with design tokens in `src/styles/theme.css`
- [Sanity](https://www.sanity.io) as a headless CMS
- [D3](https://d3js.org) (`d3-scale`, `d3-time`) for the timeline
- Deployed on [Vercel](https://vercel.com)

## Running locally

Requires Node.js 20.9 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Create the env file and fill in your Sanity values
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

- Site: http://localhost:3000
- Sanity Studio: http://localhost:3000/studio

### Environment variables

| Variable                         | Description                                 |
| -------------------------------- | ------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project ID (sanity.io/manage)        |
| `NEXT_PUBLIC_SANITY_DATASET`     | Dataset name, usually `production`          |
| `NEXT_PUBLIC_SANITY_API_VERSION` | API version as a date (optional)            |

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Development server           |
| `npm run build` | Production build             |
| `npm run start` | Run the production build     |
| `npm run lint`  | Lint the code with ESLint    |

## Structure

```
src/
├── app/                 # routes, layout, metadata and icons
│   ├── page.tsx         # home
│   └── studio/          # Sanity Studio at /studio
├── components/
│   ├── layout/          # Header, Footer
│   ├── sections/        # Hero, SelectedWork, Experience, About, Contact
│   └── ui/              # Button, Tag, SectionTitle
├── data/                # experience data (jobs.ts)
├── lib/                 # helpers (cn)
├── sanity/
│   ├── schemaTypes/     # CMS schemas (project)
│   ├── lib/             # client, queries and image URL builder
│   └── types.ts         # TypeScript types for CMS data
└── styles/              # design tokens (theme.css) and fonts (fonts.ts)
```

## Roadmap

- Official hero with an interactive constellation
- Portuguese version
- Sketch mode: view the site as a Figma canvas
- Interactive TripBalance demo, without login