# Personalization Guide

Everything personal lives in `src/data/` and `src/config/`. You never need to touch `src/components/`.
Anything still containing `TODO` is a placeholder. Nothing about you has been invented.

Legend: **REQUIRED** = site looks incomplete without it. *Optional* = hidden automatically when empty.

---

## 1. Edit these first (in order)

| # | File | What to do |
|---|------|-----------|
| 1 | `src/data/profile.js` | Name, full name, title, tagline, email, location, availability |
| 2 | `src/data/social.js` | GitHub username + social URLs |
| 3 | `src/data/about.js` | Your introduction, journey, interests, goals, achievements |
| 4 | `src/data/skills.js` | Your real skills only |
| 5 | `src/data/projects.js` | Replace the 3 placeholder projects |
| 6 | `src/data/education.js` | Replace the placeholder entry |
| 7 | `public/resume/resume.pdf` | Replace with your resume |
| 8 | `index.html` | Page title, description, Open Graph tags |

---

## 2. Personal details checklist

### `src/data/profile.js`
| Field | Status | Example |
|-------|--------|---------|
| `name` | **REQUIRED** | `"Ashish"` (shown big in the hero) |
| `fullName` | **REQUIRED** | `"Ashish Kumar"` (footer) |
| `title` | **REQUIRED** | `"Full-Stack Developer"` |
| `tagline` | **REQUIRED** | `"I build fast, accessible web apps."` |
| `email` | **REQUIRED** | `"you@example.com"` (enables the mailto fallback in the contact form) |
| `location` | *Optional* | `"Lucknow, India"` |
| `availability.available` | *Optional* | `true` / `false` |
| `availability.text` | *Optional* | `"Open to internships"` |
| `availability.show` | *Optional* | `false` hides the status line |
| `resume.enabled` | *Optional* | `false` hides the button |

### `src/data/social.js`
```js
github: { username: "your-username", profileUrl: "" },   // username REQUIRED for the GitHub section
links: [
  { id: "github",    label: "GitHub",    url: "https://github.com/your-username", icon: "github" },
  { id: "linkedin",  label: "LinkedIn",  url: "https://linkedin.com/in/you",      icon: "linkedin" },
  { id: "instagram", label: "Instagram", url: "",                                 icon: "instagram" }, // optional
]
```
**Add a new link:** add an object `{ id, label, url, icon }`. Icons: `github, linkedin, instagram, twitter, youtube, mail, globe`.
**Remove a link:** delete it or leave `url` empty.

### `src/data/about.js` (all *optional*)
```js
introduction: ["First paragraph.", "Second paragraph."],
journey: [{ period: "2024", title: "Started learning React", description: "Built my first app." }],
interests: ["Web development", "Open source"],
learningGoals: ["TypeScript", "System design"],
achievements: [{ title: "Real achievement", year: "2025" }],   // only things that are true
```

### `src/data/skills.js`
```js
{ category: "Frontend Development", icon: "layout", items: [
  { name: "React", level: "Intermediate" },   // level is optional
  { name: "Tailwind CSS" },
]}
```
- **Add a skill:** add `{ name: "..." }` to a category's `items`.
- **Add a category:** add `{ category: "Mobile", icon: "mobile", items: [...] }`.
- Category icons: `code, layout, server, database, brain, wrench, cpu, layers, cloud, mobile, design, box, git, terminal`.
- Empty categories are hidden. Skip `level` unless you want it displayed.

### `src/data/projects.js`
```js
{
  id: "my-app",                        // REQUIRED, unique; /#project-my-app opens its details
  name: "My App",                      // REQUIRED
  description: "One-line summary.",    // REQUIRED
  details: "Longer write-up shown in the details window.",
  category: "Web",                     // used for filter chips
  technologies: ["React", "Node.js"],  // also used for filter chips
  thumbnail: "/projects/my-app.png",   // file in public/projects/
  screenshots: ["/projects/my-app-1.png"],
  github: "https://github.com/you/my-app",
  demo: "https://my-app.vercel.app",
  status: "Completed",                 // Completed | In Progress | Planned | Archived
  featured: true,                      // large card at the top
}
```
**Add a project:** append an object to the array. **Delete placeholders** (or remove `isPlaceholder: true`) so the "Placeholder" badge disappears. Filter chips appear automatically once you have 2+ distinct categories/technologies.

### `src/data/education.js`
```js
{ institution: "Your School", course: "Class XII (Science)", startYear: "2023", endYear: "2025",
  description: "Optional text.", achievements: ["Only real ones"] }
```
**Add an entry:** append another object. Newest-first or oldest-first is up to you.

---

## 3. Site configuration

| File | Controls |
|------|----------|
| `src/config/siteConfig.js` | Page title, logo text, **section on/off switches**, terminal on/off + prompt, footer text |
| `src/config/backgroundConfig.js` | Hero video URL, on/off, overlay darkness, fallback gradient, poster image, mobile behavior, particle/grid/glow toggles |
| `src/config/animationConfig.js` | Master animation switch, speed, hover and scroll effects, terminal typing speed |
| `src/config/themeConfig.js` | Colors, fonts, radius, shadows |
| `src/data/navigation.js` | Nav labels/order |

Hide a section: set it to `false` in `siteConfig.sections` (it disappears from the nav too).

---

## 4. Replace the resume
Drop your file at `public/resume/resume.pdf` (same name), or use another name and update `resume.path` / `resume.downloadName` in `profile.js`. The current file is a placeholder PDF.

## 5. Replace or disable the background video
Edit `src/config/backgroundConfig.js`:
- **New remote video:** set `hero.videoUrl` to the new URL.
- **Your own file:** put it in `public/videos/hero.mp4` and set `videoUrl: "/videos/hero.mp4"`. Keep it small (under ~8 MB, 1080p or lower, H.264 MP4).
- **Disable:** `videoEnabled: false`. The gradient (or `posterUrl` image) is used instead.
- **Darker/lighter text overlay:** `overlayOpacity` (0 to 1).
- **Skip video on phones:** `disableOnMobile: true`.

## 6. Images and favicon
- Project images: `public/projects/`. General images: `public/images/`.
- Favicon: replace `public/favicon.svg`.
- Social preview: add `public/images/og-image.png` (1200x630), then uncomment and fill the `og:url` / `og:image` tags in `index.html`.

## 7. Contact form
The form validates input but never claims a message was sent unless a real service accepts it.
1. Create a free form at https://formspree.io and copy its endpoint.
2. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxx`.
3. On Vercel, add the same variable under Project Settings > Environment Variables, then redeploy.

Without an endpoint, but with `email` set in `profile.js`, the button opens the visitor's email app (mailto). With neither, it shows a clear "not connected" error.

## 8. GitHub section
Set `github.username` in `social.js`. Shows repo count, followers, top 6 original repositories and a contribution graph (via the free `ghchart.rshah.org` image service). If the API is rate-limited or offline, a fallback card links to your profile.
