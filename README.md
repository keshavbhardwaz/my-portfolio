# Keshav Bhardwaj — Resume Portfolio

A React-based resume portfolio showcasing three tailored resumes, deployable to Vercel.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it.

## 📄 Resumes Included

| Tab | Resume | Target Role |
|---|---|---|
| Platform Support | `resumes/01-platform-support-engineer.md` | Platform / Application Support Engineer (5 yrs) |
| DevOps Engineer | `resumes/02-devops-engineer.md` | DevOps Engineer (2 yrs) |
| Support → DevOps | `resumes/03-devops-career-transition.md` | DevOps Engineer (career transition, 5+2 yrs) |

## 🌐 Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Select this repo — Vercel auto-detects Vite/React
4. Click **Deploy** — done!

No build configuration needed.

## 📁 Project Structure

```
├── index.html
├── package.json
├── vite.config.js
├── resumes/
│   ├── 01-platform-support-engineer.md
│   ├── 02-devops-engineer.md
│   └── 03-devops-career-transition.md
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── index.css
    ├── data/
    │   └── resumes.js          ← All resume content lives here
    └── components/
        ├── ResumeView.jsx
        └── ResumeView.css
```

## ✏️ Updating Resume Content

All resume content is in `src/data/resumes.js`. Edit the three resume objects (`support`, `devops`, `devopsCareer`) to update any text, skills, or experience.

## 🎨 Tech Stack

- React 18
- Vite 5
- CSS (no UI framework — custom design system)
- Google Fonts: Syne, DM Sans, Space Mono
