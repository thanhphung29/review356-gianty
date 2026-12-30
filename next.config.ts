import type { NextConfig } from "next";
import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/*
 * Environments (Next.js only loads .env.development/.production/.test by itself):
 *  - staging:    `next dev` (default) or `APP_ENV=staging next build`  -> .env.staging (loaded here)
 *  - production: `next build` / `next start`                           -> .env.production (loaded by Next)
 * .env.local is loaded by Next and always wins: keys it defines are never overridden here.
 */
const appEnv = process.env.APP_ENV ?? (process.env.NODE_ENV === "production" ? "production" : "staging");
if (appEnv === "staging") {
  const read = (file: string) => (existsSync(file) ? parseEnv(readFileSync(file, "utf8")) : {});
  const local = read(".env.local");
  for (const [key, value] of Object.entries(read(".env.staging"))) {
    if (!(key in local) && value !== undefined) process.env[key] = value;
  }
}

const nextConfig: NextConfig = {
  // Dev only: lets a phone on the same wifi load the dev server by this machine's LAN IP (update if the IP changes).
  allowedDevOrigins: ["192.168.11.102"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Legacy static pages -> new locale routes
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/en.html", destination: "/en", permanent: true },
      { source: "/jp.html", destination: "/ja", permanent: true },
      // Japanese pages moved from /jp to /ja
      { source: "/jp/:path*", destination: "/ja/:path*", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
