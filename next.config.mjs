/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,

  // If deploying to a subdirectory (e.g., example.com/site), uncomment both:
  // basePath: '/site',
  // assetPrefix: '/site',
  //
  // Optional: trailingSlash: true
};

export default nextConfig;
