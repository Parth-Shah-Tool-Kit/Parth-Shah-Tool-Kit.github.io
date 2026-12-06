# Parth Shah portfolio

One static page: `index.html` plus images in `assets/img/`. No build step.

## Add your photo
Save a portrait as `assets/img/me.jpg` (about 4:5, e.g. 800 × 1000 px).
Until it exists, the page shows a "PS" placeholder on desktop and hides it on mobile.

## Put it on GitHub Pages (free)
1. On GitHub, create a new public repository named exactly `Parth-Shah-Tool-Kit.github.io`.
2. From this folder (skip `_working`, it's just scratch files):
   ```
   git init
   git add index.html README.md assets
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/Parth-Shah-Tool-Kit/Parth-Shah-Tool-Kit.github.io.git
   git push -u origin main
   ```
3. In the repo: Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After a minute it's live at https://parth-shah-tool-kit.github.io

Want a custom domain later (e.g. parthshah.in)? Add it under Settings > Pages > Custom domain.

## Editing
All text is in `index.html`. Fonts load from Google Fonts (Archivo).
The `_working` folder holds contact sheets used while picking photos; delete it whenever you like.
