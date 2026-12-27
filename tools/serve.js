// Tiny static server for the tools: serves the repo under /Website/ (like GitHub Pages)
// on a free local port, and opens a Playwright page that blocks every other host.
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
    '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.pdf': 'application/pdf' };

function serve() {
    return new Promise(function (resolve) {
        const server = http.createServer(function (req, res) {
            let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/Website/, '');
            if (p.endsWith('/')) p += 'index.html';
            const file = path.join(root, path.normalize(p));
            if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
            res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
            fs.createReadStream(file).pipe(res);
        });
        server.listen(0, '127.0.0.1', function () {
            resolve({ server: server, origin: 'http://127.0.0.1:' + server.address().port });
        });
    });
}

async function localPage(browser, origin, options) {
    const page = await browser.newPage(options);
    await page.route('**/*', function (route) {
        return route.request().url().startsWith(origin) ? route.continue() : route.abort();
    });
    return page;
}

module.exports = { root: root, serve: serve, localPage: localPage };
