import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { withBasePath } from "./base-path";

// Files uploaded to Notion come back as signed S3 URLs that expire after ~1 hour.
// A static site would show broken images after that, so at build time we download
// them into public/notion-files/ and point the page at the local copy.
// scripts/copy-notion-files.mjs then copies them into out/ after `next build`.

const PUBLIC_DIR = "notion-files";
const outputDir = path.join(process.cwd(), "public", PUBLIC_DIR);
const inFlight = new Map<string, Promise<string>>();

function isNotionHosted(url: string) {
  try {
    const host = new URL(url).hostname;
    return host.endsWith("amazonaws.com") || host.endsWith("notion.so") || host.endsWith("notion-static.com") || host.endsWith("notionusercontent.com");
  } catch {
    return false;
  }
}

function extensionFor(url: string, contentType: string | null) {
  const fromPath = path.extname(new URL(url).pathname).toLowerCase();
  if (/^\.(png|jpe?g|gif|webp|avif|svg)$/.test(fromPath)) return fromPath;
  if (contentType?.includes("png")) return ".png";
  if (contentType?.includes("webp")) return ".webp";
  if (contentType?.includes("gif")) return ".gif";
  if (contentType?.includes("svg")) return ".svg";
  return ".jpg";
}

async function download(url: string, key: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to download Notion file ${key}: ${response.status}`);

  const name = `${key}${extensionFor(url, response.headers.get("content-type"))}`;
  const target = path.join(outputDir, name);
  if (!existsSync(target)) {
    await mkdir(outputDir, { recursive: true });
    const temp = `${target}.${process.pid}.tmp`;
    await writeFile(temp, Buffer.from(await response.arrayBuffer()));
    await rename(temp, target);
  }
  return withBasePath(`/${PUBLIC_DIR}/${name}`);
}

/**
 * Returns a URL that stays valid on the static site.
 * External (non-Notion) URLs are returned unchanged.
 * `id` should be stable per file, e.g. `${pageId}-photo`.
 */
export async function localizeNotionFile(url: string | undefined, id: string) {
  if (!url || !isNotionHosted(url)) return url;

  // Signed URLs change every request, so key on the file's path (without the signature).
  const { pathname } = new URL(url);
  const key = `${id}-${createHash("sha1").update(pathname).digest("hex").slice(0, 10)}`.replace(/[^a-zA-Z0-9-]/g, "");

  let pending = inFlight.get(key);
  if (!pending) {
    pending = download(url, key);
    inFlight.set(key, pending);
  }
  return pending;
}
