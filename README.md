# Website

Personal résumé site for Jesus A. Saenz. Plain HTML/CSS/JS with no build step: open `index.html` in a browser.

- `index.html` holds all content: About, Experience, Skills, Education, Selected projects, Volunteering, Contact. Section ids are `about`, `experience`, `skills`, `education`, `projects`, `volunteering` and `contact` (the old `#leadership` anchor still works). A sticky section nav under the header links to them and highlights the one in view; if you add or rename a section, update the nav too.
- `assets/css/styles.css` holds the colours (light by default, dark optional) and the small type-size tokens at the top, plus a print stylesheet that turns the page into a two-page résumé ("Print résumé" → Save as PDF).
- Photos are openly licensed images from Wikimedia Commons, credited in their captions. They load through `Special:FilePath`; if one fails to load, its figure is removed instead of showing a broken image. To use your own photos, add them under `assets/images/` and change the `src` (and the hero image's `srcset`) and caption.
- `about.html`, `projects.html` and `contact.html` redirect to the matching section so old links keep working.
- `assets/og.png` (1200×630) is the preview image used when the link is shared; `assets/favicon.svg` and `assets/apple-touch-icon.png` are the site icons.
- `sitemap.xml` lists the page for search engines; submit it in Google Search Console. There is deliberately no `robots.txt`, because this is a project site under `/Website/` and crawlers only read `robots.txt` at the domain root.
- `404.html` is the GitHub Pages "not found" page. It uses absolute `/Website/...` paths, so update them if the repository is renamed.
