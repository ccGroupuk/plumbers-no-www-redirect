// Writes one small forwarding file per page of the real site, so
// cardiffandcaerphillyplumbers.com/<page> (no www) opens as a normal page that forwards,
// not as a "404 not found" that forwards. Run again when pages are added: node build-pages.mjs
import fs from "node:fs";
const WWW = "https://www.cardiffandcaerphillyplumbers.com";
const xml = await (await fetch(WWW + "/sitemap.xml")).text();
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
let n = 0;
for (const p of new Set(paths)) {
  if (!/^\/[a-z0-9-]+\.html$/i.test(p) || p === "/index.html" || p === "/404.html") continue;
  const to = WWW + p;
  fs.writeFileSync("." + p, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Cardiff &amp; Caerphilly Plumbers</title>
<link rel="canonical" href="${to}">
<script>location.replace("${to}" + location.search + location.hash);</script>
<meta http-equiv="refresh" content="0; url=${to}">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
<p>This page is at <a href="${to}">${to.replace("https://", "")}</a>.</p>
</body>
</html>
`);
  n++;
}
console.log(n, "pages written");
