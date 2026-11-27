/** @type {import('next').NextConfig} */
const nextConfig = {
  // This app lives inside a larger repo with its own lockfiles; pin the workspace root here.
  turbopack: {
    root: __dirname,
  },
}

module.exports = nextConfig
