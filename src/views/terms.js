// views/terms.js
// Responsibility: render the /terms page.

export function renderTerms() {
  return `
    <section class="page-content">
      <h1>Terms of Use</h1>
      <p class="last-updated">Last updated: 2026-11-30</p>


      <h2>Acceptance</h2>
      <p>
        By using Chart Lab, you agree to these terms. If you do not agree, do not
        use the service.
      </p>

      <h2>What you can do</h2>
      <p>
        You can use Chart Lab to create charts for personal or commercial
        purposes. The charts you create are yours — you can use them anywhere,
        for any purpose.
      </p>

      <h2>What you cannot do</h2>
      <ul>
        <li>Use the service to create illegal or harmful content.</li>
        <li>Attempt to disrupt or overload the service.</li>
        <li>Resell or rebrand Chart Lab itself as your own product.</li>
      </ul>

      <h2>File import and the extension</h2>
      <p>
        You may import Excel and CSV files to create charts, within the stated
        limits (2 MB, 100 rows, 5 number columns). You are responsible for
        having the right to use the data you import and to send it to the chart
        service. The extension is experimental and is provided "as is" under the
        same terms as Chart Lab. Imported data is drawn as given; check the
        chart before you rely on it.
      </p>
      <p>
        Questions about these terms: <a href="mailto:autex.cc@gmail.com">autex.cc@gmail.com</a>.
      </p>

      <h2>No warranty</h2>
      <p>
        Chart Lab is provided "as is", without any warranty. We do not guarantee
        that the service will be available at all times or that the charts will
        meet your specific needs.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        We are not liable for any damages resulting from the use of Chart Lab.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. Continued use of the service
        after changes means you accept the new terms.
      </p>
    </section>
  `;
}
