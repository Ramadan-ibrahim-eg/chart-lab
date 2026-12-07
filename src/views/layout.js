// views/layout.js
// Responsibility: wrap any page with the common HTML shell.
// Includes <head> metadata, header, ad slots, footer, and PWA links.
// No page-specific content here.

import { SITE, NAV, AD_SLOTS } from "../content/strings.js";

/**
 * Escape a string for safe HTML insertion.
 * Used for titles/descriptions that may contain user-controlled text.
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Build the full HTML page.
 *
 * @param {object} opts
 * @param {string} opts.title       - page title (without site name)
 * @param {string} opts.description - meta description
 * @param {string} opts.path        - current path (for canonical + active nav)
 * @param {string} opts.content     - page-specific HTML
 * @param {string} [opts.token]     - optional signed token (home page only)
 * @param {object} [opts.jsonLd]    - optional JSON-LD object
 */
export function renderLayout({ title, description, path, content, token, jsonLd }) {
  const fullTitle = title === SITE.name ? title : `${title} — ${SITE.name}`;
  const canonical = `${SITE.url}${path}`;
  const navLink = (item) =>
      `<a href="${item.path}"${item.path === path ? ' aria-current="page"' : ""}>${item.label}</a>`;
  // Home stays in the header; About/Privacy/Cookies/Terms live in the footer.
  const navHtml = NAV.filter((item) => item.path === "/").map(navLink).join("");
  const footerNavHtml = NAV.filter((item) => item.path !== "/").map(navLink).join("");

  const tokenMeta = token
    ? `<meta name="chart-lab-token" content="${escapeHtml(token)}">`
    : "";

  // jsonLd can be an object or an array of objects.
  const jsonLdScripts = jsonLd
    ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
        .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
        .join("\n  ")
    : "";

  // Only the /create page loads the form script.
  const appScript =
  path === "/create"
    ? '<script src="/app.js" defer></script>'
    : path === "/download"
    ? '<script src="/download.js" defer></script>'
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#116782">

  <!-- Google Search Console verification -->
  <meta name="google-site-verification" content="RJ9tKtaRZuX53ZyzTto9WYygzJ08rvuwbOWzJlk5lMY" />

  <!-- Open Graph -->
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE.url}/og-image.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${SITE.url}/og-image.png">

  <!-- Google Fonts -->
  <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>

  <!-- Icons & PWA -->
  <link rel="icon" type="image/svg+xml" href="${SITE.logoUrl}">
  <link rel="apple-touch-icon" href="${SITE.logoUrl}">
  <link rel="manifest" href="/manifest.json">

  <!-- Styles -->
  <link rel="stylesheet" href="/styles.css?v=9">
  <script src="/theme.js"></script>

  ${tokenMeta}
  ${jsonLdScripts}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/" aria-label="${SITE.name} home">
        <img src="${SITE.logoUrl}" alt="" width="36" height="36">
        <span>${SITE.name}</span>
      </a>
      <nav class="site-nav" aria-label="Main navigation">
        ${navHtml}
        <button type="button" class="theme-toggle" id="theme-toggle" aria-pressed="false" aria-label="Switch to dark mode">Dark mode</button>
      </nav>
    </div>
  </header>

  <div class="ad-slot ad-top" role="complementary" aria-label="Advertisement">
    <span class="ad-label">${AD_SLOTS.top.label}</span>
    <div class="ad-box ad-box-top" data-ad="top"><script src="/ads.js?v=4"></script></div>
  </div>

  <main id="main" class="container">
    ${content}
  </main>

  <div class="ad-slot ad-bottom" role="complementary" aria-label="Advertisement">
    <span class="ad-label">${AD_SLOTS.bottom.label}</span>
    <div class="ad-box ad-box-bottom" data-ad="bottom"><script src="/ads.js?v=4"></script></div>
  </div>

  <footer class="site-footer">
    <div class="container">
      <nav class="footer-links footer-legal" aria-label="Footer navigation">${footerNavHtml}</nav>
      <p>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p>
      <p class="footer-links">
        <a href="${SITE.githubUrl}" rel="noopener">GitHub</a>
        <a href="https://www.youtube.com/@divctor" rel="noopener">YouTube</a> <a href="https://www.facebook.com/profile.php?id=61597051409639" rel="noopener">Facebook</a>
        <a href="https://www.ramadan-ibrahim.workers.dev" rel="noopener">Built by Ramadan Ibrahim</a>
      </p>
    </div>
  </footer>
  ${appScript}
</body>
</html>`;
}
