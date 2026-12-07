// public/scripts.js
// Responsibility: export the client-side JavaScript for the /create page as a string.
// Served from /app.js. Only loaded on /create (not on the landing page).
// No inline scripts allowed (CSP).

export const APP_JS = `
(function () {
  "use strict";

  const form = document.getElementById("chart-form");
  if (!form) return;

  // Read the signed token from <meta> (set by layout.js on /create).
  const tokenMeta = document.querySelector('meta[name="chart-lab-token"]');
  const token = tokenMeta ? tokenMeta.getAttribute("content") : "";

  const generateBtn = document.getElementById("generate-btn");
  const formError = document.getElementById("form-error");
  const preview = document.getElementById("preview");
  const previewBox = document.getElementById("preview-box");
  const downloadSvg = document.getElementById("download-svg");
  const copySvg = document.getElementById("copy-svg");

  const dataInput = document.getElementById("data");
  const scatterFields = document.getElementById("scatter-fields");
  const scatterData = document.getElementById("scatter-data");

const MULTI_DATASET_TYPES = ["stacked-bar", "bar", "line", "area"];
const extraDataFields = document.getElementById("extra-data-fields");

form.addEventListener("change", function (e) {
  if (e.target.name === "type") {
    const selectedType = e.target.value;
    const isScatter = selectedType === "scatter";
    scatterFields.hidden = !isScatter;
    dataInput.closest(".field").hidden = isScatter;

    const showExtra = MULTI_DATASET_TYPES.includes(selectedType);
    if (extraDataFields) {
      extraDataFields.hidden = !showExtra;
    }
  }
});

  // Live output for range inputs.
  form.querySelectorAll('input[type="range"]').forEach(function (input) {
    const out = document.getElementById(input.name + "-out");
    if (out) {
      input.addEventListener("input", function () {
        out.textContent = input.value;
      });
    }
  });

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    clearError();

    const formData = new FormData(form);
    const type = formData.get("type");
    if (!type) {
      return showError("Please choose a chart type.");
    }

    const params = new URLSearchParams();
    params.set("type", type);
// Additional datasets (data2–data5).
for (let i = 2; i <= 5; i++) {
  const key = "data" + i;
  const val = formData.get(key);
  if (val && val.trim()) {
    params.set(key, val.trim());
  }
}
    if (type === "scatter") {
      const raw = scatterData.value.trim();
      if (!raw) return showError("Please enter scatter data.");
      const points = parseScatter(raw);
      if (!points) {
        return showError("Scatter points: write one point per line as x,y, for example 2,20.");
      }
      params.set("data", points);
    } else {
      const raw = dataInput.value.trim();
      if (!raw) return showError("Please enter some data.");
      params.set("data", raw);
    }

    const labels = formData.get("labels");
    if (labels) params.set("labels", labels);
    const title = formData.get("title");
    if (title) params.set("title", title);

    // Customize options.
    const pointStyle = formData.get("pointStyle");
    if (pointStyle) params.set("pointStyle", pointStyle);
    const pointSize = formData.get("pointSize");
    if (pointSize) params.set("pointSize", pointSize);
    const lineWidth = formData.get("lineWidth");
    if (lineWidth) params.set("lineWidth", lineWidth);
    const borderRadius = formData.get("borderRadius");
    if (borderRadius) params.set("borderRadius", borderRadius);
    const bgStyle = formData.get("bgStyle");
    if (bgStyle) params.set("bgStyle", bgStyle);
    const showValues = formData.get("showValues");
    if (showValues !== null) params.set("showValues", showValues ? "true" : "false");

    params.set("_t", token);

    setLoading(true);
    try {
      const res = await fetch("/api/chart?" + params.toString(), {
        headers: { "Origin": window.location.origin },
      });
      if (!res.ok) {
        const body = await res.json().catch(function () { return {}; });
        throw new Error(body.error || "Could not generate chart.");
      }
      const svg = await res.text();
      renderPreview(svg);
    } catch (err) {
      showError(err.message || "Could not generate chart.");
    } finally {
      setLoading(false);
    }
  });

  // ---- Import from the Excel-to-Chart extension (URL fragment, never sent to the server) ----
  // Fragment looks like #import=<base64url JSON>. The browser keeps it on the device.
  var IMPORT_LIMITS = { hash: 40000, values: 100, sets: 5, label: 40 };
  var IMPORT_TYPES = ["bar", "line", "area", "stacked-bar", "pie", "donut", "radar", "scatter"];
  var NUM_RE = /^-?\\d+(\\.\\d+)?$/;

  function importFail(msg) {
    showError("Import failed: " + msg);
  }

  function decodeImport(h) {
    var b64 = h.slice(8).split("-").join("+").split("_").join("/");
    while (b64.length % 4) b64 += "=";
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function applyImport() {
    var h = window.location.hash;
    if (h.indexOf("#import=") !== 0) return;
    // Remove the fragment right away so a refresh or a shared link does not carry the data.
    try { history.replaceState(null, "", window.location.pathname); } catch (_) {}
    if (h.length > IMPORT_LIMITS.hash) return importFail("the data is too large.");
    var d;
    try { d = decodeImport(h); } catch (_) { return importFail("the data could not be read."); }
    fillFromPayload(d);
  }

  // Validates an import payload (from the extension or from an uploaded file),
  // fills the form and draws the chart.
  function fillFromPayload(d) {
    if (!d || d.v !== 1 || IMPORT_TYPES.indexOf(d.type) === -1) return importFail("unsupported data.");

    var isScatter = d.type === "scatter";
    var dataStr = "";
    var extra = [];
    var scatterText = "";
    if (isScatter) {
      if (!Array.isArray(d.points) || !d.points.length) return importFail("no points.");
      if (d.points.length > IMPORT_LIMITS.values) return importFail("more than " + IMPORT_LIMITS.values + " points.");
      var lines = [];
      for (var i = 0; i < d.points.length; i++) {
        var p = d.points[i];
        if (!Array.isArray(p) || p.length !== 2 || !NUM_RE.test(String(p[0])) || !NUM_RE.test(String(p[1]))) {
          return importFail("a point is not numeric.");
        }
        lines.push(p[0] + "," + p[1]);
      }
      scatterText = lines.join(String.fromCharCode(10));
    } else {
      if (!Array.isArray(d.sets) || !d.sets.length) return importFail("no numbers.");
      if (d.sets.length > IMPORT_LIMITS.sets) return importFail("more than " + IMPORT_LIMITS.sets + " datasets.");
      var n = d.sets[0].length;
      var strs = [];
      for (var k = 0; k < d.sets.length; k++) {
        var set = d.sets[k];
        if (!Array.isArray(set) || set.length !== n || n === 0) return importFail("datasets differ in length.");
        if (n > IMPORT_LIMITS.values) return importFail("more than " + IMPORT_LIMITS.values + " values.");
        for (var j = 0; j < set.length; j++) {
          if (!NUM_RE.test(String(set[j]))) return importFail("a value is not a number.");
        }
        strs.push(set.join(","));
      }
      dataStr = strs[0];
      extra = strs.slice(1);
    }
    var labelStr = "";
    if (d.labels !== undefined) {
      if (!Array.isArray(d.labels) || d.labels.length > IMPORT_LIMITS.values) return importFail("bad labels.");
      for (var m = 0; m < d.labels.length; m++) {
        var lab = String(d.labels[m]);
        if (lab.length > IMPORT_LIMITS.label || lab.indexOf(",") !== -1) return importFail("a label is too long.");
      }
      labelStr = d.labels.join(",");
    }

    var radio = form.querySelector('input[name="type"][value="' + d.type + '"]');
    if (!radio) return importFail("unsupported chart type.");
    radio.checked = true;
    radio.dispatchEvent(new Event("change", { bubbles: true }));
    if (isScatter) scatterData.value = scatterText; else dataInput.value = dataStr;
    for (var e = 0; e < 4; e++) {
      var f = document.getElementById("data" + (e + 2));
      if (f) f.value = extra[e] || "";
    }
    var labelsInput = document.getElementById("labels");
    if (labelsInput) labelsInput.value = labelStr;
    if (typeof form.requestSubmit === "function") form.requestSubmit(); else generateBtn.click();
  }
  // ---- Upload an Excel or CSV file on this page (read in the browser, never uploaded) ----
  var fileInput = document.getElementById("file-import");
  var importNote = document.getElementById("import-note");
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("Could not load the file reader. Check your connection and try again.")); };
      document.head.appendChild(s);
    });
  }
  function setNote(text) {
    if (!importNote) return;
    importNote.textContent = text || "";
    importNote.hidden = !text;
  }
  if (fileInput) {
    fileInput.addEventListener("change", async function () {
      clearError();
      setNote("");
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      var MAX = 2 * 1024 * 1024;
      if (f.size > MAX) {
        fileInput.value = "";
        return showError("File is too big (" + (f.size / 1048576).toFixed(1) + " MB). The limit is 2 MB.");
      }
      setNote("Reading file...");
      try {
        if (!window.XLSX) await loadScript("/xlsx.js");
        if (!window.ChartLabImport) await loadScript("/import.js");
        var buf = await f.arrayBuffer();
        var checked = form.querySelector('input[name="type"]:checked');
        var type = checked ? checked.value : "bar";
        var result = window.ChartLabImport.buildImport(buf, f.name, type, window.XLSX);
        setNote("");
        fillFromPayload(result.payload);
        if (result.notes && result.notes.length) setNote(result.notes.join(" "));
      } catch (err) {
        setNote("");
        var isLimit = err && window.ChartLabImport && err instanceof window.ChartLabImport.ImportError;
        showError(isLimit ? err.message : (err && err.message) || "Could not read this file.");
      } finally {
        fileInput.value = "";
      }
    });
  }

  applyImport();

  // Accepts "x,y" lines (easy form) or a JSON array (still supported).
  function parseScatter(raw) {
    if (raw.charAt(0) === "[") {
      try {
        const arr = JSON.parse(raw);
        return Array.isArray(arr) ? JSON.stringify(arr) : null;
      } catch (_) {
        return null;
      }
    }
    const NL = String.fromCharCode(10);
    const points = [];
    const lines = raw.split(NL);
    for (let i = 0; i < lines.length; i++) {
      const parts = lines[i].split(",").join(" ").split(";").join(" ").split(" ").filter(Boolean);
      if (parts.length === 0) continue;
      if (parts.length !== 2) return null;
      const x = Number(parts[0]);
      const y = Number(parts[1]);
      if (!isFinite(x) || !isFinite(y)) return null;
      points.push({ x: x, y: y });
    }
    return points.length ? JSON.stringify(points) : null;
  }

  function renderPreview(svg) {
    previewBox.innerHTML = svg;
    preview.hidden = false;

    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);

    downloadSvg.href = url;
    downloadSvg.download = "chart.svg";

    // Store for /download page.
    try {
      sessionStorage.setItem("chart-lab-svg", svg);
    } catch (_) {
      /* storage may be full or blocked */
    }

    preview.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  copySvg.addEventListener("click", async function () {
    const svg = previewBox.querySelector("svg");
    if (!svg) return;
    try {
      await navigator.clipboard.writeText(svg.outerHTML);
      copySvg.textContent = "Copied!";
      setTimeout(function () {
        copySvg.textContent = "Copy SVG code";
      }, 1500);
    } catch (_) {
      showError("Could not copy. Please select the SVG manually.");
    }
  });

  function setLoading(loading) {
    generateBtn.disabled = loading;
    generateBtn.textContent = loading ? "Generating…" : "Generate chart";
  }

  function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearError() {
    formError.textContent = "";
    formError.hidden = true;
  }
})();
`;
