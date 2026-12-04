export function installPortfolioPerformance(worker) {
  function edit(before, after) {
    const start = worker.indexOf(before);
    if (start < 0 || worker.indexOf(before, start + before.length) >= 0) {
      throw new Error("Worker source changed at: " + before.slice(0, 100));
    }
    worker = worker.slice(0, start) + after + worker.slice(start + before.length);
  }

  if (worker.includes('from "./portfolio-performance.mjs"')) {
    throw new Error("The performance module is already installed.");
  }
  edit(
    "  async fetch(request, env) {\n    const requestId",
    `  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:" && url.hostname === "sharaf.bond" && ["GET", "HEAD"].includes(request.method)) {
      url.protocol = "https:";
      return Response.redirect(url, 308);
    }
    const requestId`,
  );
  edit(
    '      fail(404, "NOT_FOUND", "Media not found.");\n  }\n  const head = await env.MEDIA.head(a.object_key);',
    `      fail(404, "NOT_FOUND", "Media not found.");
  }
  const selected = admin ? { key: a.object_key, mime: a.mime } : await selectPublicMedia(request, env.MEDIA, id, a);
  if (!selected) return new Response(null, { status: 204, headers: { "Cache-Control": "public, max-age=60" } });
  const head = selected.head || await env.MEDIA.head(selected.key);`,
  );
  edit('    "Content-Type": a.mime,\n    "Content-Length": String(head.size),', '    "Content-Type": selected.mime,\n    "Content-Length": String(head.size),');
  edit(
    "const object2 = await env.MEDIA.get(a.object_key, range ? { range } : void 0);",
    "const object2 = await env.MEDIA.get(selected.key, range ? { range } : void 0);",
  );
  edit(
    "  let response = await env.ASSETS.fetch(assetRequest);",
    `  const patchedAsset = await servePatchedAsset(request, env.ASSETS, path);
  if (patchedAsset) return patchedAsset;
  let response = await env.ASSETS.fetch(assetRequest);`,
  );
  edit(
    '    if (!adminPage) {\n      const state = await publicState(env);\n      html = html.replace(',
    '    if (!adminPage) {\n      const state = await publicState(env);\n      html = patchPublicDocument(html).replace(',
  );
  return 'import { patchPublicDocument, selectPublicMedia, servePatchedAsset } from "./portfolio-performance.mjs";\n' + worker;
}
