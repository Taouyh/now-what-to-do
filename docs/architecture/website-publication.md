# Introduction page and GitHub Pages

The app stays at https://taouyh.github.io/now-what-to-do/ and the introduction stays at https://taouyh.github.io/now-what-to-do/about/.

## Publish

GitHub Pages uses GitHub Actions. `.github/workflows/pages.yml` only publishes `master`: install dependencies with lifecycle scripts disabled, run core tests, build `dist/web`, assemble `dist/site`, and deploy the Pages artifact. Never serve the repository's development `index.html` directly.

Local preview: `npm run build:web`, `node scripts/assemble-site.cjs`, then `python -m http.server 8778 --bind 127.0.0.1 --directory dist/site`. Open `/about/` for the introduction. Only the assembled public directory is served.

The trilingual introduction uses the warm paper Figma design at https://www.figma.com/design/EUoXZR1hDJUUPVAtrDxpE5?node-id=442-6759. Its files are `about/index.html`, `about/about.css` and `about/about.js`. Static English remains readable without JavaScript. The shared entry starts in English. The Chinese and Japanese README links open `about/zh-CN.html` and `about/ja.html` respectively. Hover the language control to reveal Chinese, English and Japanese choices. Keyboard access supplements hover, without a click/tap-to-open fallback. Selected options have a darker fill. App language preferences and stored activities are untouched. Windows download actions point to the x64 installer on GitHub Releases. Browser actions open the app for computers and phones.

## Media

All three READMEs link to the walkthrough in their language on the introduction page. The player uses `media/published/web-en/film.mp4` and `poster.png`. The approved 59-second film has English narration and embedded English and Chinese subtitles. The site build copies these two viewing assets from their public source directory.
