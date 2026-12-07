// views/cookies.js
// Responsibility: render the /cookies page.

export function renderCookies() {
  return `
    <section class="page-content">
      <h1>Cookie Policy</h1>
      <p class="last-updated">Last updated: 2026-12-05</p>

      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files that websites store in your browser. They
        are used to remember information between visits.
      </p>

      <h2>Cookies set by Chart Lab</h2>
      <p>
        None. Chart Lab's own pages do not set cookies, not for tracking, not
        for analytics.
      </p>

      <h2>What we store in your browser</h2>
      <p>
        When you create a chart, the resulting SVG is temporarily stored in your
        browser's <code>sessionStorage</code> so it can be shown on the download
        page. That copy is cleared when you close the tab and is not sent
        anywhere.
      </p>
      <p>
        If you press the Dark mode or Light mode button in the header, your
        choice is saved in <code>localStorage</code> under the key
        <code>chart-lab-theme</code>. The value is only "dark" or "light". It
        stays on your device, is never sent to our servers, and you can remove
        it by clearing this site's data in your browser.
      </p>
      <p>
        Importing a file does not store the file or its contents in your
        browser.
      </p>

      <h2>Advertising cookies</h2>
      <p>
        Pages that show ads load Adsterra's ad script, served from bauval.org.
        That script can store cookies or similar identifiers in your browser and
        read them on later visits to measure and limit the ads you see. We do
        not read or use those cookies ourselves, and we cannot list exactly what
        Adsterra stores; its privacy policy covers it:
        <a href="https://adsterra.com/privacy-policy-managed/" rel="noopener">adsterra.com/privacy-policy-managed</a>.
      </p>

      <h2>Controlling cookies</h2>
      <p>
        Your browser's settings can block third-party cookies or clear what a
        site has stored. Doing that may change which ads you see; Chart Lab works
        the same either way. The
        <a href="/privacy">privacy page</a> covers what happens to your chart
        data.
      </p>
    </section>
  `;
}
