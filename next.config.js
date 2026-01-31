/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Disable symlink resolution issues on Windows
    config.resolve.symlinks = false;
    // Disable webpack cache on Windows due to EISDIR issues
    config.cache = false;
    return config;
  },
};

module.exports = nextConfig;
