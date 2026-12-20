# Advocate Bheemsen Tiwari — Official Portfolio Website

Informational portfolio website for **Advocate Bheemsen Tiwari** (`LLB`, Enrollment No. `UP11479/2023`), practicing at the **District & Sessions Court, Ayodhya, Uttar Pradesh**.

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Lucide Icons
- Bilingual Support: **English** & **Hindi (Devanagari)** with persistent language state
- Bar Council of India (Rule 36) compliant structure

## Replacing with Your Original Photographs
Before pushing to GitHub/Vercel, replace these two files with your original `.jpg` photos:
1. `public/images/advocate-portrait.jpg` — Chamber portrait (used in Hero, About, and Author card)
2. `public/images/advocate-library.jpg` — Reading law book in library (used in Home About preview and About page)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Free Deployment on Vercel via GitHub
1. Download/export the project folder and place your original photos in `public/images/`.
2. Initialize Git and push to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Advocate Bheemsen Tiwari Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
4. Click **Add New → Project**, select your repository, and keep defaults:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. `vercel.json` is already included so all routes (`/about`, `/practice-areas`, `/blog/...`, `/admin`) work cleanly on refresh.

## Admin Dashboard (`/admin`)
- On first visit to `/admin`, set your own passcode (stored as a SHA-256 hash in browser storage — no credentials are hardcoded in source code).
- Optionally set `VITE_ADMIN_PASSCODE_HASH` in Vercel Project Settings → Environment Variables.
