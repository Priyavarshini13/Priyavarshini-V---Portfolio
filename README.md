# Priyavarshini V — Interactive Coffee Portfolio

**Vercel Deployment Link:** https://priyavarshini-v-portfolio.vercel.app/

An interactive, coffee-themed engineering portfolio built to be *played with*, not just read. A real 3D coffee cup you can drag and tilt, beans that scatter from your cursor, sachets you tear open, a carafe that fills as you scroll — all wrapped around the work of an AI/ML and software engineer with a strong interest in quantum computing.

> AI/ML • Full-Stack Development • Linux & Systems • Quantum Computing

---

## Highlights

| Interaction | What happens |
| --- | --- |
| **Move the cursor** | Floating 3D coffee beans push away from the pointer; a bean-shaped cursor trails it. |
| **Click anywhere** | Beans and coffee powder spill across the page. |
| **Drag the hero cup** | The cup tilts and slides. The coffee inside sloshes like a real liquid, and a few single drops spill over the rim once it is tilted far enough — then settle when you let go. |
| **Pick your brew** | Cappuccino, Latte, Espresso or Mocha — each has its own surface colour, crema and latte art, and spilled drops use the same colour. |
| **Scroll** | The cup glides between corners of the page, the background shifts between light, latte and dark roast, and the tapes speed up with your scroll speed. |
| **Tear a sachet** | Each project is a coffee sachet. Tear it open to see the details, tech stack and repository link. |
| **Skills flavour wheel** | Hover or click a slice to see that category's skills pop out. |
| **Contact receipt** | Choose what your message is about and the "receipt" writes the email subject for you. |

## Page sections

1. **Hero** — name, positioning, drink picker, 3D cup, quote
2. **About** — education, interests (draggable "bean" chips)
3. **Projects** — eight coffee-sachet cards
4. **Experience** — C-DAC (QC RISE), ECMT, Infosys Springboard, with a brew-progress carafe
5. **Technical Arsenal** — AI/ML, Software Engineering & Full Stack, Linux & Systems, Quantum Computing
6. **Research & Open Source** — research paper, Checkstyle (GSoC) contribution, grants, research interests
7. **Community** — leadership and ambassador roles as a loyalty stamp card
8. **Credentials** — certifications as a tasting flight
9. **Achievements** — competition results, prizes and fellowships
10. **Contact** — order receipt, coding profiles, social links

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 18, TypeScript (strict), Vite 5 |
| 3D | Three.js, React Three Fiber, Drei |
| Motion | Framer Motion |
| Icons | lucide-react (plus inline SVG for brand icons) |
| Styling | Plain CSS with CSS variables (no CSS framework) |
| Fonts | Fraunces (headings), Figtree (body) via Google Fonts |

---

## Getting started

**Requirements:** Node.js 18 or newer, and a browser with WebGL enabled.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check and create a production build in dist/
npm run build

# preview the production build locally
npm run preview
```

## Deploy to Vercel

1. Push this project to a GitHub repository (the included `.gitignore` keeps `node_modules` and `dist` out).
2. Go to [vercel.com](https://vercel.com), choose **Add New → Project**, and import the repository.
3. Vercel detects Vite automatically. The settings should read:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**. No environment variables are needed.
5. Copy the production URL and paste it at the top of this file, replacing `[paste here]`.

Prefer the command line?

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

Every push to your main branch redeploys automatically.

---

## Project structure

```
├── index.html                 # page shell, fonts, favicon
├── vite.config.ts             # Vite config (three.js is split into its own chunk)
└── src
    ├── main.tsx               # entry point
    ├── App.tsx                # all ten sections
    ├── data.ts                # ★ all portfolio content lives here
    ├── input.ts               # shared pointer / scroll / drink state
    ├── hooks.ts               # media queries and active-section hook
    ├── liquid.ts              # coffee liquid mesh + slosh and spill physics
    ├── styles.css             # theme variables and all styling
    └── components
        ├── World.tsx          # fixed 3D scene: cup, liquid, beans, smoke
        ├── CupGrab.tsx        # invisible drag handle over the hero cup
        ├── Director.tsx       # scroll tracking and light/latte/dark theme blending
        ├── Spill.tsx          # click-to-spill beans and powder (2D overlay)
        ├── Cursor.tsx         # bean cursor
        ├── Interactive.tsx    # tilt cards, kinetic text, marquee, scroll words
        ├── Nav.tsx            # pill navigation + mobile menu
        ├── Decor.tsx          # bean/steam SVGs, reveal animation
        └── ProjectArt.tsx     # illustrations for the project sachets
```

## Updating your content

Almost everything you will ever edit is in **`src/data.ts`**:

| To change… | Edit |
| --- | --- |
| Email, GitHub, LinkedIn | `links` |
| Navigation labels | `nav` |
| Projects (text, tech, repo links) | `projects` |
| Internships (dates, details) | `experience` |
| Skills | `skills` |
| Research paper, grants | `researchPaper`, `grants` |
| Community roles | `leadership` |
| Certifications | `certifications` |
| Achievements | `achievements`, `alsoRecognition` |
| Coding profiles | `codingProfiles` |

A few things worth revisiting as your work progresses:

- **Research paper** — currently shown as *Submitted*. Update `researchPaper.status` and `note` when the status changes.
- **Checkstyle** — add the pull-request link in `src/App.tsx` (Research section) when you want to link it directly.
- **CellSync AI / Cognitive Robot** — add `repo` fields in `projects` if you publish repositories.
- **Drinks** — names and colours live in `src/input.ts` (list) and `src/components/World.tsx` (`INFO`).

## How the 3D scene works

- **One fixed WebGL canvas** sits behind the whole page, so the beans and cup move with you as you scroll.
- **`Director`** measures sections and drives the cup's pose, the page theme and the scroll progress meter.
- **Cup liquid** is a real mesh inside the cup's inner wall. A damped spring models the surface slope; a drop budget makes spilling proportional to tilt (a few single drops, never a stream), and the level can never drain.
- **Beans** are instanced meshes that drift with scroll and scatter away from the pointer.
- **Click-to-spill** is drawn on a separate 2D canvas so it appears above every card.

## Accessibility and performance

- Respects `prefers-reduced-motion`: bean physics, smoke, spill bursts, parallax-style motion and most animations are switched off.
- Mobile gets fewer beans, fewer steam sprites and a lower pixel ratio. Touch drags on the cup tilt it horizontally while vertical swipes still scroll the page.
- Interactive elements are keyboard-focusable and labelled; the decorative 3D scene is hidden from assistive technology.
- Three.js is bundled in its own chunk (about 1 MB, ~285 KB gzipped), so the first visit loads the page content first and the 3D scene right after.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No 3D cup or beans | Make sure hardware acceleration / WebGL is enabled in your browser. |
| Fonts look different | Fonts load from Google Fonts — check your connection or ad-blocker. |
| `npm run build` shows a large-chunk notice | Expected: that chunk is Three.js. The limit is raised in `vite.config.ts`. |
| Drag on the cup does nothing | The handle only exists while the cup is in its hero position at the top of the page. |

---

© 2026 Priyavarshini V. · [GitHub](https://github.com/Priyavarshini13) · [LinkedIn](https://www.linkedin.com/in/priyavarshini-v-269233334/)
