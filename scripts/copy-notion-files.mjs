// Copies Notion files downloaded during `next build` into the export folder.
// Next copies public/ into out/ as part of the export, which can happen before
// every page has finished downloading its files, so copy them again to be safe.
import { cpSync, existsSync } from "node:fs";

if (existsSync("public/notion-files")) {
  cpSync("public/notion-files", "out/notion-files", { recursive: true });
  console.log("Copied public/notion-files -> out/notion-files");
}
