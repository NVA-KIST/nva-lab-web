const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a root-relative asset path ("/assets/x.png") with the deploy base path. */
export function withBasePath(path: string) {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
