# Prashant Menaria — AI/ML Developer Portfolio

A responsive personal portfolio built with React, Vite, and Tailwind CSS to showcase selected software projects, technical skills, and professional background.

<p>
  <a href="https://mrdebug0.github.io/Portfolio/">Open Portfolio</a> ·
  <a href="https://github.com/mrdebug0/Portfolio">Source Code</a> ·
  <a href="https://www.linkedin.com/in/prashant-menaria-43a7b4320/">LinkedIn</a>
</p>

---

A modern, responsive personal portfolio built with **React**, **Vite**, and **Tailwind CSS**, featuring a continuous **Navy (`#14213D`) + Cream (`#F4EDE0`) + Coral (`#FF6B5B`)** fluted-glass backdrop, floating pill navigation, and borderless frosted glassmorphism.

---

## Features

- **Continuous Fluted-Glass Backdrop**: Full-page radial Navy, Coral, and Cream ambient glow with subtle fluted-glass ribbing across every section.
- **Floating Glass Navigation**: Sticky transparent header with a centered frosted-glass nav pill, profile avatar, and mobile drawer (`Escape`-key and click-to-close support).
- **Filterable Project Showcase**: Filter projects by category (`All`, `Full-Stack`, `AI & ML`) with live counts and an accessible native `<dialog>` Case Study modal.
- **Centralized Data Layer**: Update profile details, skills, projects, experience, and social links in one file (`src/data/portfolioData.js`).
- **Responsive & Accessible**: Mobile-first grid layouts, keyboard-navigable controls, semantic landmarks, and `prefers-reduced-motion` support.
- **Interactive Contact Section**: One-click copy-to-clipboard email button and a contact form that opens a pre-filled `mailto:` draft.

---

## Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 6](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono`

---

## Project Structure

```text
Portfolio/
├── public/
│   └── images/
│       ├── prashant-portrait.jpg
│       ├── hero-workspace.jpg
│       ├── project-ai-news.jpg
│       ├── project-leadgerx.jpg
│       ├── project-pdbot.jpg
│       └── project-movie.jpg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── AboutSkills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173/`).

### 3. Build for Production

```bash
npm run build
```

Preview the production bundle locally with:

```bash
npm run preview
```

---

## Customization

1. **Content & Links**: Edit `src/data/portfolioData.js` to update your bio, GitHub/LinkedIn URLs, skills, projects, and experience entries.
2. **Images**: Replace any image inside `public/images/` while keeping the same filenames (or update the paths in `src/data/portfolioData.js`).

---

## Deployment

This Vite app builds to static assets in `dist/` and can be deployed for free on:

- **Vercel** (`npm run build` / output directory: `dist`)
- **Netlify** (`npm run build` / publish directory: `dist`)
- **GitHub Pages**

---

## Contact

- **Name**: Prashant Menaria
- **Email**: prashantmenaria77@gmail.com
- **Location**: Udaipur, Rajasthan


---

## Author

**Prashant Menaria** · B.Tech Computer Science & Engineering (2027)

- Portfolio: https://mrdebug0.github.io/Portfolio/
- GitHub: https://github.com/mrdebug0
- LinkedIn: https://www.linkedin.com/in/prashant-menaria-43a7b4320/
