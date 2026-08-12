# Bangla Intelligence — Corporate Website

Bilingual (English / বাংলা) marketing site for **Bangla Intelligence Software Solutions**, built with Next.js App Router, Tailwind CSS, shadcn/ui, Framer Motion, and `next-intl`.

- Live locales: `/en`, `/bn`
- Site map: single-page sections (Hero → Contact → Footer)
- Contact form posts to `POST /api/contact` (stub; email delivery TODO)

---

## Prerequisites

- Node.js 20+ (recommended)
- npm 10+

---

## Setup

```bash
git clone <repo-url>
cd Agency
npm install
```

Copy the example env file and adjust values for your environment:

```bash
cp .env.example .env.local
```

---

## Local development

```bash
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/bn](http://localhost:3000/bn).  
Root `/` redirects to the default locale (`en`) via `next-intl` middleware.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

---

## Production build (local check)

```bash
npm run build
npm run start
```

Then verify:

- [http://localhost:3000/en](http://localhost:3000/en)
- [http://localhost:3000/bn](http://localhost:3000/bn)
- [http://localhost:3000/sitemap.xml](http://localhost:3000/sitemap.xml)
- [http://localhost:3000/robots.txt](http://localhost:3000/robots.txt)

---

## Deploy on Vercel

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). Build command `next build`, output default.
4. Add environment variables from `.env.example` in **Project → Settings → Environment Variables**.
5. Set `NEXT_PUBLIC_SITE_URL` to your production URL (e.g. `https://banglaintelligence.com` or the `*.vercel.app` URL).
6. Deploy. Both `/en` and `/bn` are served from the same deployment.

No special `vercel.json` is required for this app.

---

## Environment variables

### Required for correct SEO / absolute URLs

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Canonical site origin used by metadata, Open Graph, sitemap, and robots. Defaults to `https://banglaintelligence.com` if unset. |

### Contact form email delivery (not wired yet)

The API route at `src/app/api/contact/route.ts` currently **validates and logs** submissions only. When you wire Resend or Nodemailer, set:

#### Option A — Resend (recommended on Vercel)

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes (when enabling email) | API key from [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | Yes | Inbox that receives form submissions (e.g. `bangla.intelligence@outlook.com`) |
| `CONTACT_FROM_EMAIL` | Yes | Verified sender in Resend (e.g. `noreply@banglaintelligence.com`) |

#### Option B — Nodemailer / SMTP

| Variable | Required | Description |
|---|---|---|
| `SMTP_HOST` | Yes (when enabling email) | SMTP hostname |
| `SMTP_PORT` | Yes | SMTP port (usually `465` or `587`) |
| `SMTP_USER` | Yes | SMTP username |
| `SMTP_PASS` | Yes | SMTP password / app password |
| `CONTACT_TO_EMAIL` | Yes | Destination inbox |
| `CONTACT_FROM_EMAIL` | Yes | From address |

Until those are configured, the form still returns `{ ok: true }` after a successful validation/log — no email is sent.

---

## Project structure (high level)

```
messages/           # en.json, bn.json
public/             # logos and static assets
src/app/            # App Router (locale layout, API, sitemap, robots, icons)
src/components/     # layout + page sections + UI
src/i18n/           # next-intl routing
src/lib/            # site config, nav, utils
```

---

## License

Private — Bangla Intelligence Software Solutions.
