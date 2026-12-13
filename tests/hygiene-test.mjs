/**
 * Hygiene- und Sicherheitsprüfungen am Repository (ohne Browser):
 *  - keine Symlinks im Auslieferungsstand (z. B. ein versehentlich
 *    eingecheckter node_modules-Link),
 *  - Content-Security-Policy ohne 'unsafe-inline'/'unsafe-eval',
 *  - kein CDN und keine fremden Skriptquellen,
 *  - jede lokal gelieferte Datei (src, vendor/home-assistant-js-websocket,
 *    vendor/leaflet) steht in der Offline-Liste des Service Workers.
 *
 * Aufruf: node tests/hygiene-test.mjs   (Exit-Code 1 bei Fehlern)
 */
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const wurzel = join(fileURLToPath(import.meta.url), "..", "..");
const fehler = [];
let bestanden = 0;
const pruefe = (bedingung, text) => (bedingung ? bestanden++ : fehler.push(text));

function dateien(ordner, ausser = new Set(["node_modules", ".git", "_site"])) {
  const ergebnis = [];
  for (const name of readdirSync(ordner)) {
    if (ausser.has(name)) continue;
    const pfad = join(ordner, name);
    const info = lstatSync(pfad);
    if (info.isSymbolicLink()) ergebnis.push({ pfad, symlink: true });
    else if (info.isDirectory()) ergebnis.push(...dateien(pfad, ausser));
    else ergebnis.push({ pfad, symlink: false });
  }
  return ergebnis;
}

const alle = dateien(wurzel);
const rel = (p) => relative(wurzel, p).split("\\").join("/");

// 1. Keine Symlinks (auch kein eingechecktes node_modules: das Muster
// `node_modules/` in .gitignore erfasst nur Ordner, nicht einen Link).
const links = alle.filter((d) => d.symlink).map((d) => rel(d.pfad));
pruefe(links.length === 0, `Symlinks im Repository: ${links.join(", ")}`);
try {
  const getrackt = execFileSync("git", ["ls-files", "-s"], { cwd: wurzel, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  const gitLinks = getrackt.split("\n").filter((z) => z.startsWith("120000")).map((z) => z.split("\t")[1]);
  pruefe(gitLinks.length === 0, `Von Git verfolgte Symlinks: ${gitLinks.join(", ")}`);
} catch {
  // kein Git-Repository (z. B. entpacktes ZIP): nur Dateisystemprüfung
}
const gitignore = readFileSync(join(wurzel, ".gitignore"), "utf8").split(/\r?\n/);
pruefe(gitignore.includes("node_modules"), ".gitignore muss `node_modules` (ohne Schrägstrich, damit auch ein Symlink erfasst wird) enthalten");

// 2. Content-Security-Policy
const html = readFileSync(join(wurzel, "index.html"), "utf8");
const csp = /Content-Security-Policy"\s+content="([^"]+)"/.exec(html)?.[1] ?? "";
pruefe(csp !== "", "index.html: keine Content-Security-Policy gefunden");
const direktive = Object.fromEntries(
  csp.split(";").map((s) => s.trim()).filter(Boolean).map((s) => {
    const [name, ...werte] = s.split(/\s+/);
    return [name, werte];
  }),
);
pruefe(!/'unsafe-inline'|'unsafe-eval'/.test(csp), "CSP enthält 'unsafe-inline' oder 'unsafe-eval'");
pruefe(JSON.stringify(direktive["script-src"]) === JSON.stringify(["'self'", "'wasm-unsafe-eval'"]), `CSP script-src unerwartet: ${direktive["script-src"]}`);
pruefe(direktive["default-src"]?.join(" ") === "'none'", "CSP default-src muss 'none' sein");
pruefe(direktive["object-src"] === undefined || direktive["object-src"].join(" ") === "'none'", "CSP object-src");
pruefe(direktive["base-uri"]?.join(" ") === "'none'", "CSP base-uri muss 'none' sein");
pruefe(direktive["style-src"]?.join(" ") === "'self'", "CSP style-src muss 'self' sein");

// 3. Kein CDN in eigenem Code
const eigene = alle.filter((d) => /^(index\.html|service-worker\.js|manifest\.json|src\/.+\.(js|css))$/.test(rel(d.pfad)));
for (const d of eigene) {
  const text = readFileSync(d.pfad, "utf8");
  const treffer = text.match(/https?:\/\/(?:cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|code\.jquery\.com|ajax\.googleapis\.com)[^\s"'`)]*/);
  pruefe(!treffer, `${rel(d.pfad)}: CDN-Adresse ${treffer?.[0]}`);
}

// 4. Offline-Liste des Service Workers deckt alle lokalen Module ab
const sw = readFileSync(join(wurzel, "service-worker.js"), "utf8");
const liste = new Set([...sw.matchAll(/"\.\/([^"]+)"/g)].map((m) => m[1]));
const sollen = alle
  .map((d) => rel(d.pfad))
  .filter((p) => /^src\/.+\.js$/.test(p) || /^vendor\/(home-assistant-js-websocket|leaflet)\/.+\.(js|css)$/.test(p));
for (const p of sollen) {
  if (p.endsWith("/LICENSE.md")) continue;
  pruefe(liste.has(p), `service-worker.js: ${p} fehlt in der Offline-Liste`);
}
for (const p of liste) {
  if (p.endsWith("/") || p === "") continue;
  pruefe(alle.some((d) => rel(d.pfad) === p), `service-worker.js: ${p} steht in der Liste, existiert aber nicht`);
}

if (fehler.length) {
  console.error(`✗ ${fehler.length} Fehler (${bestanden} Prüfungen bestanden):`);
  for (const f of fehler) console.error("  - " + f);
  process.exit(1);
}
console.log(`✓ Hygiene: ${bestanden} Prüfungen bestanden`);
