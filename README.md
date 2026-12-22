# Sarah Aisyah (Rei) – Portfolio

Static portfolio site: one `index.html`, no build step, no dependencies.

## Structure
```
index.html                 page layout
css/style.css              all styles (colors are at the top: --red, --bg)
js/data.js                 EDIT THIS: projects, experience, skills
js/main.js                 animations and behavior
assets/images/projects/    put project images here (see the README inside)
favicon.svg, robots.txt, _headers, 404.html
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Edit content
- Text, links and projects: open `js/data.js` (`projects`, `xp`, `svc`, `skills`).
- Project images: copy a file into `assets/images/projects/` using the name in that folder's README.
- Colors: change `--red` and `--bg` at the top of `css/style.css`.

## Push to GitHub
```bash
cd portfolio-site
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy on Cloudflare Pages
1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Pick this repository and the `main` branch.
3. Build settings: framework preset **None**, build command **empty**, build output directory **`/`**.
4. **Save and Deploy.** You get a `*.pages.dev` URL. Every `git push` to `main` redeploys automatically.
5. Custom domain: project → **Custom domains** → **Set up a domain**.

## Credits
Layout and interaction ideas adapted from [wendoj/developer-portfolio](https://github.com/wendoj/developer-portfolio) (MIT License, © 2024 wendoj). Fonts: Bricolage Grotesque and Hanken Grotesk via Google Fonts.
