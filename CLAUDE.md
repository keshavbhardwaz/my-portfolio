# Keshav Bhardwaj Portfolio

A modern, dark-themed portfolio website built with React and Tailwind CSS v4.

## Project Overview

**Owner:** Keshav Bhardwaj  
**Role:** Platform Support Engineer at Acquia  
**Contact:** keshavbhardwaj1194@gmail.com | +91-7404226206  
**LinkedIn:** https://www.linkedin.com/in/keshavbhardwaj/

## Tech Stack

- **Framework:** React 18 with Vite
- **Styling:** Tailwind CSS v4 (CSS-based configuration)
- **Build Tool:** Vite 5.4
- **Package Manager:** npm

## Project Structure

```
my-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Sticky navigation with scroll effect
│   │   ├── Hero.jsx         # Full-height hero section with CTAs
│   │   ├── ExpertiseGrid.jsx # 2x2 grid of core competencies
│   │   ├── Skills.jsx       # Technical skills organized by category
│   │   ├── Timeline.jsx     # Career journey timeline
│   │   ├── Achievements.jsx # Certifications and recognitions
│   │   ├── Writing.jsx      # Blog/articles section (placeholder)
│   │   └── Footer.jsx       # Site footer with contact links
│   ├── App.jsx              # Main app component
│   ├── index.css            # Tailwind config and custom styles
│   └── main.jsx             # React entry point
├── index.html               # HTML template
├── postcss.config.js        # PostCSS with @tailwindcss/postcss
├── package.json             # Dependencies and scripts
└── CLAUDE.md                # This file
```

## Design System

### Colors (Dark Theme)
- **Background:** `bg-slate-950` (deep dark)
- **Surface:** `bg-slate-900/50` (cards, sections)
- **Primary text:** `text-slate-200`
- **Secondary text:** `text-slate-400`
- **Muted text:** `text-slate-500`
- **Accent:** `text-cyan-400` / `bg-cyan-500`

### Custom CSS Classes (defined in index.css)
- `.btn-primary` - Cyan filled button with hover effects
- `.btn-secondary` - Outlined button with cyan hover
- `.section-container` - Max-width container with padding
- `.section-heading` - Uppercase cyan label for sections
- `.card` - Dark card with border and hover effects

### Typography
- **Font:** Inter (Google Fonts)
- **Weights:** 300, 400, 500, 600, 700

## Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Key Information for AI/Developer

### Profile Data Source
The portfolio content is based on:
- Resume: Contains skills, experience at Acquia and Diksha Technology
- Cover Letter: Contains career goals and achievements

### Core Competencies to Highlight
1. **Production Incident Management** - Sev 1/Sev 0 resolution
2. **Acquia Ecosystem** - Drupal, SearchStax, Site Studio, DAM
3. **Automation** - Python/Bash scripting for internal tools
4. **CI/CD** - Kubernetes, Docker, GitLab pipelines
5. **Monitoring** - Sumo Logic, New Relic, Grafana, Kibana

### Career Timeline
- 2012-2016: B.Tech ECE, Guru Jambheshwar University
- June 2021 - Dec 2022: Diksha Technology (Bharti Airtel)
- Dec 2022 - Present: Acquia Support Engineer

### Certifications
- Acquia Certified Cloud Pro Engineer
- Sumo Logic Fundamental Certificate

### Key Achievement
- Led Tier-1 support team with 20% improvement in resolution time

## Future Enhancements

Potential improvements for the next developer:
1. Add actual blog posts to the Writing section
2. Add a contact form with email functionality
3. Add project showcase section
4. Implement dark/light theme toggle
5. Add animations with Framer Motion
6. Deploy to Vercel/Netlify
7. Add SEO meta tags and Open Graph images
8. Add resume download button (PDF)

## Responsive Breakpoints

- Mobile: < 640px (sm)
- Tablet: 640px - 1024px (md)
- Desktop: > 1024px (lg)

All components use mobile-first responsive design with Tailwind breakpoints.
