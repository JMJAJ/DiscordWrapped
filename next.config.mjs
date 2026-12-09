// Set BASE_PATH when hosting under a subpath, e.g. BASE_PATH=/DiscordWrapped npm run build
const basePath = (process.env.BASE_PATH || '').replace(/\/+$/, '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    // DuckDB-WASM runs in a web worker and loads its WebAssembly module itself
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    }
    return config
  },
}

export default nextConfig
