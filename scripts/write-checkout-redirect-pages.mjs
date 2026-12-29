import fs from 'node:fs';
import path from 'node:path';
import { CHECKOUT_PATH_REDIRECTS } from '../src/config/checkout-redirects.mjs';

const dist = path.join(process.cwd(), 'dist');

function redirectHtml(targetUrl) {
  const safe = targetUrl.replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <meta http-equiv="refresh" content="0;url=${safe}" />
    <title>Redirecting…</title>
    <script>location.replace(${JSON.stringify(targetUrl)})</script>
  </head>
  <body>
    <p>Redirecting to checkout… <a href="${safe}">Continue</a></p>
  </body>
</html>
`;
}

if (!fs.existsSync(dist)) {
  console.error('write-checkout-redirect-pages: dist/ missing — run astro build first.');
  process.exit(1);
}

let written = 0;

for (const [pathname, targetUrl] of CHECKOUT_PATH_REDIRECTS.entries()) {
  const trimmed = pathname.replace(/^\/|\/$/g, '');
  const outFile = path.join(dist, trimmed, 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, redirectHtml(targetUrl));
  written += 1;
}

console.log(`Checkout redirect pages: ${written} under dist/go/`);