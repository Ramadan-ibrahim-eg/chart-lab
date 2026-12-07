// views/privacy.js
// Responsibility: render the /privacy page.

import { SITE } from "../content/strings.js";

export function renderPrivacy() {
  return `
    <section class="page-content">
      <h1>Privacy Policy</h1>
      <p class="last-updated">Last updated: 2026-12-05</p>

      <h2>What we collect</h2>
      <p>
        Chart Lab has no accounts and no sign-up. We do not run analytics and we
        do not build a profile of you. Our own pages set no cookies; the
        <a href="/cookies">cookie policy</a> covers that.
      </p>

      <h2>Advertising</h2>
      <p>
        Some pages on Chart Lab carry ads from Adsterra, a third-party
        advertising network. Those pages load Adsterra's ad script, served from
        bauval.org, and the ad is drawn in a frame on the page. Adsterra may set
        cookies or similar identifiers in your browser and may collect
        information about the visit, such as device and browser details,
        approximate location and which pages you see. That collection is
        described in Adsterra's own privacy policy:
        <a href="https://adsterra.com/privacy-policy-managed/" rel="noopener">adsterra.com/privacy-policy-managed</a>.
        We do not control it and we do not receive that data.
      </p>

      <h2>Your chart data</h2>
      <p>
        What you type into the chart tool stays in your browser until you
        generate the chart. When you do, the numbers, labels and title are sent
        to Chart Lab's server, which passes them to the Divctor chart API to
        draw the image; the image comes back to your browser. The finished chart
        may be cached for up to one hour so repeat requests are fast.
      </p>
      <p>
        Chart Lab does not keep request logs. Before 25 November 2026 the server
        kept logs that included the full request address, which contains the
        numbers, labels and title. Those older entries are not deleted by this
        change and expire under Cloudflare's own retention rules.
      </p>

      <h2>Third-party services</h2>
      <p>
        We use the Divctor chart service to generate images. It receives only the
        chart settings you provide (type, numbers, labels, title and style
        options), not any personal information. Cloudflare hosts the site and
        keeps its own technical records under its own policy.
      </p>

      <h2>File import (Excel and CSV)</h2>
      <p>
        Chart Lab can read an Excel or CSV file you choose, on the create page
        or through our browser extension. The file is read in your browser and
        is not uploaded. Only the chart numbers and labels taken from it are
        used, and they reach our server and Divctor only when you draw the
        chart, as described under "Your chart data". Details for the extension
        are in the <a href="/extension-privacy">extension privacy policy</a>.
      </p>

      <h2>Your rights</h2>
      <p>
        Chart Lab has no account or profile for you, so there is nothing to
        access, correct or delete on that side. If you have questions, contact
        us via <a href="${SITE.githubUrl}" rel="noopener">GitHub</a> or by email at
        <a href="mailto:autex.cc@gmail.com">autex.cc@gmail.com</a>.
      </p>
    </section>
  `;
}
