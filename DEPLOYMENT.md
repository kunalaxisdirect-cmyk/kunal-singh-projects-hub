# Deployment Guide (GitHub + Cloudflare Pages — ₹0)

## Prerequisites
- A free GitHub account
- A free Cloudflare account

## Step 1: Push to GitHub
1. Create a new repository on GitHub (e.g., `kunal-projects-hub`).
2. Initialize and push from the project root:
   ```bash
   git init
   git add .
   git commit -m "Initial release: Kunal Projects Hub"
   git branch -M main
   git remote add origin https://github.com/<your-username>/kunal-projects-hub.git
   git push -u origin main
   ```

## Step 2: Deploy on Cloudflare Pages
1. Log in to the Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select your `kunal-projects-hub` repository.
3. Configure build settings:
   - **Framework preset**: `Vite` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. (Optional) Add environment variables under **Settings → Environment variables**:
   - `VITE_SITE_URL` = `https://<your-chosen-subdomain>.pages.dev`
   - `VITE_CONTACT_EMAIL` = your public contact email (if desired)
5. Click **Save and Deploy**.

## Step 3: Verify Deployment
- Visit your `*.pages.dev` URL over HTTPS.
- Check `/sitemap.xml` and `/robots.txt` load cleanly.
- Test all routes (`/projects/`, `/technology/`, `/about/`, `/contact/`, `/privacy/`).
