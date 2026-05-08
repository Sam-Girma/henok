## Henok Portfolio

Personal portfolio built with React + Vite + TypeScript.

## Local development

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build for production: `npm run build`
- Preview production build: `npm run preview`

## Deploy to a new GitHub repo + Vercel auto-deploy

1. Create an empty GitHub repository (do not initialize with README/license).
2. In this folder, initialize and push:
   - `git init`
   - `git add .`
   - `git commit -m "Initial portfolio for Henok"`
   - `git branch -M main`
   - `git remote add origin https://github.com/<your-username>/<new-repo>.git`
   - `git push -u origin main`
3. In Vercel:
   - Create project -> **Import Git Repository** -> select your new repo
   - Framework preset: **Vite** (auto-detected)
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. After this, every push to `main` auto-deploys on Vercel.

## Optional: custom domain

In Vercel project settings, add your domain under **Domains** and update DNS records as instructed.

