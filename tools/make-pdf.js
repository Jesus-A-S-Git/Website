// Regenerates assets/Jesus-A-Saenz-Resume.pdf from the print stylesheet.
// Run from anywhere:  node tools/make-pdf.js
// Needs Playwright with Chromium (npm install playwright && npx playwright install chromium).
// It serves the repo on a local port under /Website/ (like GitHub Pages) and blocks
// every other host, so the PDF never depends on Wikimedia or other third parties.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'assets', 'Jesus-A-Saenz-Resume.pdf');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
    '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.pdf': 'application/pdf' };

const server = http.createServer(function (req, res) {
    let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/Website/, '');
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(root, path.normalize(p));
    if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
});

server.listen(0, '127.0.0.1', async function () {
    const origin = 'http://127.0.0.1:' + server.address().port;
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({ reducedMotion: 'reduce' });
        await page.route('**/*', function (route) {
            return route.request().url().startsWith(origin) ? route.continue() : route.abort();
        });
        await page.goto(origin + '/Website/', { waitUntil: 'networkidle' });
        await page.evaluate(function () { return document.fonts.ready; });
        await page.evaluate(function () { document.title = 'Jesus A. Saenz – Résumé'; });
        await page.emulateMedia({ media: 'print' });
        await page.pdf({ path: out, format: 'Letter', preferCSSPageSize: true, printBackground: true });
        const pages = (fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
        console.log('Wrote ' + path.relative(root, out) + ' (' + pages + ' page' + (pages === 1 ? '' : 's') + ')');
        if (pages !== 2) console.warn('Warning: the résumé should print on exactly 2 pages.');
    } finally {
        await browser.close();
        server.close();
    }
});
