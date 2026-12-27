// Regenerates the share image (assets/og.png, 1200×630) and the home-screen icon
// (assets/apple-touch-icon.png, 180×180, from assets/favicon.svg).
// Run from anywhere:  node tools/make-og.js   (needs Playwright with Chromium, like make-pdf.js)
// The card uses the site's own fonts and carbon texture (assets/css/styles.css), and only
// text that is already on the page; if the name, title or glance figures change, rerun it.
const path = require('path');
const { chromium } = require('playwright');
const { root, serve, localPage } = require('./serve');

const card = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<link rel="stylesheet" href="/Website/assets/css/styles.css">
<style>
    :root { color-scheme: light; }
    html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #fbfaf8; }
    .og { box-sizing: border-box; display: flex; flex-direction: column; height: 630px; padding: 60px 88px 64px;
          border-top: 10px solid #9a3412; }
    .og .eyebrow { margin: 0 0 22px; font-size: 20px; letter-spacing: 0.08em; color: #9a3412; }
    .og .name { margin: 0; font: 600 92px/1.02 'Source Serif 4', Georgia, serif; letter-spacing: -0.02em; color: #1c1b19; }
    .og .title { margin: 18px 0 0; font: 500 32px/1.3 'Inter', sans-serif; color: #1c1b19; }
    .og .meta { margin: 10px 0 0; font: 400 22px/1.4 'Inter', sans-serif; color: #6b6862; }
    .og .glance-label { margin: auto 0 12px; font-size: 19px; color: #6b6862; }
    .og .glance { margin: 0; border-radius: 10px; }
    .og .glance li { animation: none; padding: 22px 28px 24px; }
    .og .glance strong { font-size: 54px; line-height: 1.05; }
    .og .glance span { margin-top: 8px; font-size: 19px; line-height: 1.3; }
</style></head>
<body><div class="og">
    <p class="eyebrow"><span>Composites</span> <span>Materials&nbsp;&amp;&nbsp;processes</span> <span>Supplier&nbsp;quality</span></p>
    <h1 class="name">Jesus A. Saenz</h1>
    <p class="title">Materials, Physics &amp; Process Engineer III at Boeing</p>
    <p class="meta">Seattle area, WA · U.S. citizen · English and Spanish</p>
    <p class="glance-label">Supplier Quality Engineer at Boeing, 2023–2025</p>
    <ul class="glance">
        <li><strong>50+</strong> <span>defect-escape investigations led</span></li>
        <li><strong>3,000+</strong> <span>suppliers on one notification process</span></li>
        <li><strong>17%</strong> <span>fewer supplier defect escapes</span></li>
        <li><strong>2 days</strong> <span>faster containment</span></li>
    </ul>
</div></body></html>`;

const icon = `<!DOCTYPE html><html><head><style>
    html, body { margin: 0; width: 180px; height: 180px; overflow: hidden; background: #1c1b19; }
    img { display: block; width: 180px; height: 180px; }
</style></head><body><img src="/Website/assets/favicon.svg" alt=""></body></html>`;

async function shoot(browser, origin, html, size, file) {
    const page = await localPage(browser, origin, { viewport: size, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    await page.route(origin + '/__render.html', function (route) {
        return route.fulfill({ contentType: 'text/html', body: html });
    });
    await page.goto(origin + '/__render.html', { waitUntil: 'networkidle' });
    await page.evaluate(function () { return document.fonts.ready; });
    await page.screenshot({ path: path.join(root, file) });
    await page.close();
    console.log('Wrote ' + file + ' (' + size.width + '×' + size.height + ')');
}

(async function () {
    const { server, origin } = await serve();
    const browser = await chromium.launch();
    try {
        await shoot(browser, origin, card, { width: 1200, height: 630 }, 'assets/og.png');
        await shoot(browser, origin, icon, { width: 180, height: 180 }, 'assets/apple-touch-icon.png');
    } finally {
        await browser.close();
        server.close();
    }
})();
