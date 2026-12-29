import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

const registryPath = resolve(process.cwd(), "registry.json");
const raw = readFileSync(registryPath, "utf8");
const registry = JSON.parse(raw);

if (registry.homepage !== siteUrl) {
  registry.homepage = siteUrl;
  writeFileSync(registryPath, `${JSON.stringify(registry, null, 2)}\n`, "utf8");
  console.log(`Updated registry.json homepage -> ${siteUrl}`);
} else {
  console.log(`registry.json homepage already set -> ${siteUrl}`);
}
