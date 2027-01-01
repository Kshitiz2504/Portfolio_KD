# Kshitiz Dixit — Data Engineering Portfolio

High-contrast Swiss-editorial portfolio website built with **React 18**, **Vite**, **TypeScript**, **Tailwind CSS v3**, **Framer Motion**, and **Lucide React**. Deployable directly to GitHub Pages from a single repository.

- **Default Theme:** Editorial Slate + Glacier Blue (`#FFFFFF` crisp white + `#273338` slate + `#1D6FA5` / `#58B4EB` glacier blue micro-accents)
- **Alternate Theme Toggle:** Obsidian Dark (`#06090F` / `#22D3EE`)
- **Interactive Features:** 60fps HTML5 Canvas Pixel Wave with cursor ripple & pause/play control, Interactive Pipeline Explorer (`SIMULATE BATCH RUN`), Cursor-tracking crosshair cards, Fullscreen Cobalt Menu Overlay, `Cmd/Ctrl + K` Command Palette, Cross-section Skill Highlighting, Dual-Format Resume Modal, Diagnostic FAQ Accordion, and Validated Contact Form.

## Local Development

```bash
npm install
npm run dev
```

Production build check:

```bash
npm run build
npm run preview
```

## Updating Portfolio Content (`src/data/profile.ts`)

All copy, metrics, pipeline code tabs, experience history, skills, GitHub repos, certifications, resume file paths, and contact links live in a single typed file:

- **`PROFILE`**: Name, headline, location, email, phone, LinkedIn, GitHub, and optional `formspreeEndpoint`.
- **`KPI_METRICS`**, **`PILLARS`**, **`ARCHITECTURE_STAGES`**, **`CODE_TABS`**: Hero KPI strip, USP pillars, pipeline explorer, and code snippets.
- **`CASE_STUDIES`** & **`GITHUB_REPOS`**: Anonymized US client case studies and editable public repo links.
- **`EXPERIENCE_HISTORY`** & **`EDUCATION`**: Career ladder (remember to confirm the exact legal entity name vs. payslip for Venture7 Technology if needed).
- **`CERTIFICATIONS`**: Verified certifications rendered automatically in `4://EXPERIENCE` (currently includes Microsoft Certified: Fabric Data Engineer Associate).
- **`SKILL_GROUPS`** & **`FAQ_ITEMS`**: Honest tiered skills matrix and recruiter diagnostic accordion.

## Replacing Resume Files (`public/resume/`)

Place your compiled resume editions inside `public/resume/` using these exact filenames:

- `Kshitiz_Dixit_Resume_Data_Engineering_Slate.pdf`
- `Kshitiz_Dixit_Resume_Data_Engineering_Slate.docx`
- `Kshitiz_Dixit_Resume_Data_Engineering_IIM_Classic.pdf`
- `Kshitiz_Dixit_Resume_Data_Engineering_IIM_Classic.docx`

The Dual-Format Resume Modal automatically detects when those files exist and enables inline PDF preview and direct downloads (displaying a clean fallback notice until they are added).

## Adding Animated Media Loops (`<MediaLoop />`)

By default, every case-study card displays a crisp animated SVG/pixel-grid pipeline schematic. To swap in a custom MP4, WebM, or GIF clip:

1. Place the file in `public/media/` (for example `public/media/healthcare-loop.mp4`).
2. Uncomment and set `mediaClip: './media/healthcare-loop.mp4'` on the matching item in `CASE_STUDIES` inside `src/data/profile.ts`.

## Deploying to GitHub Pages

1. Push this repository to GitHub with default branch `main`.
2. In your repository settings, navigate to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, builds with `base: './'` (`vite.config.ts`), and deploys `./dist` to GitHub Pages.
