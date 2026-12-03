// NEXT_PUBLIC_DEMO=true builds the static GitHub Pages demo instead of the
// full app: only *.demo.js pages are used and data is kept in localStorage.
const isDemo = process.env.NEXT_PUBLIC_DEMO === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  ...(isDemo && {
    output: "export",
    basePath: "/spendly",
    // keeps page data requests inside /spendly/ on GitHub Pages
    trailingSlash: true,
    pageExtensions: ["demo.js"],
  }),
};

export default nextConfig;
