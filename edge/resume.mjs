import bundled from "./Ahamed-Sharaf-Resume.pdf";

const source = "https://raw.githubusercontent.com/Ahamedsharaf/Sharaf-/main/Ahamed-Sharaf-Resume.pdf?version=cofounder";

// The public PDF is also packaged as a data module for offline delivery.
async function publicResume() {
  try {
    const response = await fetch(source, {
      redirect: "error",
      signal: AbortSignal.timeout(2500),
      cf: { cacheEverything: true, cacheTtlByStatus: { "200": 300, "400-599": 0 } }
    });
    const size = Number(response.headers.get("content-length"));
    if (response.status === 200 && size > 0 && size <= 2_000_000) {
      const bytes = await response.arrayBuffer();
      const magic = new TextDecoder().decode(bytes.slice(0,5));
      if (magic === "%PDF-" && bytes.byteLength === size) return bytes;
    }
  } catch {
    // A missing or temporarily unavailable GitHub file should not break the link.
  }
  return bundled;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname !== "sharaf.bond" || url.pathname !== "/resume.pdf") {
      return new Response("Not found", {status:404});
    }
    if (url.protocol !== "https:") return Response.redirect("https://sharaf.bond/resume.pdf",308);
    if (!["GET","HEAD"].includes(request.method)) {
      return new Response(null, {status:405,headers:{Allow:"GET, HEAD"}});
    }
    const bytes = await publicResume();
    return new Response(request.method === "HEAD" ? null : bytes, {headers:{
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Ahamed-Sharaf-Resume.pdf"',
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=300, stale-while-revalidate=60",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Strict-Transport-Security": "max-age=31536000"
    }});
  }
};
