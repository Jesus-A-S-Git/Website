// Regenerates assets/Jesus-A-Saenz-Resume.pdf from the print stylesheet.
// Run from anywhere:  node tools/make-pdf.js
// Needs Playwright with Chromium (npm install playwright && npx playwright install chromium).
// The page is served locally and every other host is blocked (see serve.js), so the
// PDF never depends on Wikimedia or other third parties. The PDF is tagged (headings,
// lists, reading order) and has bookmarks. If Python's pypdf is installed, the
// Author, Subject and Keywords fields are filled in too; otherwise that step is skipped.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { root, serve, localPage } = require('./serve');

const out = path.join(root, 'assets', 'Jesus-A-Saenz-Resume.pdf');
const meta = {
    '/Author': 'Jesus A. Saenz',
    '/Subject': 'Résumé: Materials, Physics & Process Engineer, composites and supplier quality',
    '/Keywords': 'composites, materials and processes, M&P, Supplier Quality Engineer, SQE, supplier quality, defect escape investigation, containment, root cause and corrective action, RCCA, CAPA, MRB, nonconformance, AS9100, Lean Six Sigma',
    '/Creator': 'tools/make-pdf.js'
};
const setMeta = [
    'import json, sys',
    'from pypdf import PdfWriter',
    'w = PdfWriter(clone_from=sys.argv[1])',
    'w.add_metadata(json.loads(sys.argv[2]))',
    'w.write(sys.argv[1])'
].join('\n');

(async function () {
    const { server, origin } = await serve();
    const browser = await chromium.launch();
    try {
        const page = await localPage(browser, origin, { reducedMotion: 'reduce' });
        await page.goto(origin + '/Website/', { waitUntil: 'networkidle' });
        await page.evaluate(function () { document.title = 'Jesus A. Saenz – Résumé'; });
        await page.emulateMedia({ media: 'print' });
        await page.evaluate(function () {
            // Links to parts the print stylesheet hides (e.g. #proj-notification) would be dead in the PDF
            document.querySelectorAll('a[href^="#"]').forEach(function (a) {
                var target = document.getElementById(a.getAttribute('href').slice(1));
                if (!target || !target.getClientRects().length) a.removeAttribute('href');
            });
            return document.fonts.ready;
        });
        await page.pdf({ path: out, format: 'Letter', preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
        try {
            execFileSync('python3', ['-c', setMeta, out, JSON.stringify(meta)], { stdio: 'pipe' });
        } catch (e) {
            console.warn('Note: Author/Subject/Keywords not set (needs python3 with pypdf: pip install pypdf).');
        }
        const pages = (fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
        console.log('Wrote ' + path.relative(root, out) + ' (' + pages + ' page' + (pages === 1 ? '' : 's') + ')');
        if (pages !== 2) console.warn('Warning: the résumé should print on exactly 2 pages.');
    } finally {
        await browser.close();
        server.close();
    }
})();
