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
| `ADMIN_EMAILS` | For the admin dashboard | Who may sign in, separated by commas |
| `ASSISTANT_API_URL`, `ASSISTANT_API_KEY`, `NEXT_PUBLIC_ASSISTANT_LIVE` | Optional | See `docs/assistant-api.md` |

### Inquiries on Netlify

Every inquiry is saved twice: in the database for the admin dashboard, and under **Forms** in the Netlify project, which sends the email notification. The visitor sees "received" when at least one of them worked.

1. Turn on form detection under **Forms**, then deploy.
2. Under **Forms > Submission notifications**, add an email notification for any form. Without it, inquiries are saved but nobody is emailed.

Netlify filters spam, so check **Spam submissions** if something seems missing.
To add or rename a field, change `public/__forms.html`, `src/lib/inquiries/netlify-forms.ts` and `src/lib/inquiries/database.ts` together.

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
| Contact details, social links, Google verification | **Website details** in the admin dashboard |
| Budgets, pricing notes | `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Products, their status and their pages | `src/data/products.ts`. The interactive sketches are in `src/components/sections/product-sketch.tsx` |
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

## Admin dashboard

`/admin` opens the private dashboard: inquiries, clients, projects, partners with commission, and the public contact details.
It uses Netlify Identity to sign in and Netlify Database to store data. Both are part of the Netlify project.

**Set up once in Netlify**

1. Set the variable `ADMIN_EMAILS` to the addresses that may sign in, separated by commas, then deploy.
2. Open **Identity** and choose **Enable Identity**. Leave "autoconfirm" off: the email link is what proves that an address belongs to you.
3. Open `/admin`, choose **First time here? Create your account** and follow the link in the email. Only addresses in `ADMIN_EMAILS` are accepted.
4. Set registration to **Invite only**. The link to create an account then disappears. Invite more people under **Identity > Users**.

To remove someone, delete them under **Identity > Users** and take the address out of `ADMIN_EMAILS`.

**Try it locally**, without signing in and on an empty private database:

```bash
npm run dev:admin
```

**How it is protected**

- `src/proxy.ts` turns away visitors without a session and sets a strict content policy.
- `requireAdmin()` in `src/lib/auth/session.ts` asks Netlify Identity to verify the visitor's session, then checks that the address is confirmed and allowed. Every page, query and action calls it. New ones must too.
- `netlify/functions/identity.mts` refuses sign-ups from any other address.

**Change the database** by adding a file to `netlify/database/migrations`. Netlify applies it during the deploy. Never edit a file that was already deployed.

`/app/client` and `/app/partner` are still empty shells that nobody can open.

