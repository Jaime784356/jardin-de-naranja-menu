import { mkdir, readFile, writeFile, copyFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, basename } from "node:path";

const output = "/tmp/github-pages-site";
const publishedOrigin = "https://jardin-de-naranja-menu.lovable.app";
// Lovable builds into dist/client; everywhere else (GitHub Actions included) Nitro uses .output/public.
const client = ["dist/client", ".output/public"]
  .map((dir) => resolve(dir))
  .find((dir) => existsSync(resolve(dir, "index.html")));
if (!client) throw new Error("No se encontró la página generada (index.html).");
let html = await readFile(resolve(client, "index.html"), "utf8");
if (!html.includes("Ensalada Mediterránea") || !html.includes("Bebidas")) {
  throw new Error("La exportación no contiene la carta completa.");
}
// This menu only uses native anchor navigation. Static hosting needs no router runtime.
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
html = html.replace(/<link\b[^>]*rel="(?:modulepreload|preload)"[^>]*>/gi, "");
await rm(output, { recursive: true, force: true });
await mkdir(`${output}/assets`, { recursive: true });

const localUrls = new Set(
  Array.from(html.matchAll(/(?:src|href)="(\/(?:assets\/[^"?#]+|favicon\.svg|__l5e\/assets-v1\/[^"?#]+))"/g), (match) => match[1]),
);
for (const url of localUrls) {
  const filename = basename(url);
  const relative = `./assets/${filename}`;
  const destination = `${output}/assets/${filename}`;
  if (url.startsWith("/__l5e/")) {
    const response = await fetch(new URL(url, publishedOrigin));
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
      throw new Error(`No se pudo copiar la foto ${filename}: ${response.status}`);
    }
    await writeFile(destination, Buffer.from(await response.arrayBuffer()));
  } else {
    await copyFile(resolve(client, url.slice(1)), destination);
  }
  html = html.replaceAll(`"${url}"`, `"${relative}"`);
}
if (html.includes("/__l5e/") || /(?:src|href)="\/assets\//.test(html)) {
  throw new Error("Quedan referencias incompatibles con GitHub Pages.");
}
await writeFile(`${output}/index.html`, html);
await writeFile(`${output}/.nojekyll`, "");
console.log(`Carta estática exportada a ${output}`);