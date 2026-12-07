// views/extension-privacy.js
// Responsibility: render the /extension-privacy page.

import { SITE } from "../content/strings.js";

export function renderExtensionPrivacy() {
  return `
    <section class="page-content">
      <h1>Chart Lab: Excel to Chart extension, Privacy Policy</h1>
      <p class="last-updated">Last updated: 2026-11-30</p>

      <h2>What the extension does</h2>
      <p>
        You pick an Excel (.xlsx, .xls) or CSV file. The extension reads it on
        your device, turns the first sheet into chart data, and opens Chart Lab
        (chart-lab.workers.dev) in a new tab so you can draw the chart.
      </p>

      <h2>What stays on your device</h2>
      <p>
        The file and everything in it are read by your browser only. The file is
        never uploaded, by the extension or by Chart Lab. Parts of the sheet
        that are not used for the chart (other sheets, extra columns, extra
        rows) are discarded on your device.
      </p>

      <h2>What is sent, and when</h2>
      <p>
        The extension passes the chart numbers, labels and chart type to Chart
        Lab through the part of the web address after the "#". Browsers do not
        send that part to servers. Nothing about your data reaches Chart Lab's
        server until you draw the chart. When you draw it, Chart Lab receives
        the chart settings (type, numbers, labels, title and style) and forwards
        them to the chart service Divctor, which draws the image. This is the
        same as typing the numbers into Chart Lab yourself. The finished chart is
        cached for up to one hour. See the
        <a href="/privacy">Chart Lab Privacy Policy</a> for details.
      </p>

      <h2>What the extension does not do</h2>
      <p>
        It asks for no browser permissions. It does not read the pages you
        visit, your tabs, history, bookmarks or clipboard. It has no analytics,
        tracking, advertising or accounts. It does not store anything, and it
        sets no cookies. It makes no network requests of its own; its only
        action is opening Chart Lab in a new tab.
      </p>

      <h2>Limits</h2>
      <p>
        Files up to 2 MB, 100 rows, 5 number columns, labels up to 40
        characters. Larger files are refused with a message.
      </p>

      <h2>Third parties</h2>
      <p>
        Chart Lab runs on Cloudflare and draws charts through Divctor. They
        handle the data you send to draw a chart under their own policies. Do
        not use confidential data you are not allowed to send to third-party
        services.
      </p>

      <h2>Children</h2>
      <p>The extension is not directed at children.</p>

      <h2>Changes</h2>
      <p>
        We may update this policy. The date above shows the latest version.
      </p>

      <h2>Contact</h2>
      <p>
        Through the project's <a href="${SITE.githubUrl}" rel="noopener">GitHub page</a>
        or by email at <a href="mailto:autex.cc@gmail.com">autex.cc@gmail.com</a>.
      </p>
    </section>
  `;
}
