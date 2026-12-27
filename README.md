# ASHISH.DEV — Developer Portfolio

React + Vite + Tailwind CSS + Framer Motion. Dark, responsive, video hero, terminal widget, GitHub integration, and a data-file-driven setup so you can personalize everything without editing components.

**Start here:** read [`PERSONALIZATION_GUIDE.md`](./PERSONALIZATION_GUIDE.md).

## Requirements
- Node.js 18+ (tested on Node 22)
- npm

## Install
```bash
npm install
```

## Develop
```bash
npm run dev        # http://localhost:5173
```

## Build & preview
```bash
npm run build      # outputs to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

## Project structure
```
ashish-portfolio/
├── public/
│   ├── favicon.svg
│   ├── downloads/       aurex.apk goes here
│   ├── images/
│   ├── projects/        project thumbnails + aurex/ screenshots subfolder
│   ├── resume/
│   └── videos/
├── src/
│   ├── components/      Navbar, Hero, About, Skills, Projects, Education, GitHub,
│   │                    Contact, Footer, Terminal, Background, SectionHeader
│   ├── pages/           AurexPage.jsx  ← dedicated Aurex landing page
│   ├── data/            profile, about, skills, projects, education, social,
│   │                    navigation, aurexConfig  ← edit these
│   ├── config/          siteConfig, themeConfig, animationConfig, backgroundConfig
│   ├── hooks/           useMotion, useActiveSection, useScrolled, useGithubData,
│   │                    useRoute
│   ├── utils/           helpers, applyTheme, BrandIcons
│   ├── styles/index.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example  vercel.json  vite.config.js  tailwind.config.js  index.html
```

## Environment variables (all optional)
See `.env.example`.

| Variable | Purpose |
|----------|---------|
| `VITE_FORM_ENDPOINT` | Formspree (or compatible) URL that receives contact form posts |
| `VITE_GITHUB_API_BASE` | Override GitHub API base (default `https://api.github.com`) |
| `VITE_SITE_URL` | Documentation only; set canonical/OG URLs in `index.html` |

Anything prefixed `VITE_` is public in the built site. Never put secrets in it.

## External services
- **Google Fonts** (Inter, JetBrains Mono), loaded from `index.html`.
- **GitHub public API**, no key needed (60 requests/hour per visitor IP; results cached per session).
- **ghchart.rshah.org** for the contribution graph image (falls back gracefully if unavailable).
- **Formspree** (optional) for the contact form.
- The hero video is hosted remotely; swap it in `backgroundConfig.js` (see the guide).

## Deploy to Vercel
**Via GitHub (recommended)**
1. Create a GitHub repo and push:
   ```bash
   git init && git add . && git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, import the repo. Vercel detects Vite (settings come from `vercel.json`: build `npm run build`, output `dist`).
3. Add `VITE_FORM_ENDPOINT` under Environment Variables if you use the contact form.
4. Click **Deploy**. Every push to `main` redeploys automatically.

**Via CLI**
```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production
```

After deploying, set your real URL and OG image in `index.html`.

## Aurex App page (`/aurex`)

The portfolio includes a dedicated landing and download page for the Aurex Android music app, accessible at `/aurex`.

All Aurex content is controlled from one file: **`src/data/aurexConfig.js`**.

### APK hosting

The APK is hosted on **GitHub Releases**, not inside this repository. The download URL is:

```
https://github.com/ashishmauryapoma/ashishmaurya/releases/download/v1.0.0/Aurex.apk
```

This is set in `aurexConfig.download.path`. Do not place the APK inside `public/downloads/`.

### Publish a new Aurex version

1. Build the new APK.
2. Create a new GitHub Release (e.g. `v1.1.0`) and upload the APK as a release asset named `Aurex.apk`.
3. Copy the new asset download URL from the GitHub Release.
4. In `src/data/aurexConfig.js`, update:
   ```js
   download: {
     available: true,
     path: "https://github.com/ashishmauryapoma/ashishmaurya/releases/download/v1.1.0/Aurex.apk",
     version: "1.1.0",
     size: "~XX MB",
     releaseDate: "DD Mon YYYY",
   }
   ```
5. Push to main — Vercel redeploys automatically.

### Update the download URL

Edit `download.path` in `src/data/aurexConfig.js` and push.

### Update version, size, and release date

Edit `version`, `download.size`, and `download.releaseDate` in `src/data/aurexConfig.js`.

### Add screenshots

1. Place screenshots in `public/projects/aurex/` (e.g. `screen-home.png`).
2. Add their paths to the `screenshots` array in `aurexConfig.js`:
   ```js
   screenshots: [
     "/projects/aurex/screen-home.png",
     "/projects/aurex/screen-library.png",
   ],
   ```

### Enable or disable downloads

- **Enable:** `download.available: true` — shows the Download APK button.
- **Disable:** `download.available: false` — shows a "Coming Soon" state.

### Navigate to the page

- From the portfolio: click the **Explore** button on the Aurex project card.
- Direct URL: `https://ashishmauryapoma.vercel.app/aurex`

### Deploy changes

Push to your main branch — Vercel redeploys automatically. The `/aurex` rewrite in `vercel.json` ensures direct URL navigation works.

## Accessibility & performance notes
- Respects `prefers-reduced-motion` (animations off, hero video paused).
- Hero video pauses off-screen, can be skipped on mobile or Save-Data, and falls back to a gradient/poster.
- Project images are lazy-loaded; the GitHub section is code-split.
- Semantic landmarks, skip link, keyboard-navigable menu, modal (Esc to close) and terminal.
