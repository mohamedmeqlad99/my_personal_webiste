# mohamedmeqlad99 · portfolio

My personal site: data engineering experience, projects, stack, certifications and writing.

Plain HTML, CSS and JavaScript, no build step. Deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to main.

- Content lives in `index.html`; featured project cards are the `PROJECTS` array in `main.js`.
- Project cards show each repo's last push and stars from the public GitHub API.
- Preview locally: `python3 -m http.server -d .` and open http://localhost:8000
