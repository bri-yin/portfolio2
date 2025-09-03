# Portfolio SPA (React + Tailwind + Framer Motion)

A professional & creative single-page portfolio with animated sections, built using:
- React + Vite
- TailwindCSS
- Framer Motion
- GitHub Actions for GitHub Pages deployment

## Local Development

```bash
npm install
npm run dev
```

Visit http://localhost:5173

## Customize Content

- Edit placeholders in components under `src/components/*`:
  - `Hero.jsx`, `About.jsx`, `Projects.jsx` (update cards), `Resume.jsx`, `Contact.jsx`
  - `Navbar.jsx`, `Footer.jsx`
- Replace image placeholders with your assets in `public/` or external URLs.
- Update name/tagline/links in `Navbar.jsx`, `Footer.jsx`, and `Hero.jsx`.

## Deploy to GitHub Pages (with Actions)

1. Push this whole project to a new **GitHub repository**.
2. Ensure your default branch is `main` (or update the workflow if not).
3. In your repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The included workflow will build and deploy on every push to `main`.
5. Your site will be available at:
   - `https://<your-username>.github.io/<repo-name>/`

The workflow sets `BASE_URL` dynamically to `/<repo-name>/` so Vite asset paths work correctly.

## Notes
- To add a custom domain, configure it in **Settings → Pages** and add a `CNAME` file.
- If you want multi-page routing later, consider `react-router` and a 404.html redirect for Pages.
