# Portfolio

Personal portfolio website.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4: design tokens live in `src/styles/theme.css`
- [Sanity](https://www.sanity.io) as a headless CMS, with the Studio embedded at `/studio`
- ESLint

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
├── app/                 # routes (App Router)
│   ├── page.tsx         # home
│   └── studio/          # Sanity Studio at /studio
├── components/
│   ├── layout/          # Header, Footer
│   ├── sections/        # Hero, Tools, SelectedWork, About, Experience, Contact
│   └── ui/              # Button, Tag, StatusBadge, SectionTitle
├── lib/                 # helpers (cn)
├── sanity/
│   ├── schemaTypes/     # CMS schemas (e.g. project)
│   └── lib/             # client and queries (getProjects)
└── styles/              # design tokens (theme.css) and fonts (fonts.ts)
```
