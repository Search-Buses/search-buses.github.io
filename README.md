# SearchBuss (`searchbuss.com`)

Static dark-blue website for **searchbuss.com**, configured for GitHub Pages deployment via GitHub Actions.

## Repository Naming & GitHub Pages

- Recommended repository name under the `Search-Buses` organization: `search-buses.github.io` (serves at `https://search-buses.github.io/` and binds to `searchbuss.com` via `CNAME`).
- Deployment workflow: `.github/workflows/deploy.yml` (deploys automatically on push to `main`).

## Setup Steps

1. Create the repository `Search-Buses/search-buses.github.io` on GitHub.
2. Push this repository:
   ```bash
   git remote add origin https://github.com/Search-Buses/search-buses.github.io.git
   git push -u origin main
   ```
3. In **Repository Settings → Pages**, set **Source** to **GitHub Actions**.
4. Point `searchbuss.com` DNS records to GitHub Pages (`CNAME` file is already included).
