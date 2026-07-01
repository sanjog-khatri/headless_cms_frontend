/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static export: `next build` produces a static /out folder you can
  // drop on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages,
  // an S3 bucket — anything that serves HTML files). No Node.js server runtime
  // is needed in production, which is what makes "100 Lighthouse" realistic:
  // there is no server-rendering work to slow down a first response.
  output: 'export',

  // Static export can't use Next's on-demand image optimization endpoint
  // (there's no server to run it), so images are served as-is. Supabase
  // Storage URLs and the backend's OG image endpoint are already
  // appropriately sized, so this has no real quality cost here.
  images: {
    unoptimized: true,
  },

  trailingSlash: true,
};

module.exports = nextConfig;
