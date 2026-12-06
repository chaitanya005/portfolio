# Chaitanya Muvvala — Portfolio

A one-page portfolio website for Chaitanya Muvvala, Software Engineer
(React, Vue, TypeScript, Node.js, and AI).

It leads with FactSet production web work (Comparison Grid and Search
Intelligence — in words only; the code belongs to FactSet), then shows
seven projects in this order:

1. Returns-Policy Assistant — LoRA fine-tuning, Qwen3-8B
2. Basketo — crypto baskets, with a screen recording
3. Spontstore — real business, co-founded, sole developer
4. Exploiting Podcast — podcast site, team page
5. FitBox — freelance UI work
6. Movie Carousel — movie app
7. Aarogya ID — freelance healthcare interoperability (ABDM / FHIR)

Then Experience, Skills, Achievements, Education, and Contact, with a
Download CV button.

## Run locally

No build step. No dependencies to install.

```bash
# Option 1 — just open it
open index.html          # macOS
# or double-click index.html in your file manager

# Option 2 — serve it (recommended, so the video and fonts load exactly
# as they will when deployed)
npx serve .
# then open the http://localhost:3000 address it prints
```

## Project structure

```
.
├── index.html                  # Page content, in order. Edit text/links here.
├── assets/
│   ├── css/
│   │   └── style.css           # All styles, light + dark theme
│   ├── js/
│   │   └── main.js             # Theme switch, counters, typer, reveal
│   │                           # animations, Basketo video autoplay
│   ├── images/
│   │   ├── basketo-detail.png  # Basketo video poster frame
│   │   ├── exploit-thumb.jpg   # Exploiting Podcast team page
│   │   ├── spontstore-thumb.jpg
│   │   ├── fitbox-thumb.jpg
│   │   └── movie-thumb.jpg
│   ├── videos/
│   │   └── basketo-walkthrough.mp4   # 14.7s clip, from 7s onwards
│   └── chaitanya-muvvala-cv.pdf      # CV linked from Contact
├── vercel.json                 # Vercel static config + cache headers
├── netlify.toml                # Netlify static config + cache headers
└── .gitignore
```

## How to update a project

1. Open `index.html` and find the project card by its `<h3>` title.
2. Change the text, tags, or link in that card only. Keep the same
   class names (`proj`, `preview`, `plink`) so the styling stays.
3. To replace a thumbnail, drop the new image into `assets/images/`
   and update the `src` and `alt` on that card's `<img>`.
4. To replace the Basketo video, drop the new file into
   `assets/videos/` as `basketo-walkthrough.mp4` (H.264, yuv420p —
   the format all browsers play) and update the poster in
   `assets/images/basketo-detail.png` if needed.
5. To update the CV, replace `assets/chaitanya-muvvala-cv.pdf`
   with the new file under the same name.
6. To change the order, move the whole `<article class="proj …">…</article>`
   block for that project. Do not change the order in the nav only.