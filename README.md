# Website

Personal résumé site for Jesus A. Saenz. Plain HTML/CSS/JS with no build step: open `index.html` in a browser.

- `index.html` holds all content. The header has the name, title, a short intro, an "at a glance" strip of four figures under a small label naming the role they come from (each figure also appears in Experience or Selected projects; keep them, the label and the share image in sync) and the main buttons (LinkedIn, résumé PDF, GitHub). Below it come Experience, Selected projects, Skills, Education, Volunteering and a closing Contact card. Section ids are `experience`, `projects`, `skills`, `education`, `volunteering` and `contact`. A sticky section nav under the header links to them and highlights the one in view; once the header has scrolled away it also shows the name, linking back to the top. If you add or rename a section, update the nav too.
- Old anchors still work: `#about` is the header (the old About section was folded into the intro and the Contact card), and `#leadership` lands on Volunteering. Projects have their own ids (`proj-notification`, `proj-repair`, `proj-battery`, `proj-mri`), which the glance strip and the "Project details" links in Experience and Education point to.
- `assets/css/styles.css` is grouped as fonts, colour tokens (light by default; dark follows the OS or the toggle, via `light-dark()`), base, layout, components, motion and print. Motion only runs when the visitor hasn't asked for reduced motion, and nothing starts hidden. The print stylesheet turns the page into a two-page résumé, black on white in either theme.
- Fonts (Inter 400/500/600 and Source Serif 4 600, latin subset, from Google Fonts) are self-hosted in `assets/fonts/` with their SIL Open Font License files. They are static instances, one file per weight, on purpose: Chromium embeds variable fonts in a PDF as Type 3, which some ATS parsers read badly, while static fonts embed as TrueType. If you add a weight, add its static file and `@font-face` rule too.
- Photos are openly licensed images from Wikimedia Commons, credited in their captions, loaded through `Special:FilePath`. They sit in Selected projects and under Skills (the carbon-fiber loom photo), and all of them are lazy-loaded, so nothing is fetched from Wikimedia until the reader scrolls near them. A CSS carbon-weave texture sits behind each one, so a slow, blocked or broken image still looks finished; if one fails to load, its credit is hidden and the box keeps its size. To use your own photos, add them under `assets/images/` and change the `src` (and, for the Skills photo, the `srcset`) and caption.
- `assets/Jesus-A-Saenz-Resume.pdf` is the downloadable résumé, generated from the print stylesheet. **Regenerate it whenever you change the content:**

  ```sh
  node tools/make-pdf.js
  ```

  This needs Node and Playwright with Chromium (`npm install playwright && npx playwright install chromium`, once). The script serves the repo locally (`tools/serve.js`), blocks all third-party requests, writes a tagged PDF with bookmarks on US Letter and warns if it isn't exactly 2 pages. Chromium only fills in the PDF's Title; if Python's `pypdf` is installed (`pip install pypdf`), the script also sets Author, Subject and Keywords, and otherwise it skips that step with a note. Commit the updated PDF together with the content change.
- `about.html`, `projects.html` and `contact.html` redirect to the matching place on the page so old links keep working.
- `assets/og.png` (1200×630) is the preview image used when the link is shared; `assets/favicon.svg` (the monogram, drawn as paths so it doesn't depend on installed fonts) and `assets/apple-touch-icon.png` are the site icons. The PNGs are generated from the site's own fonts and styles; regenerate them after changing the name, title or glance figures, or the favicon:

  ```sh
  node tools/make-og.js
  ```
- `sitemap.xml` lists the page for search engines; submit it in Google Search Console. There is deliberately no `robots.txt`, because this is a project site under `/Website/` and crawlers only read `robots.txt` at the domain root.
- `404.html` is the GitHub Pages "not found" page. It uses absolute `/Website/...` paths, so update them if the repository is renamed.
