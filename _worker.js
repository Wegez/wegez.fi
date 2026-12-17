export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === "click.wegez.fi" && url.pathname === "/") {
      const targetUrl = new URL("/click/index.html", url.origin);
      return env.ASSETS.fetch(new Request(targetUrl.toString(), request));
    }

    return env.ASSETS.fetch(request);
  },
};
