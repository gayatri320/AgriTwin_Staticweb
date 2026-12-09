<<<<<<< HEAD
# AgriTwin – AI-Based Multi-Agent Digital Twin (Frontend)

Smart Agriculture. Smarter Decisions. A React + Vite frontend demo. **No backend. All data is sample/demo data.**

## Run in VS Code
1. Install Node.js 18+ from nodejs.org.
2. Open this folder in VS Code (File → Open Folder).
3. Open the terminal (Ctrl + `) and run:
   ```
   npm install
   npm run dev
   ```
4. Open the URL shown (usually http://localhost:5173).

Build for production: `npm run build` then `npm run preview`.

## Background video
Your video is already at `public/assets/agritwin-background.mp4`.
To replace it, overwrite that file keeping the same name. Tip: keep it under ~10 MB (720p/1080p, H.264 MP4) for fast loading. If the file is missing, the hero shows a green gradient fallback.

## Carousel images
`public/assets/images/slide1-4.svg` are placeholder illustrations. Replace with your own photos (jpg/webp) and update the `src` paths in `SLIDES` inside `src/data/demoData.js`.

## Structure
- `src/components` – one file per section/container
- `src/data/demoData.js` – all demo data
- `src/styles` – global, navbar, hero, components, responsive CSS

## Pre-submission checklist
- [ ] `npm install` and `npm run dev` run without errors
- [ ] Browser console has no errors
- [ ] Hero video plays (muted, looping); gradient fallback if renamed
- [ ] All 6 nav links scroll and highlight; mobile menu opens/closes
- [ ] Carousel arrows, dots, auto-slide, hover pause, swipe
- [ ] Crop tabs/arrows update all values
- [ ] Statistics count up
- [ ] Simulation runs, shows results, Run again/Reset work; Explore Analytics scrolls
- [ ] Market slider arrows work
- [ ] Supply chain stages expand; agent modal opens/closes (Esc, backdrop)
- [ ] 7/30/90-day filters change the charts
- [ ] No horizontal scroll at 1920, 1440, 1024, 768, 480, 375 px
- [ ] Update the GitHub link in `Footer.jsx`; push to GitHub

## v2 additions
- **Cinematic scroll sections** after the hero (video-backed parallax, count-up numbers, interactive challenges, before/after bars, orbiting agents).
- **Multilingual**: English, हिन्दी, मराठी (globe button in navbar). Translations live in `src/i18n/dict.js`; untranslated text falls back to English. Please have a native speaker review the Hindi/Marathi text.
- **Login / Sign Up** (`#/login`, `#/signup`) – demo only, no real accounts or server.
- **Dashboards** for Farmer, FPO, Warehouse and Transporter (`src/components/dashboard/`). On the login page use "Quick demo access" to open any of them.
- All dashboard data is sample data in `dashboard/data.js`.
=======
# AgriTwin-frontend
AI Based multiagent digital twin for agriculture supply chain.
# 🌱 AgriTwin – AI-Based Multi-Agent Digital Twin for Agricultural Supply Chain Optimization

**Smart Agriculture. Smarter Decisions.**

AgriTwin is a frontend demonstration of a digital twin platform for the agricultural supply chain in the Nashik region of Maharashtra, India. It shows how farms, storage, transportation and markets can be connected through five cooperating AI agents.

> ⚠️ **Demo notice:** This is a static frontend project. There is no backend, database or real API. All numbers, charts, weather, prices and dashboards are **sample data** and are not live predictions.

## ✨ Features

**Website**
- Full-screen video hero with floating demo cards
- Cinematic scroll sections: *AgriTwin by the Numbers*, *Challenges in Agriculture*, *Why AgriTwin?*, and an orbiting *Meet the Agents* view
- Six interactive containers: image carousel, overview, crop monitoring slider, statistics, simulation and analytics buttons, market and logistics slider
- Animated supply chain flow: Farm → Storage → Transportation → Market
- Five AI agent cards with detail modals
- Analytics dashboard (Recharts) with 7 / 30 / 90 day filters
- Weather and climate insights (simulated)

**Platform**
- 🌐 Multilingual: English, हिन्दी (Hindi), मराठी (Marathi)
- 🔐 Demo Login and Sign Up (no real accounts)
- 📊 Role-based dashboards: Farmer, FPO, Warehouse, Transporter
- 📱 Fully responsive (375px to 1920px), keyboard accessible, respects reduced-motion settings

## 🛠️ Tech Stack

React 18 · Vite · Framer Motion · Recharts · Lucide React · CSS3 (Grid, Flexbox)

## 🚀 Getting Started

**Requirements:** Node.js 18 or newer

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the URL shown in the terminal, usually http://localhost:5173.

```bash
# Production build
npm run build
npm run preview
```

## 🎬 Background Video

The hero video is at `public/assets/agritwin-background.mp4`.
To use a different video, replace that file and keep the same name. A short MP4 (H.264, under about 10 MB) loads fastest. If the video fails to load, a green gradient fallback is shown.

## 🔑 Demo Accounts

Open **Login** and use **Quick demo access** to enter any dashboard instantly, or select a role and enter any email (with `@`) and a password of at least 4 characters. Nothing is stored on a server.

| Role | Dashboard pages |
|------|-----------------|
| Farmer | Overview, My Farm, Crop Registration, Weather, Market Prices, Reports |
| FPO | Overview, Members, Collections, Analytics, Reports |
| Warehouse | Overview, Warehouses, Capacity, Cold Storage, Spoilage Monitor, Purchase Orders |
| Transporter | Overview, Vehicles, Assignments, Route Optimization, GPS Tracking, Trade Analytics |

## 📁 Project Structure

```
agritwin-frontend/
├── public/assets/            # background video and images
├── src/
│   ├── components/
│   │   ├── dashboard/        # Dashboard shell, pages and sample data
│   │   ├── Navbar.jsx, Hero.jsx, Cinematic.jsx, About.jsx
│   │   ├── FeatureCards.jsx  # six assessment containers
│   │   ├── SupplyChain.jsx, Agents.jsx, Analytics.jsx
│   │   └── Weather.jsx, Footer.jsx, Auth.jsx
│   ├── data/demoData.js      # website sample data
│   ├── i18n/                 # language context and translations
│   ├── styles/               # global, navbar, hero, components, cinematic, dashboard, responsive
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

## 🌍 Adding or Editing Translations

Translations live in `src/i18n/dict.js`. The English text is the key. Wrap new text in `t('Your text')` and add its Hindi and Marathi versions. Any missing translation falls back to English.

## 🧠 Planned Full System (not part of this frontend)

LangGraph multi-agent orchestration, Python ML models, FastAPI, PostgreSQL, MongoDB and Neo4j. The agents are Harvest, Storage, Logistics, Market and Climate Risk.

## ✅ Pre-Submission Checklist

- [ ] `npm install` and `npm run dev` run without errors
- [ ] No browser console errors
- [ ] Hero video plays and loops
- [ ] All navbar links scroll and highlight; mobile menu works
- [ ] Carousel, crop slider, market slider and simulation work
- [ ] Charts update with the 7 / 30 / 90 day filters
- [ ] Language switcher works on the site, login page and dashboards
- [ ] All four dashboards open from the login page
- [ ] No horizontal scrolling at 1920, 1440, 1024, 768, 480 and 375 px

## 👤 Author

Gayatri Dhangar · K.K.Wagh Institute of engineering education and reserch,nashik 


>>>>>>> de41306a4dd7aa8f126832229a89363b281cf7b8
