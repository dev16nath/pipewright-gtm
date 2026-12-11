import type { NextConfig } from "next";

/**
 * GitHub Pages build: the deploy workflow sets PAGES_BASE_PATH (e.g. "/pipewright-gtm")
 * so the site is exported as static files served from that sub-path.
 * Locally it stays a normal Next.js app (`next dev` / `next start`).
 */
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(pagesBasePath !== undefined && {
    output: "export",
    basePath: pagesBasePath,
  }),
};

export default nextConfig;
