import { resolveCheckoutPathRedirect } from '../src/config/checkout-redirects.mjs';
import { resolvePathRedirect } from '../scripts/redirects.mjs';

function withHtmlCharset(response, requestUrl) {
  const type = response.headers.get('Content-Type') ?? '';
  const looksLikeHtml =
    type.includes('text/html') ||
    (!type && (requestUrl.pathname.endsWith('/') || !requestUrl.pathname.includes('.')));

  if (!looksLikeHtml) return response;

  const headers = new Headers(response.headers);
  headers.set('Content-Type', 'text/html; charset=UTF-8');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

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

    const assetResponse = await env.ASSETS.fetch(request);
    return withHtmlCharset(assetResponse, url);
  },
};