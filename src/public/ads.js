// public/ads.js — Adsterra display units (third-party: bauval.org), isolated in same-origin iframes.
// Three approved units: 728x90 (key 1667cf18183271632fcc289d92137148), 300x250 (key 0f232c3053c3749b396a7d39af07b954) and 320x50 (key 8cba763db5ed6f9ae486383e69264985).

export const AD_UNITS = {
  "728": { key: "1667cf18183271632fcc289d92137148", width: 728, height: 90 },
  "300": { key: "0f232c3053c3749b396a7d39af07b954", width: 300, height: 250 },
  "320": { key: "8cba763db5ed6f9ae486383e69264985", width: 320, height: 50 },
};

// Loader served as /ads.js. Under 768px: 320x50 in both slots. Wide: top 728x90, bottom 300x250.
export const ADS_LOADER_JS = `(function () {
  var s = document.currentScript;
  if (!s || !s.parentNode) return;
  var slot = s.parentNode.getAttribute("data-ad");
  var wide = window.matchMedia("(min-width: 768px)").matches;
  var u = !wide ? { k: "8cba763db5ed6f9ae486383e69264985", w: 320, h: 50 } : slot === "top" ? { k: "1667cf18183271632fcc289d92137148", w: 728, h: 90 } : { k: "0f232c3053c3749b396a7d39af07b954", w: 300, h: 250 };
  window.atOptions = { key: u.k, format: "iframe", height: u.h, width: u.w, params: {} };
  document.write('<scr' + 'ipt src="https://bauval.org/22/' + u.k + '" data-cfasync="false"></scr' + 'ipt>');
})();
`;

// Page that runs inside the iframe. Only this page may load third-party code.
export function renderAdFrame(unit) {
  const u = AD_UNITS[unit];
  if (!u) return null;
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}</style></head><body><script type="text/javascript">atOptions = {'key':'${u.key}','format':'iframe','height':${u.height},'width':${u.width},'params':{}};</script><script type="text/javascript" src="https://bauval.org/22/${u.key}" data-cfasync="false"></script></body></html>`;
}

// CSP for the ad page only. Ad networks chain to other https hosts, so https: is allowed here, never on site pages.
export const AD_FRAME_CSP =
  "default-src 'none'; " +
  "script-src 'unsafe-inline' https:; " +
  "frame-src https:; " +
  "img-src https: data: blob:; " +
  "style-src 'unsafe-inline' https:; " +
  "connect-src https:; " +
  "font-src https: data:; " +
  "media-src https:; " +
  "frame-ancestors 'self';";
