# Lead-forge marketing site

Polished marketing website for **Lead-forge** — AI-powered lead follow-up for HVAC and plumbing companies. Founded by Jerry Weng (BC, Canada).

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- Deploy targets: [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/)

## Brand configuration

Edit **`src/config/site.ts`** for brand name, tagline, contact email, colors (CSS variables in `src/app/globals.css`), trades, and related copy.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Early-access / demo form

`POST /api/early-access` accepts JSON: `name`, `company`, `trade`, `email`, `phone`, optional `message`.

| Environment | Behavior |
|-------------|----------|
| **Local dev** | Appends each submission to `data/submissions.jsonl` (gitignored). |
| **Production (Vercel, etc.)** | Set `LEAD_FORGE_WEBHOOK_URL` to POST JSON to your endpoint (Zapier, Make, CRM, etc.). Until this is set, the form shows an error with a **mailto** fallback—submissions are **not** stored. Optional `LEAD_FORGE_WEBHOOK_SECRET` sends `Authorization: Bearer …`. |
| **Self-hosted / local `npm start`** | Writes to `data/submissions.jsonl` when not on Vercel (`VERCEL !== "1"`). |
| **Optional** | `LEAD_FORGE_SAVE_TO_FILE=true` forces file logging (not recommended on Vercel). |

Set `NEXT_PUBLIC_SITE_URL` for correct Open Graph URLs in production (e.g. `https://lead-forge.ca`).

## Deploy to Vercel

1. Import this GitHub repo in Vercel.
2. Add environment variables: `NEXT_PUBLIC_SITE_URL`, `LEAD_FORGE_WEBHOOK_URL`.
3. Deploy (Next.js is auto-detected).

## Deploy to Netlify

Use Netlify’s Next.js runtime, set the same env vars, and run `npm run build`.