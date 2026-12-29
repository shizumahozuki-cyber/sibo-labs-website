# Sibo Labs website

Next.js App Router, React, TypeScript, Tailwind CSS and Motion. Every public page is prerendered.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Production build:

```bash
npm run build
```

```bash
npm start
```

## Deploy

**Netlify:** import the repository. `netlify.toml` holds the build settings, and the site uses its Netlify address until you set `NEXT_PUBLIC_SITE_URL`. Inquiries use Netlify Forms, see below.
**Vercel:** import the repository, set `NEXT_PUBLIC_SITE_URL` to your domain, add the inquiry variables below, then deploy.
**Any Node host:** run `npm ci`, `npm run build`, then `npm start` behind HTTPS.

Set the variables before building. `NEXT_PUBLIC_*` values are fixed at build time.

| Variable | Needed | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical links, sitemap, social previews |
| `INQUIRY_WEBHOOK_URL` | Optional on Netlify, otherwise needed to receive inquiries | Both forms post JSON here instead of Netlify Forms |
| `INQUIRY_WEBHOOK_SECRET` | Optional | Sent as a bearer token |
| `ASSISTANT_API_URL`, `ASSISTANT_API_KEY`, `NEXT_PUBLIC_ASSISTANT_LIVE` | Optional | See `docs/assistant-api.md` |

### Inquiries on Netlify

Both forms are saved in the Netlify project under **Forms**, with no key to manage.

1. Turn on form detection under **Forms**, then deploy.
2. Under **Forms > Submission notifications**, add an email notification for any form. Without it, inquiries are saved but nobody is emailed.

Netlify filters spam, so check **Spam submissions** if something seems missing.
To add or rename a field, change `public/__forms.html` and `src/lib/inquiries/netlify-forms.ts` together.

### Inquiries elsewhere

Without `INQUIRY_WEBHOOK_URL`, production tells visitors that their message was **not** sent.
In development, entries go to `.data/inquiries.ndjson` and the form says nobody was notified.
The rate limit is kept in memory per server. Use a shared store if you run several instances.

## Showcases

`showcases/` holds six demonstration websites with their own setup, described in `showcases/README.md`.
`npm run build` builds them, copies them to `public/showcases` and then builds the main site, so everything is one deploy at `/showcases/`.

```bash
npm run build:showcases
```

Run that once before `npm run dev` if you want the showcase links to work locally. `npm run build:site` skips the showcases.
The brands are fictional: they are marked as demonstrations and kept out of search results. The credit in Vantor's footer has to stay (CC BY 4.0).

## Edit the content

| What | File |
| --- | --- |
| Contact details, social links, budgets, pricing notes | `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Products and their status | `src/data/products.ts` |
| Industries | `src/data/industries.ts` |
| Mission, values, founders, partner program, commission | `src/data/company.ts` |
| Assistant answers | `src/data/assistant.ts` |
| Navigation and footer | `src/data/navigation.ts` |
| Privacy and terms | `src/app/(site)/privacy`, `src/app/(site)/terms` |

Text in a dashed outline on the site is a placeholder. It disappears once you fill in the matching value.

## Replace temporary assets

- **Logo:** traced from the design reference. Replace the paths in `src/components/ui/logo.tsx` and `src/app/icon.svg` with the official files.
- **Mascot:** modelled from the design reference. Replace the WebP files in `public/mascot`. The hero uses three layers (`hero-body`, `hero-head`, `hero-arm`) that share one canvas; eye positions are in `src/components/mascot/sibo-geometry.json`.
- **Illustrations:** `public/objects` and `public/images`. Blender sources are in `tools/blender`.
- **Social preview:** `public/images/social-preview.png`.

## Security headers

`next.config.ts` sets the browser protections for every page, and `netlify.toml` repeats them for `/showcases/*`.
The content security policy only allows files from this domain. Before adding analytics, an embedded map, a video or a chat widget, add its host in both places, or the browser will block it.

## Client, partner and admin area

`/app/client`, `/app/partner` and `/app/admin` are empty shells. `src/lib/auth/session.ts` returns no session, so all three redirect to `/login`.
Before opening them: connect an authentication provider in that file, set the cookie name in `src/lib/auth/config.ts`, check permissions on every server action and query, and add a database.
To look at the shells locally, set `PORTAL_PREVIEW=1`. It has no effect in production.
