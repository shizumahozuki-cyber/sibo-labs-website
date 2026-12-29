# Sibo Labs showcases

Six complete demonstration websites and an index that links them. Each site has its own brand, layout, type, colours, pictures and behaviour. Only invisible infrastructure is shared: image loading, form validation, the demo form handler, the model loader and the slim bar that leads back to the index.

| Folder | Site | Direction | Try this first |
| --- | --- | --- | --- |
| `index` | Six directions | Sibo Labs | Drag the leaf in "Find your direction" |
| `atelier-form` | Atelier Form | Minimalist | Slide a photo into its construction drawing |
| `nexora` | Nexora | Futuristic | Open the core, then give the agent a job |
| `maison-solene` | Maison Soléne | Luxury | Drag the sun, then write a reservation |
| `playform-studio` | Playform Studio | Creative | New haircut, then throw the posters |
| `novacare-dental` | Novacare Dental | Business | Point at a tooth, then book a visit |
| `vantor-automotive` | Vantor Automotive | Immersive | Scroll the film, then build a car |

All businesses, people, prices and figures are fictional.

## Run it

Needs Node 20.9 or newer. Everything happens in this folder. The main website only has an entry to ignore it in three files: `tsconfig.json`, `eslint.config.mjs` and `src/app/globals.css`. Keep the last one: without it, Tailwind copies classes from here into the main site's CSS and doubles its size.

```bash
cd showcases
npm install
npm run dev                  # index on :3100 and the six sites on :3101 to :3106
npm run dev:nexora           # or just one
```

## Build it

```bash
npm run build                # static files in dist/, made for https://your-domain/showcases/
npm run serve                # look at the result on http://localhost:3190/showcases/
npm run check                # every link, picture, heading, label and id in dist/
npm run lint && npm run typecheck
```

Settings, all optional and read at build time:

| Variable | Default | Meaning |
| --- | --- | --- |
| `SHOWCASES_BASE` | `/showcases` | Folder on the final domain. Use an empty value if the collection gets its own domain. |
| `NEXT_PUBLIC_MAIN_SITE` | `/` | Where "Back to Sibo Labs" and "Start a project" lead. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | not set | Makes the forms real, see below. |

### Put it online

**Own address, simplest.** Create a second Netlify site from this repository with base directory `showcases`. `showcases/netlify.toml` holds the build settings. Set `NEXT_PUBLIC_MAIN_SITE` to the address of the main site.

**Under the main domain.** Deploy as above without `SHOWCASES_BASE=""`, then add one proxy rule to the main site's `netlify.toml`:

```toml
[[redirects]]
  from = "/showcases/*"
  to = "https://YOUR-SHOWCASES-SITE.netlify.app/showcases/:splat"
  status = 200
```

### Portable preview

`npm run preview` bundles the same pages with Vite into `preview/dist`. It works from any folder or static host without server rules, because pages live behind the hash. Use it for sharing drafts, not for the public site: the Next.js build has real addresses, prerendered HTML and page titles for search engines.

## How it is put together

```
showcases/
  index/  atelier-form/  nexora/  ...   one Next.js app each: src/app, src/components, src/data, public
  shared/src/                           infrastructure used by all, no visual styling
  tools/                                build, dev and image scripts, Blender scenes
  preview/                              portable preview builder
```

- Design tokens live at the top of each site's `src/app/globals.css`, with a comment on the layout idea.
- Texts, projects, rooms, treatments and cars live in `src/data`.
- `page.tsx` files stay free of hooks, and both builds use the same components.
- Real-time 3D (Nexora, Playform, Vantor) loads only in the browser, stops drawing off screen, lowers its resolution on phones, and falls back to a picture without WebGL. Vantor watches its own frame rate: it gets lighter first, then offers pictures instead. Its scroll film becomes a series of stills for people who prefer less motion.

## Forms

No form pretends. `shared/src/deliver.ts` is a documented demo handler: it validates, waits a moment and answers `demo`; nothing leaves the browser, and every page says so in its confirmation.

To connect a real backend, set `NEXT_PUBLIC_FORM_ENDPOINT` before building. Each form then posts JSON, `{ site, form, data, sentAt }`, and any 2xx answer counts as delivered. The sites switch to their "sent" texts by themselves, and show an error with the typed text kept if delivery fails.

## Pictures and models

All photographs are original renders. To swap one, replace the files in `public/images` and update its size in `src/data/photos.ts`. To make new ones:

```bash
python tools/blender/ridge.py a            # Blender as a Python module (bpy), writes PNG
python tools/images.py <render folder>     # responsive WebP files and photos.ts for every site
```

The scenes expect a working folder with `models/`, `tex/` and `out/` next to `scenes/`; see `ROOT` in `tools/blender/lib.py`. `tools/blender/prepare-car.mjs` and `bust_ao.py` turn the raw models into the files in `public/models`.

Sources and licences are listed in [CREDITS.md](CREDITS.md).
