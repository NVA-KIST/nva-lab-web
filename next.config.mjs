// Static export for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is set by the Pages workflow ("" for a custom domain or
// an <org>.github.io repo, "/<repo>" for a project site like /nva-lab-web).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true }
};

export default nextConfig;
