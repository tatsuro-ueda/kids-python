const http = require("http");
const fs = require("fs");
const path = require("path");
const geoip = require("geoip-lite");

const PORT = process.env.PORT || 3000;
const GA_MEASUREMENT_ID = process.env.GA_MEASUREMENT_ID || "";

// EEA (European Economic Area) + UK country codes for GDPR compliance
const EU_COUNTRIES = new Set([
  "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR",
  "DE","GR","HU","IE","IT","LV","LT","LU","MT","NL",
  "PL","PT","RO","SK","SI","ES","SE",
  "IS","LI","NO", // EEA
  "GB",            // UK (UK GDPR)
]);

function buildGaSnippet(measurementId) {
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted'
    });
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  </script>`
}
const ROOT = __dirname;
const LOG_DIR = process.env.OP_LOG_DIR || path.join(ROOT, "logs");
const LOG_FILE = path.join(LOG_DIR, "access.jsonl");

// Ensure logs directory exists
if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR);

const MIME = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".mjs": "application/javascript",
  ".wasm": "application/wasm",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

const availableLanguages = new Set(fs.readdirSync(path.join(ROOT, "locales")).filter(code =>
  /^[a-z]{2}(?:-[A-Z]{2})?$/.test(code) && fs.existsSync(path.join(ROOT, "locales", code, "translation.json"))
));
const siteFiles = new Set([
  "/app/index.html", "/app/style.css", "/app/dist/bundle.js", "/lp.css", "/sw.js",
  "/manifest.json", "/offline.html", "/robots.txt", "/sitemap.xml", "/google5363b235eb4d9dc5.html",
]);

function isPublicFile(url) {
  if (siteFiles.has(url)) return true;
  const parts = url.split("/");
  if (parts.shift() !== "" || parts.some(p => !p || p.startsWith(".") || p.includes("\\"))) return false;
  if (parts.length === 2 && availableLanguages.has(parts[0])) {
    return ["index.html", "privacy.html"].includes(parts[1]);
  }
  if (parts[0] === "locales" && parts.length === 3) {
    return availableLanguages.has(parts[1]) && ["translation.json", "samples.json"].includes(parts[2]);
  }
  if (["assets", "icons"].includes(parts[0])) return /\.(?:png|jpe?g|webp|svg|gif)$/i.test(url);
  return parts.length === 3 && parts[0] === "vendor" && parts[1] === "pyodide"
    && /\.(?:m?js|wasm|json|zip|whl|tar|metadata)$/.test(url);
}

// The first browser preference wins, even when it is not one of the two defaults.
function defaultLanguage(header = "") {
  let best = 0;
  let language = "en";
  for (const entry of header.split(",")) {
    const match = entry.match(/^\s*([a-z]+(?:-[a-z0-9]+)*|\*)\s*(?:;\s*q\s*=\s*(0(?:\.\d{0,3})?|1(?:\.0{0,3})?))?\s*$/i);
    if (!match) continue;
    const score = Number(match[2] ?? 1);
    if (score > best) {
      best = score;
      language = /^ja(?:-|$)/i.test(match[1]) ? "ja" : "en";
    }
  }
  return language;
}

// Serve the translated controls on first paint, before the editor bundle loads.
function appHtml(html, language) {
  const strings = require("./locales/" + language + "/translation.json").app;
  const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const value = (key, fallback) =>
    typeof strings[key] === "string" ? escape(strings[key]) : fallback;
  const dir = ["ar", "fa", "he", "ur"].includes(language) ? "rtl" : "ltr";
  return html
    .replace('<html lang="en">', '<html lang="' + language + '" dir="' + dir + '">')
    .replace(/(data-i18n="app\.(\w+)"[^>]*>)[^<]*/g,
      (all, prefix, key) => typeof strings[key] === "string" ? prefix + escape(strings[key]) : all)
    .replace(/<[^>]+data-i18n-(alt|placeholder|href)="app\.(\w+)"[^>]*>/g,
      (tag, attr, key) => tag.replace(new RegExp(' ' + attr + '="([^"]*)"'),
        (_, current) => ' ' + attr + '="' + value(key, current) + '"'));
}

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.socket.remoteAddress;
}

function logAccess(req, status) {
  const ip = getClientIp(req);
  const geo = geoip.lookup(ip);
  const record = {
    ts: new Date().toISOString(),
    method: req.method,
    url: req.url,
    status,
    ua: req.headers["user-agent"] || null,
    ref: req.headers["referer"] || null,
    ip,
    country: geo ? geo.country : null,
  };
  fs.appendFile(LOG_FILE, JSON.stringify(record) + "\n", (err) => {
    if (err) console.error("Log write error:", err);
  });
}

function setSecurityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
}

const server = http.createServer(async (req, res) => {
  let url = req.url.split("?")[0];

  // Only known locales can select a translation file or a page.
  const selected = new URLSearchParams(req.url.split("?")[1] || "").get("lang");
  const preferred = availableLanguages.has(selected) ? selected : defaultLanguage(req.headers["accept-language"]);
  if (url === "/" || url === "/index.html" || url === "/privacy.html") {
    url = "/" + preferred + (url === "/privacy.html" ? "/privacy.html" : "/index.html");
    res.setHeader("Vary", "Accept-Language");
  }
  if (url === "/app" || url === "/app/") url = "/app/index.html";
  if (url === "/app/index.html") {
    res.setHeader("Vary", "Accept-Language");
    res.setHeader("Content-Language", preferred);
  }
  const page = url.match(/^\/([a-z]{2}(?:-[A-Z]{2})?)\/(index\.html|privacy\.html)?$/);
  if (page && availableLanguages.has(page[1])) {
    url = "/" + page[1] + "/" + (page[2] || "index.html");
    res.setHeader("Content-Language", page[1]);
  }

  // Block access to logs directory
  if (url.startsWith("/logs/") || url === "/logs") {
    logAccess(req, 403);
    setSecurityHeaders(res);
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  // Keep the site files separate from the repository, operational notes and settings.
  if (!isPublicFile(url)) {
    logAccess(req, 404);
    setSecurityHeaders(res);
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  const filePath = path.join(ROOT, url);
  const ext = path.extname(filePath);
  const mime = MIME[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      logAccess(req, 404);
      setSecurityHeaders(res);
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    logAccess(req, 200);
    setSecurityHeaders(res);

    if (ext === ".html") {
      let html = data.toString("utf-8");
      if (url === "/app/index.html") {
        html = appHtml(html, preferred);
      }
      if (GA_MEASUREMENT_ID) {
        const ip = getClientIp(req);
        const geo = geoip.lookup(ip);
        const country = geo ? geo.country : null;
        const isEU = country && EU_COUNTRIES.has(country);
        const replacement = isEU ? "" : buildGaSnippet(GA_MEASUREMENT_ID);
        html = html.replace("<!-- GA_TAG -->", replacement);
      } else {
        html = html.replace("  <!-- GA_TAG -->\n", "");
      }
      res.writeHead(200, { "Content-Type": mime });
      res.end(html);
    } else {
      res.writeHead(200, { "Content-Type": mime });
      res.end(data);
    }
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

module.exports = server;
