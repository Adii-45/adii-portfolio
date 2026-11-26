# Aditya — Design × Dev Portfolio

Built from the "Portfolio Design" canvas. Stack: Next.js 16 (App Router) · TypeScript · Tailwind v4 · Lenis · GSAP + ScrollTrigger · Motion.

```bash
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Filling in your real data

Everything shown on the site lives in `src/content/` — no copy is hardcoded in components.

| File | What's in it |
| --- | --- |
| `site.ts` | name, city, email (display + `mailto:`), CV link, socials, availability, stats, "currently" |
| `projects.ts` | the 12 projects + case-study fields (overview, problem, goal, results, quote). Each has a `track` (`design` / `dev`) that decides whether it shows on /work/design or /work/dev, and a `type` for that page's filter chips. `tracks` holds each page's title, tagline and filters. Add `cover: "/covers/x.jpg"` to replace the illustrated placeholder with a real image |
| `home.ts` | marquee words, services, process steps, toolbox chips |
| `about.ts` | intro, skills, timeline, values, sticker-wall labels |
| `playground.ts` | experiments, featured experiment, lab notes |
| `contact.ts` | project types, budgets, FAQ |
| `opensource.ts` | GitHub stats, OpenTelemetry roles + workstreams, the PR list, programs. A snapshot (25 Nov 2026), nothing is fetched at runtime; refresh numbers and PRs here |

Counters (`[N]` placeholders) start animating automatically once you put a real number in.

- Photo: `public/aditya.jpg`, referenced as `photo` in `site.ts` and rendered by `Portrait` (`components/ui/bits.tsx`). Swap the file to change it everywhere.
- CV: drop `cv.pdf` into `public/` and set `cvHref: "/cv.pdf"` in `site.ts`.
- Contact form: posts to `src/app/api/contact/route.ts`, which validates and logs. Plug in an email provider (Resend, Postmark…) where the `TODO` is.

## Motion map (matches the Motion spec tags)

| Tag | Where |
| --- | --- |
| M01 letter rise | `.ltr` in `globals.css`, `components/home/Hero.tsx` |
| M02 floating stickers + parallax | `components/motion/Parallax.tsx` |
| M03 velocity marquee | `components/motion/Marquee.tsx` |
| M04 word fill | `components/motion/WordFill.tsx` |
| M05 card stack | `components/home/SelectedWork.tsx` |
| M06 service sweep + preview | `components/home/Services.tsx` |
| M07 process pipeline (wire scrub + stations light up) | `components/home/Process.tsx` |
| M08 bento pop / counters / chips | `components/home/AboutBento.tsx`, `motion/Counter.tsx` |
| M09 / L03 tiles play on hover | `components/playground/ExperimentTile.tsx` |
| M10 footer curtain + magnet | `components/layout/Footers.tsx`, `motion/Magnetic.tsx` |
| M11 page wipe | `components/motion/PageTransition.tsx` (`TLink`) |
| M12 preloader | `components/motion/Preloader.tsx` |
| M13 cursor | `components/motion/Cursor.tsx` |
| M14 smooth scroll + smart nav | `components/motion/SmoothScroll.tsx`, `layout/Header.tsx` |
| W00 work hub (/work: three doors + everything) | `components/work/WorkHub.tsx` |
| W01–W04 (/work/design, /work/dev) | `components/work/WorkIndex.tsx` (`TrackIndex`) |
| N01 nav “Work ▾” dropdown | `components/layout/Header.tsx` (`WorkMenu`) |
| N02 theme toggle (icon spin + circular reveal) | `components/ui/ThemeToggle.tsx` |
| C01–C06 | `components/case/CaseParts.tsx` |
| L01–L04 | `components/playground/PlaygroundParts.tsx` |
| A01–A05 | `components/about/AboutParts.tsx` |
| K01–K04 | `components/contact/ContactParts.tsx` |
| M15 open-source home band | `components/home/OpenSourceTeaser.tsx` (program chips use `motion/ChipPit.tsx`, shared with the toolbox) |
| O01–O05 (/open-source) | `components/oss/OssParts.tsx` |

`prefers-reduced-motion` turns off Lenis, marquees, parallax, pins, the cursor, trail and confetti; reveals fall back to short fades.

## Dark theme

Light is the original design and is untouched. Dark is opt-in via the round toggle in the header
(defaults to light for new visitors, remembered in `localStorage.theme`, applied before paint by
`themeScript` in `app/layout.tsx`).

How it works (`app/globals.css`, "Dark theme" block): neutral tokens flip dark, and every tinted
surface — lime, butter, bubblegum, sky, mint, lilac, tangerine, blue, whether set by class or inline
style — resets the tokens back to light values, so things sitting on a tint keep ink text and ink
outlines. Ink pills flip to paper; ink blocks become dark islands. To keep a new component correct
in dark, use the existing token classes (`text-ink`, `bg-white`, `bd`, `text-muted`…) rather than raw hex.

The matching artboards are on the canvas, to the right of the light ones (`Dark*.dc.html`).
