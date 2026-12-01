# Personal website

A simple, fast personal site: plain HTML + CSS, no build step. Light and dark mode follow the visitor's system setting.

## Files
- `index.html` – About (home page, with your photo)
- `publications.html` – Publications (copy one `<li>` block per paper)
- `personal.html` – Personal, with your bookshelf
- `bookshelf.js` – the list of books on the shelf (add, remove or reorder books at the top of this file)
- `bookshelf.css` – how the shelf looks
- `contact.html` – Contact (replace the email and profile links)
- `style.css` – the look for every page. Colors and fonts are in the `:root` block at the top.
- `photo.jpg` – your photo
- `cv.pdf` – add your CV with this exact name so the CV button works
- `.nojekyll` – tells GitHub Pages to serve the files as-is

To add another page later, copy `personal.html`, rename it, and add a link to it in the menu (`<nav>`) of every page.

## Deploy to GitHub Pages
1. On GitHub, create a **new public repository** named exactly `yourusername.github.io`.
2. Upload these files to it (drag them in via "Add file → Upload files", or use git):
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute or two the site is live at `https://yourusername.github.io`.

Using a different repo name (e.g. `portfolio`) also works; the site will then be at `https://yourusername.github.io/portfolio/`.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
