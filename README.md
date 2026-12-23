<div align="center">

# Prashant Menaria — Developer Portfolio
### AI/ML · Full-Stack Development · Software Projects

A responsive portfolio website presenting selected projects, technical skills, and professional background.

[![Live Portfolio](https://img.shields.io/badge/Portfolio-Live-FF6B5B?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mrdebug0.github.io/Portfolio/)
[![Source Code](https://img.shields.io/badge/Source-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/mrdebug0/Portfolio)

</div>

---

## Overview

This portfolio is built with React, Vite, and Tailwind CSS. It uses a navy, cream, and coral visual identity with a glass-inspired interface, responsive navigation, and filterable project showcases.

The project content is centralized so profile information, skills, projects, experience, and social links can be maintained from a single data file.

## Contents

- [Highlights](#-highlights)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Run Locally](#-run-locally)
- [Build & Deployment](#-build--deployment)
- [Customization](#-customization)

## ✨ Highlights

| Feature | Description |
|---|---|
| Responsive layout | Mobile-first layouts for desktop, tablet, and mobile screens. |
| Project filters | Browse projects by All, Full-Stack, and AI & ML categories. |
| Case study modal | Open project details in an accessible dialog. |
| Centralized content | Manage portfolio data from `src/data/portfolioData.js`. |
| Glass-inspired UI | Navy, cream, and coral palette with frosted-glass styling. |
| Accessible interactions | Keyboard-friendly navigation and reduced-motion support. |
| Contact actions | Copy email and open a pre-filled email draft. |

## 🧰 Technology Stack

| Category | Technology |
|---|---|
| UI framework | React 19 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Typography | Plus Jakarta Sans, Inter, JetBrains Mono |
| Deployment | GitHub Pages |

## 📁 Project Structure

```text
Portfolio/
├── public/
│   └── images/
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

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/mrdebug0/Portfolio.git
cd Portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 🏗️ Build & Deployment

Create a production build:

```bash
npm run build
```

Preview it locally:

```bash
npm run preview
```

The site is deployed using GitHub Pages:

**Live URL:** https://mrdebug0.github.io/Portfolio/

## 🛠️ Customization

1. Update profile details, skills, projects, experience, and social links in `src/data/portfolioData.js`.
2. Replace images in `public/images/` or update their paths in the portfolio data.
3. Run `npm run build` to verify the production bundle before deployment.

## 🔗 Links

- **Live portfolio:** https://mrdebug0.github.io/Portfolio/
- **Source code:** https://github.com/mrdebug0/Portfolio
- **GitHub profile:** https://github.com/mrdebug0
- **LinkedIn:** https://www.linkedin.com/in/prashant-menaria-43a7b4320/

## Author

**Prashant Menaria** · B.Tech Computer Science Engineering · Expected 2027
