import { resolveCheckoutPathRedirect } from '../src/config/checkout-redirects.mjs';
import { resolvePathRedirect } from '../scripts/redirects.mjs';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const checkout = resolveCheckoutPathRedirect(url.pathname, url.search);
    if (checkout) {
      return Response.redirect(checkout, 302);
    }

    const pathRedirect = resolvePathRedirect(url.pathname);
    if (pathRedirect) {
      return Response.redirect(new URL(pathRedirect, url.origin).href, 301);
    }

    return env.ASSETS.fetch(request);
  },
};