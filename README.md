# Evora-Media

Website for EVORA Events & Media. Built with Next.js, TypeScript, Tailwind CSS and Motion (Framer Motion).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

To check the production version: `npm run build`, then `npm start`.

## Edit it

- **All text, services and stand concepts:** `data/content.ts`. Entries with `draft: true` need approval.
- **Images:** `public/images`. What is still missing is listed in `ASSETS.md`.
- **Colours and type sizes:** the top of `app/globals.css`.

## Pages

| Address | What it shows |
|---|---|
| `/` | Introduction to everything |
| `/about` | Approach, disciplines, markets and process |
| `/services` | All five services in full |
| `/work` and `/work/<project>` | Projects, one page each |
| `/gallery` | Every photo, 3D design, film and concept, with filters |
| `/contact` | Project brief form |
| `/privacy` | Draft privacy page |

**Add a project:** put the photos in `public/images/projects`, then copy an entry in the `work` list in `data/content.ts`. Its page, the gallery and the sitemap update by themselves.

## Deploy it (Vercel)

1. Import this GitHub repository at vercel.com. No build settings need changing.
2. Add the environment variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL`: the live address, used for social previews and search
   - `NEXT_PUBLIC_GA_ID`: Google Analytics 4 ID (optional, analytics stay off without it)
3. Deploy, then connect the domain under Settings, Domains.

Analytics events: `whatsapp_click`, `form_start`, `brief_submitted`, `brief_copied`, `brief_downloaded`. No personal details are sent.
