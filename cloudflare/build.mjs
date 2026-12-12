import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

const excluded = new Set([
  ".git",
  ".nojekyll",
  ".github",
  ".wrangler",
  "node_modules",
  "dist",
  "cloudflare",
  "compliance",
  "README.md",
  "_headers",
  "CNAME",
  "wrangler.jsonc",
  "package.json",
  "package-lock.json",
  "product-master.csv",
  "product-enquiry-template.csv"
]);

async function copyTree(source, target, relativePath = "") {
  await mkdir(target, { recursive: true });
  const entries = await readdir(source, { withFileTypes: true });

  for (const entry of entries) {
    const rel = relativePath ? path.join(relativePath, entry.name) : entry.name;
    if (!relativePath && excluded.has(entry.name)) continue;
    if (entry.isSymbolicLink()) continue;

    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);

    if (entry.isDirectory()) {
      await copyTree(from, to, rel);
    } else if (entry.isFile()) {
      await cp(from, to);
    }
  }
}

await rm(output, { recursive: true, force: true });
await copyTree(root, output);

const rootEntries = await readdir(output, { withFileTypes: true });
const htmlCount = rootEntries.filter(x => x.isFile() && x.name.endsWith(".html")).length;
if (!rootEntries.some(x => x.name === "index.html")) {
  throw new Error("Build failed: index.html is missing from the static output.");
}
if (!rootEntries.some(x => x.name === "privacy.html")) {
  throw new Error("Build failed: privacy.html is missing from the static output.");
}

console.log(`ENFORD static site prepared in dist/. Root HTML pages: ${htmlCount}. Internal compliance and deployment files excluded.`);
