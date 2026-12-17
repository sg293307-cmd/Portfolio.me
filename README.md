# Sweety Gupta — Portfolio (static)

The picnic-table portfolio design from Folder 1, with all placeholder content replaced by Sweety Gupta's verified portfolio data. Plain static HTML/CSS/JS — no build step.

## Run

Serve this folder as the site root over HTTP (the main page uses `<base href="/">` and the hero videos use HTTP Range requests):

```sh
npx serve .
# or deploy the folder to any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages)
```

Then open the printed URL, e.g. `http://localhost:3000/`.

> `python3 -m http.server` does not support Range requests, so the hero video may stall there. Use a server/static host with Range support.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Main picnic portfolio: hero postcard, Selected work (5 stamps), Milestones (4 cards), sticker/contact sheet, closing contact page on the unfolded paper |
| `/minimal/` | Minimal letter view with light/dark theme toggle; opens case pages in the same theme |
| `/work/<id>.html` | Case letters for `sentinel`, `leetmetrix`, `solo-leveling`, `nit-patna-club-website`, `nexusforce` |
| `/resume.pdf` | One-page résumé generated from the verified data |
| `/work/og/*.jpg`, `/og-postcard.jpg` | Social share images |

Case pages are normally opened inside the main site (`/?embed`/minimal flow). Loading `/work/<id>.html` directly redirects to `/#<id>`, which opens the matching letter.

## Content notes

- Source of truth: `../portfolio/data/portfolio.ts` (verified data).
- **Work** — featured stamp is Sentinel; the four other stamps are LeetMetrix, Solo Leveling, NIT Patna Web & Coding Club and NexusForce. Only Sentinel has a public live link (`https://sih26188-pearl.vercel.app`); the other four show a non-clickable "No public live link yet" label and state no public live/repo links.
- **Milestones** — the four-card testimonial layout is reused as milestones: Competitive Programmer (323 LeetCode problems solved — 180 easy, 127 medium, 16 hard, verified from the public LeetCode profile), Open Source Contributor (14 merged PRs across 5 repositories, verified from GitHub), Web Team Lead · TeamStateLess (Web & Coding Club, NIT Patna) and B.Tech CSE NIT Patna (CGPA 8.0/10). Each poster has exactly one corner sticker that drops onto it (LeetCode, GitHub, Web & Coding, NIT Patna), matching the original peel-onto-card mechanic; no extra decorative stickers fall in the milestone scene.
- **Sticker sheet** — the ten "client" stickers are honest tech/affiliation stickers (NIT Patna, Web & Coding Club, Robotics Club, SIH, LeetCode, Python, React, Next.js, Firebase, GitHub); the blank "YOUR LOGO HERE" sticker opens the email form.
- **Contact** — Email, LinkedIn, GitHub, LeetCode and Résumé stickers link to Sweety's verified profiles/file. The email form has no backend: a valid submit opens a pre-filled `mailto:` draft and clearly says nothing is sent from the site.
- **Closing contact page** — after the sticker sheet, the crumpled ball of paper opens into a second contact page (same blue-and-yellow theme): a short note ("Let's turn vision into code." / "Available for internships, research collaborations, and ambitious product builds.") beside the same "Say hi to me" Email, LinkedIn, GitHub, LeetCode and Résumé stickers. Email copies the address and stamps COPIED; the others open the verified profiles/file in a new tab.

## Assets & disclosures

- **Stock imagery:** the hero background film/photos (`hero*.mp4`, `hero*-poster.jpg`, `hero-intro-poster.jpg`) and the polaroid photos (`photos/1.jpg`–`5.jpg`) are decorative stock nature/object photos from Unsplash. They are not photos of Sweety.
- **Project stamps:** the five artwork posters (`stamps/`, `stamps/mini/`, plus the gingham previews in `work/og/` and `work/thumbs/`) are recoloured versions of Sweety's own supplied poster illustrations — linework, lettering and layout are unchanged, only the ink colours were swapped so each project has its own palette. They are illustrated stamps, not screenshots of real apps.
- **Generated art:** client/sticker art (`clients/`), favicon/apple icon and `og-postcard.jpg` were generated programmatically for this site from the verified data; they are not real client logos or photos.
- **Résumé:** `resume.pdf` was rebuilt as a one-page résumé using only the verified fields in `portfolio.ts` (the placeholder draft that shipped with the earlier scaffold, containing sample links and projects, is not used).
- **External requests:** Google Fonts only (plus the Sentinel live link when clicked).

## Structure

```
index.html, *.js            main picnic experience (Folder 1 scripts, content constants updated)
minimal/index.html          minimal view
work/                       case pages, shared case.css + letter.js, og/ and thumbs/
clients/, stamps/, photos/  artwork and imagery
sound/                      garden / shutter / slurp audio
hero*.mp4, *-poster.jpg     hero film and posters (wide 1600×900, tall 800×1160)
resume.pdf                  verified-data résumé
favicon.svg, apple-touch-icon.png, og-postcard.jpg
```
