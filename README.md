# Sai Jahnavi Damacharla: portfolio

A React + Vite single-page portfolio with two themes (pastel and red/black/grey/gold) that visitors can switch with the button in the top bar.

## Edit your content

Everything on the page lives in **`src/data.js`**: summary paragraphs, projects, links, jobs, skills and certifications.

- Leave a project link empty (`''`) and its button is hidden. Add the real URL to show it (live demo, repository, case study).
- To add a resume button: put `resume.pdf` in the `public/` folder and set `resume: './resume.pdf'` in `LINKS`.
- To change a project image: replace the file in `src/assets/` (keep the same name) or import a new one in `data.js`.
- Pick the starting theme with `DEFAULT_THEME` (`'light'` or `'dark'`).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs the site to dist/
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push these files to the `main` branch.
2. In the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow from the **Actions** tab). The workflow in `.github/workflows/deploy.yml` builds the site and publishes it.
4. Your site appears at `https://<your-username>.github.io/<repo-name>/` (or at `https://<your-username>.github.io/` if the repo is named `<your-username>.github.io`).

No other configuration is needed: `vite.config.js` uses a relative base path, so it works under any repo name.
