# Himanshu Singh — Portfolio Website

A premium, fully responsive Full Stack Developer portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React**.

## Tech Stack
- React 18 + Vite
- JavaScript
- Tailwind CSS (custom design system)
- Framer Motion (animations)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```
https://portfolio-website-six-nu-38.vercel.app/
Open the printed local URL (default: http://localhost:5173).

## Build & Preview

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Deploy to Vercel

> The demo is a Vercel preview deployment and the URL may change. Replace it
> with your stable production URL once the project is promoted to production.

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repo.
3. Vercel auto-detects Vite — no extra config required:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. Every push to `main` redeploys automatically.

## Customization
All editable content lives in `src/data.js`:
- Name, role, email, GitHub / LinkedIn / LeetCode links
- Skill groups, projects, education

### Profile photo
Place your portrait at `public/profile.jpg` (served at `/profile.jpg`).
If the file is missing, the hero shows a clearly marked placeholder.

### Resume
Replace `public/Himanshu-Singh-Resume.pdf` with your real one-page resume.
The current file is a generated placeholder.

### Contact form
The form validates input and then opens the visitor's email client with a
prefilled draft (mailto). It does **not** pretend a message was sent. To send
messages directly, connect a backend or a service such as Formspree.

## Project Structure
```
public/            static assets (profile.jpg, resume PDF, favicon)
scripts/           placeholder PDF generator
src/
  components/      Navbar, Hero, About, Skills, Projects, Education,
                   GitHub, Resume, Contact, Footer, SectionHeading, ProfilePhoto
  data.js          all editable content
  App.jsx          page assembly + scroll progress
  index.css        Tailwind layers + design tokens
  main.jsx         React entry
```

## Notes
- Project GitHub / live demo links are placeholders (`#`) — update in `src/data.js`.
- GitHub contribution graph is a placeholder; wire in real data when available.# Portfolio-Website
