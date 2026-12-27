// @ts-check
// Plain JS on purpose: `next start` compiles a .ts config on every cold start
// (~2.6s on Fly).

/** @type {import("next").NextConfig} */
const nextConfig = {
  // Pin Turbopack's project root to this repo (a stray parent lockfile
  // otherwise causes a noisy "inferred workspace root" warning).
  turbopack: {
    root: import.meta.dirname,
  },
  // birchlabs.ca is canonical (NEXT_PUBLIC_SITE_URL); www points at the same
  // Fly app, so send it to the apex instead of serving a duplicate site.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.birchlabs.ca" }],
        destination: "https://birchlabs.ca/:path*",
        permanent: true,
      },
      // /services was folded into /own-your-software.
      { source: "/services", destination: "/own-your-software", permanent: true },
      // The AI-assistant offer was dropped; printed QR codes still point here.
      { source: "/ai-assistant", destination: "/own-your-software", permanent: true },
    ];
  },
};

export default nextConfig;
