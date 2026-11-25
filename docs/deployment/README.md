# Campus Grid — Vercel Deployment Checklist

This document covers the verified local configuration and the exact steps required to connect, configure, deploy, and verify **Campus Grid** on Vercel once you are ready to publish.

---

## 1. Vercel Project Configuration

- **Config file:** `vercel.json` at the project root (`$schema: https://openapi.vercel.sh/vercel.json`)
- **Framework Preset:** `Vite` (auto-detected from `package.json` and `vite.config.js`)
- **Root Directory:** `.` (project root containing `package.json`)
- **Node.js Version:** Vercel default LTS (Node 20.x or 22.x)

## 2. GitHub Repository Connection Steps

1. Ensure the repository is pushed to GitHub (not performed during local preparation).
2. In the Vercel Dashboard, click **Add New… → Project**.
3. Select **Import Git Repository** and authorize/select the Campus Grid GitHub repository.
4. Keep **Root Directory** set to `./` (the repository root).
5. Confirm **Framework Preset** is automatically detected as **Vite**.
6. Leave Environment Variables empty (no backend secrets or API keys are required for this static SPA).
7. Click **Deploy** to create the initial preview/production deployment on `*.vercel.app`.

## 3. Build Settings

Vercel auto-detects these settings from `package.json` and `vite.config.js` (no overrides needed in `vercel.json`):

| Setting | Value | Source |
| :--- | :--- | :--- |
| **Framework Preset** | `Vite` | `vite` in `package.json` |
| **Install Command** | `npm install` | `package-lock.json` present |
| **Build Command** | `npm run build` | `"build": "vite build"` in `package.json` |
| **Output Directory** | `dist` | Default Vite output directory |

## 4. SPA Rewrite Explanation

`vercel.json` configures a catch-all rewrite:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

- **How it works on Vercel:** Vercel serves existing static files in `dist/` (such as `/assets/*.js`, `/assets/*.css`, `/images/campus-grid-logo.webp`, `/favicon.ico`, `/icons.svg`, and `/robots.txt`) **before** applying `rewrites`.
- **Why it is needed:** Direct navigation or browser refreshes on client-side React Router routes (`/about`, `/services`, `/portfolio`, `/contact`) do not correspond to physical HTML files in `dist/`. The rewrite serves `/index.html` so React Router renders the matching route instead of returning a `404`.

## 5. Domain Configuration Requirements

Because no custom domain has been purchased or configured yet:

1. Purchase and register your production domain.
2. In the Vercel project, go to **Settings → Domains** and add your domain (e.g., apex domain and/or `www` subdomain).
3. Update your DNS provider with the exact `A` / `CNAME` records shown by Vercel.
4. Wait for DNS propagation and Vercel domain verification to complete.
5. Configure your preferred primary domain redirect (e.g., `www` → apex or apex → `www`) in Vercel **Settings → Domains**.

## 6. Sitemap and `robots.txt` Activation Steps

Domain-dependent SEO files are intentionally kept inactive until a verified production domain exists:

- **Current state:**
  - `public/sitemap.xml` has been moved to `docs/deployment/sitemap.template.xml` so `[PENDING_PRODUCTION_DOMAIN]` placeholder URLs are never served publicly.
  - `public/robots.txt` allows crawling (`User-agent: *`, `Allow: /`) with the `Sitemap:` line commented out.
  - No canonical URLs (`<link rel="canonical">`), `og:url`, `og:image`, or `twitter:image` tags are set (`index.html` uses `twitter:card` = `summary` with title and description only).

- **When the production domain is verified:**
  1. Copy `docs/deployment/sitemap.template.xml` to `public/sitemap.xml`.
  2. Replace every `[PENDING_PRODUCTION_DOMAIN]` with your verified production domain (e.g., `https://yourdomain.com/...`).
  3. Open `public/robots.txt`, uncomment the `Sitemap:` line, and set the verified domain:
     ```txt
     Sitemap: https://<verified-production-domain>/sitemap.xml
     ```
  4. *(Optional)* Add `<link rel="canonical" ...>`, `og:url`, and a real hosted `og:image` / `twitter:image` asset in `index.html` / `src/components/RouteMetadata.jsx`.
  5. Run `npm run lint` and `npm run build`, verify `dist/sitemap.xml` and `dist/robots.txt`, and redeploy.

## 7. SSL Verification

1. After DNS records propagate, confirm in Vercel **Settings → Domains** that the SSL/TLS certificate is issued and shows **Valid Configuration** (Vercel provisions Let's Encrypt certificates automatically).
2. Visit `https://<verified-production-domain>` in a browser and confirm:
   - Valid HTTPS padlock with no certificate warnings.
   - Automatic HTTP → HTTPS redirect (`http://` redirects to `https://`).
   - No mixed-content warnings in browser DevTools.

## 8. Post-Deployment Route Testing

Test direct navigation, hard refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`), and in-app navigation across all routes on the deployed URL:

- `/` (Home)
- `/about` (About Us)
- `/services` (Digital Services)
- `/portfolio` (Portfolio & Case Studies)
- `/contact` (Contact Us & Project Inquiries — verify form validation, review state, and `mailto:sameerkhan.builds@gmail.com` link)
- Unknown path e.g. `/nonexistent-route` (should load SPA and redirect to `/` via `<Route path="*" element={<Navigate to="/" replace />} />`)
- Direct static asset checks: `/images/campus-grid-logo.webp`, `/favicon.ico`, `/robots.txt`

## 9. Rollback Considerations

- **Instant Vercel Rollback:** Every production deployment in Vercel is immutable. If an issue is discovered after release, open **Deployments** in the Vercel Dashboard, locate the last known-good deployment, open its `...` menu, and select **Instant Rollback** (or **Promote to Production**).
- **Git-Based Rollback:** For permanent fixes, revert the offending commit(s) in Git (`git revert <commit>`) and push to the production branch to trigger a clean rebuild and deployment.
- **SEO Rollback Note:** If a domain or `sitemap.xml` change causes indexing issues, revert `public/sitemap.xml` / `public/robots.txt` and redeploy; avoid serving placeholder URLs at any time.
