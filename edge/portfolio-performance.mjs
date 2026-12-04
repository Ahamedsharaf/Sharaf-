const appSource = "/assets/app-FUHOSOX4.js";
const playerSource = "/assets/chunk-XOSORGB6.js";
const appPath = "/assets/portfolio-app-web-v1.js";
const playerPath = "/assets/portfolio-player-web-v1.js";
const mediaPrefix = "portfolio-web-v1/";

function replaceOnce(source, before, after) {
  const position = source.indexOf(before);
  if (position === -1 || source.indexOf(before, position + before.length) !== -1) {
    throw new Error("Portfolio asset changed at: " + before.slice(0, 90));
  }
  return source.slice(0, position) + after + source.slice(position + before.length);
}

export function patchApp(source) {
  source = replaceOnce(source, '"./chunk-XOSORGB6.js"', '"./portfolio-player-web-v1.js"');
  source = replaceOnce(
    source,
    'src:"/media/"+l.assetId,poster:l.posterId?"/media/"+l.posterId:void 0',
    'src:"/media/"+l.assetId+"?v=web-v1",poster:l.posterId?"/media/"+l.posterId:"/media/"+l.assetId+"?poster=web-v1"',
  );
  source = replaceOnce(
    source,
    '()=>matchMedia("(prefers-reduced-motion: reduce)").matches',
    '()=>matchMedia("(prefers-reduced-motion: reduce), (max-width: 640px), (hover: none) and (pointer: coarse)").matches',
  );
  source = replaceOnce(
    source,
    '||!u.analyticsEnabled)return;let d=new IntersectionObserver',
    '||!u.analyticsEnabled||!("IntersectionObserver" in window))return;let d=new IntersectionObserver',
  );
  source = replaceOnce(
    source,
    'f.current=c;let s=',
    'f.current=c;(0,dl.useEffect)(()=>{window.dispatchEvent(new Event("portfolio-motion-change"))},[c]);let s=',
  );
  source = replaceOnce(
    source,
    'let p=0,A=0;function B(z){let x=A?Math.min((z-A)/1e3,.05):0;A=z,!f.current&&!document.hidden&&s.current.forEach',
    `let p=0,A=0,visible=true;
      const section=s.current.find(Boolean)?.closest(".avp-section");
      function B(z){
        p=0;
        const x=A?Math.min((z-A)/1e3,.05):0;
        A=z;
        if(!f.current&&!document.hidden&&visible)s.current.forEach`,
  );
  // Schedule frames only while the carousel is visible and moving.
  return replaceOnce(
    source,
    'p=requestAnimationFrame(B)}return p=requestAnimationFrame(B),()=>{cancelAnimationFrame(p),d.disconnect(),o.removeEventListener("change",m)}',
    `schedule();
      }
      function schedule(){
        if(f.current||document.hidden||!visible){
          cancelAnimationFrame(p);
          p=0;
          A=0;
        }else if(!p){
          p=requestAnimationFrame(B);
        }
      }
      const observer=section&&"IntersectionObserver" in window?new IntersectionObserver(([entry])=>{
        visible=entry.isIntersecting;
        schedule();
      }):null;
      observer?.observe(section);
      document.addEventListener("visibilitychange",schedule);
      window.addEventListener("portfolio-motion-change",schedule);
      schedule();
      return()=>{
        cancelAnimationFrame(p);
        observer?.disconnect();
        document.removeEventListener("visibilitychange",schedule);
        window.removeEventListener("portfolio-motion-change",schedule);
        d.disconnect();
        o.removeEventListener("change",m);
      }`,
  );
}

export function patchPlayer(source) {
  source = replaceOnce(source, 'L.setAttribute("src",e),L.load()', 'L.setAttribute("src",e)');
  source = replaceOnce(
    source,
    'b.removeAttribute("src"),b.preload="none",b.load(),ce.current=!a',
    'b.hasAttribute("src")&&(b.removeAttribute("src"),b.load()),b.removeAttribute("poster"),b.preload="none",ce.current=!a',
  );
  source = replaceOnce(
    source,
    'let L=new IntersectionObserver(J=>{!r&&!n&&J.some(jt=>jt.isIntersecting)&&!Je.getSnapshot()&&wt("metadata")},{rootMargin:"120px 0px",threshold:0}),ie=',
    'if(!("IntersectionObserver" in window)){if(r)b.poster=r;return}let L=new IntersectionObserver(J=>{if(r&&J.some(jt=>jt.isIntersecting)){b.poster=r;L.disconnect()}},{rootMargin:"120px",threshold:0}),ie=',
  );
  source = replaceOnce(source, 'b&&!n&&!k.current&&wt("metadata"),Ss()', 'Ss()');
  source = replaceOnce(source, 'onPointerDown:b=>{b.pointerType==="touch"&&ne(!0)}', 'onPointerDown:b=>{b.pointerType==="touch"&&ne()}');
  return replaceOnce(source, 'poster:r||void 0,"aria-label":i', '"aria-label":i');
}

export async function servePatchedAsset(request, assets, path) {
  const originalPath = path === appPath ? appSource : path === playerPath ? playerSource : null;
  if (!originalPath) return null;
  const upstream = await assets.fetch(new Request(new URL(originalPath, request.url), {
    headers: { "Accept-Encoding": "identity" },
  }));
  if (!upstream.ok || !upstream.headers.get("Content-Type")?.includes("javascript")) {
    return new Response("Portfolio asset unavailable", { status: 502 });
  }
  const patch = path === appPath ? patchApp : patchPlayer;
  return new Response(request.method === "HEAD" ? null : patch(await upstream.text()), {
    headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}

export function patchPublicDocument(html) {
  if (!html.includes(appSource)) return html;
  return replaceOnce(html, appSource, appPath).replace(
    '<link rel="stylesheet" href="/assets/',
    '<link rel="modulepreload" href="' + playerPath + '"><link rel="stylesheet" href="/assets/',
  );
}

// Called after the original Worker confirms the media is public.
export async function selectPublicMedia(request, bucket, id, asset) {
  if (!asset.mime.startsWith("video/")) return { key: asset.object_key, mime: asset.mime };
  const query = new URL(request.url).searchParams;
  const poster = query.get("poster") === "web-v1";
  if (!poster && query.get("v") !== "web-v1") return { key: asset.object_key, mime: asset.mime };

  const key = mediaPrefix + id + (poster ? ".jpg" : ".mp4");
  const head = await bucket.head(key);
  if (head) return { key, head, mime: poster ? "image/jpeg" : "video/mp4" };
  if (poster) return null;
  return { key: asset.object_key, mime: asset.mime };
}
