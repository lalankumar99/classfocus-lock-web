/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static-first Vercel-ready config (zero database or server API keys needed)
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
