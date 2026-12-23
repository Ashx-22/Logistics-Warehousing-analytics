# Logistics & Warehousing Analytics Platform

## 1. Project overview
An animated landing page (`/`) and an interactive inventory dashboard (`/dashboard`): 6 KPIs, 5 filters, 6 charts, a warehouse comparison table and insights calculated from the data.

## 2. Technology stack
Next.js 15 (App Router), React, TypeScript, Tailwind CSS 4, Framer Motion, SVG with CSS keyframes, Recharts, Lucide icons, PapaParse.

## 3. Project structure
- `app/` pages (`page.tsx` landing, `dashboard/page.tsx`), layout, page transition, `globals.css` (styles and animations)
- `components/` `Scene.tsx` (animated warehouse), `Charts.tsx`, `Stats.tsx`
- `lib/analytics.ts` types, filters, calculations, insights; `lib/data.ts` CSV loading
- `public/data/` the dataset

## 4. Prerequisites
Install Node.js LTS (includes npm) from https://nodejs.org, VS Code from https://code.visualstudio.com and Git from https://git-scm.com. Then check in a new terminal:

    node -v
    npm -v
    git --version

## 5. Extracting the project
Right-click the ZIP, choose **Extract All**. In VS Code use **File > Open Folder** and pick the folder that contains `package.json`. Open a terminal with **Terminal > New Terminal**.

## 6. Installing dependencies

    npm install

## 7. Dataset setup
Already done. The file is `public/data/Logistics_Warehousing_Cleaned.csv`. The browser downloads it once per visit and PapaParse reads it. To replace it, keep the same file name and column names. Blank numbers are skipped, never filled in. The file is public once deployed.

## 8. Running locally

    npm run dev

Open http://localhost:3000. Press Ctrl+C to stop. To check the production version:

    npm run build
    npm start

## 9. Modifying the project
- Text: `app/page.tsx`
- Colours and buttons: `app/globals.css` (blue `#2463C5`, navy `#14233D`)
- Charts: `components/Charts.tsx` and `app/dashboard/page.tsx`
- Calculations and insights: `lib/analytics.ts`
- Animations: shapes are in `components/Scene.tsx`, timing in `app/globals.css`. Truck, workers and cartons share one 12s timeline, so change their durations together.

Animations stop if Windows **Settings > Accessibility > Visual effects > Animation effects** is off.

## 10. GitHub setup
Create an empty repository on https://github.com (no README). Then, replacing `YOUR-USERNAME`:

    git init
    git add .
    git commit -m "Logistics analytics platform"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/logistics-analytics.git
    git push -u origin main

If Git asks who you are:

    git config --global user.name "Your Name"
    git config --global user.email "you@example.com"

## 11. Vercel deployment
1. Sign up at https://vercel.com with **Continue with GitHub**.
2. Choose **Add New > Project** and import your repository.
3. Keep the detected settings (Next.js). No environment variables are needed.
4. Click **Deploy**. When it finishes, the live `.vercel.app` URL is shown on the project page.

To redeploy after changes:

    git add .
    git commit -m "Update"
    git push

## 12. Troubleshooting
- `node` or `npm` not recognised: install Node.js, then restart VS Code.
- PowerShell says scripts are disabled: run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, or use a Command Prompt terminal.
- Dependency errors: `rmdir /s /q node_modules` (Command Prompt), then `npm install`.
- `package.json` not found: you opened the wrong folder.
- CSV does not load: check the exact file name and location, and that it was committed to Git.
- TypeScript errors: `npm run typecheck` shows the file and line.
- Build errors: run `npm run build` locally and fix the first error shown.
- Vercel build fails: check that `package-lock.json` is committed and read the build log.
- Port 3000 busy: `npm run dev -- -p 3001`
