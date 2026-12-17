# Data Mining & Data Warehousing Cheat Sheet

An interactive Persian (Farsi) cheat sheet for quick review and exam preparation, by [Medical Informatics Academy](https://t.me/BioMedical_Informatics_Academy).

**Live demo:** https://PouriaJoho.github.io/data-mining-cheatsheet/

<img width="1917" height="841" alt="data mining homepage" src="https://github.com/user-attachments/assets/2a127875-e8a3-48b6-97c0-8947df191e94" />


## Features
- Search and filtering by importance level
- Review progress saved in your browser
- Formulas, comparison tables and solved examples
- Live K-Means clustering demo
- Installable as an app (PWA), with offline support
- Light and dark themes, mobile-friendly layout

## Built with
HTML, CSS and vanilla JavaScript. The page is generated from Markdown with a small Node.js script; formulas are pre-rendered with KaTeX.

## Editing
Content: `content.md`. Styles: `src/style.css`. Behavior: `src/app.js`.

After editing, rebuild the site:

```
npm install
node build.js
```

## License
The content is © Medical Informatics Academy. All rights reserved. Third-party fonts and libraries keep their own licenses (see `vendor/`).
