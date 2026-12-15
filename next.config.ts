import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Builds plain static files into /out, which Wix and any other static host accept.
  output: 'export',
};

export default nextConfig;
