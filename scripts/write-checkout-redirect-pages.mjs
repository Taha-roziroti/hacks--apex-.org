import fs from 'node:fs';
import path from 'node:path';
import { CHECKOUT_PATH_REDIRECTS } from '../src/config/checkout-redirects.mjs';

const dist = path.join(process.cwd(), 'dist');

/**
 * Static fallback when edge middleware/worker handles /go/* redirects.
 * Must not embed external checkout URLs (affiliate hosts stay server-side only).
 */
function checkoutFallbackHtml() {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Continue to checkout</title>
    <meta http-equiv="refresh" content="0;url=/checkout/" />
  </head>
  <body>
    <p>Continuing to checkout…</p>
    <p><a href="/checkout/">Choose a product</a> if you are not redirected automatically.</p>
  </body>
</html>
`;
}

if (!fs.existsSync(dist)) {
  console.error('write-checkout-redirect-pages: dist/ missing — run astro build first.');
  process.exit(1);
}

let written = 0;
const html = checkoutFallbackHtml();

for (const pathname of CHECKOUT_PATH_REDIRECTS.keys()) {
  const trimmed = pathname.replace(/^\/|\/$/g, '');
  const outFile = path.join(dist, trimmed, 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  written += 1;
}

console.log(`Checkout fallback pages: ${written} under dist/go/ (edge redirects handle live traffic)`);