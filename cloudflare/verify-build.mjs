import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("dist");
const allowedExternalScriptOrigins = new Set(["https://cdn.jsdelivr.net"]);
const errors = [];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      const html = await readFile(file, "utf8");
      const scriptTags = html.match(/<script\b[\s\S]*?<\/script\s*>/gi) || [];

      for (const tag of scriptTags) {
        const src = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
        const type = tag.match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();

        if (!src && type !== "application/ld+json") {
          errors.push(`${file}: executable inline script found; move it to a first-party .js file or justify a CSP hash.`);
        }

        if (src && /^https?:\/\//i.test(src)) {
          try {
            const origin = new URL(src).origin;
            if (!allowedExternalScriptOrigins.has(origin)) {
              errors.push(`${file}: external script origin not allow-listed in CSP: ${origin}`);
            }
          } catch {
            errors.push(`${file}: invalid external script URL: ${src}`);
          }
        }
      }

      if (/\son[a-z]+\s*=\s*["']/i.test(html)) {
        errors.push(`${file}: inline event handler attribute found; use addEventListener in a first-party script.`);
      }
      if (/href\s*=\s*["']\s*javascript:/i.test(html)) {
        errors.push(`${file}: javascript: URL found.`);
      }
    }
  }
}

await walk(root);

for (const forbidden of ["compliance", "_headers", "wrangler.jsonc", "CNAME"]) {
  try {
    await readFile(path.join(root, forbidden));
    errors.push(`Forbidden internal/deployment file is present in public output: ${forbidden}`);
  } catch {
    // Expected: the file is not in the public static build.
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("ENFORD CSP build check passed: no executable inline scripts, inline handlers, javascript: URLs, or internal deployment files.");
