# Adnan Khan — Portfolio

A responsive animated React + Vite portfolio.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run `npm install`
4. Run `npm run dev`

## Before publishing
Open `src/main.jsx` and replace:
- Add your professional email address if you want an email contact option.
- Update the WhatsApp and LinkedIn links in `src/main.jsx` if either profile/contact number changes.
- Replace the sample capability showcase cards with your actual project names, screenshots and live links.
- Add your resume PDF to `public/` and add a resume download link if desired.

## Publish with GitHub Pages
1. Create a GitHub repository named `adnan-khan-portfolio`.
2. Upload all files and folders from this project.
3. In `package.json`, add this line at the top level: `"homepage": "https://YOUR_GITHUB_USERNAME.github.io/adnan-khan-portfolio",`
4. Run `npm install`.
5. Run `npm run build`.
6. In GitHub repository: Settings → Pages → Build and deployment → select GitHub Actions (or use the gh-pages deployment script below).
7. For the gh-pages method, run `npm run deploy` after installing dependencies. Then in Settings → Pages choose branch `gh-pages`, folder `/ (root)`.

Your public website URL will be:
`https://YOUR_GITHUB_USERNAME.github.io/adnan-khan-portfolio/`

Note: Project cards are capability examples, not claims about specific completed client projects. Replace them with real project names, screenshots and live links before presenting them as client work.

## Automatic GitHub Pages deployment
This project includes `.github/workflows/deploy.yml`. Upload that folder to the repository, then open Settings → Pages and change **Build and deployment → Source** to **GitHub Actions**. Push/commit to `main`; the Actions workflow builds the Vite app and deploys the `dist` folder. Wait for the workflow to finish successfully.
