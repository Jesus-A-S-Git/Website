# Website

Personal résumé site for Jesus A. Saenz. Plain HTML/CSS/JS with no build step: open `index.html` in a browser.

- `index.html` holds all content. The header has the name, title, a short intro, an "at a glance" strip of four figures (each one also appears in Experience or Selected projects; keep them in sync) and the main buttons (LinkedIn, résumé PDF, GitHub). Below it come Experience, Selected projects, Skills, Education, Volunteering and a closing Contact card. Section ids are `experience`, `projects`, `skills`, `education`, `volunteering` and `contact`. A sticky section nav under the header links to them and highlights the one in view; if you add or rename a section, update the nav too.
- Old anchors still work: `#about` is the header (the old About section was folded into the intro and the Contact card), and `#leadership` lands on Volunteering. Projects have their own ids (`proj-notification`, `proj-repair`, `proj-battery`, `proj-mri`), which the glance strip and the "Project details" links in Experience point to.
- `assets/css/styles.css` is grouped as fonts, colour tokens (light by default; dark follows the OS or the toggle, via `light-dark()`), base, layout, components, motion and print. Motion only runs when the visitor hasn't asked for reduced motion, and nothing starts hidden. The print stylesheet turns the page into a two-page résumé, black on white in either theme.
- Fonts (Inter and Source Serif 4, latin subset) are self-hosted in `assets/fonts/` with their SIL Open Font License files.
- Photos are openly licensed images from Wikimedia Commons, credited in their captions, loaded through `Special:FilePath`. A CSS carbon-weave texture sits behind each one, so a slow, blocked or broken image still looks finished; if one fails to load, its credit is hidden and the box keeps its size. To use your own photos, add them under `assets/images/` and change the `src` (and the header photo's `srcset`) and caption.
- `assets/Jesus-A-Saenz-Resume.pdf` is the downloadable résumé, generated from the print stylesheet. **Regenerate it whenever you change the content:**

  ```sh
  node tools/make-pdf.js
  ```

  This needs Node and Playwright with Chromium (`npm install playwright && npx playwright install chromium`, once). The script serves the repo locally, blocks all third-party requests, writes the PDF on US Letter and warns if it isn't exactly 2 pages. Commit the updated PDF together with the content change.
- `about.html`, `projects.html` and `contact.html` redirect to the matching place on the page so old links keep working.
- `assets/og.png` (1200×630) is the preview image used when the link is shared; `assets/favicon.svg` and `assets/apple-touch-icon.png` are the site icons.
- `sitemap.xml` lists the page for search engines; submit it in Google Search Console. There is deliberately no `robots.txt`, because this is a project site under `/Website/` and crawlers only read `robots.txt` at the domain root.
- `404.html` is the GitHub Pages "not found" page. It uses absolute `/Website/...` paths, so update them if the repository is renamed.
