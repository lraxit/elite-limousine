/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },

  allowedDevOrigins: ['10.5.0.2'],

  images: {
    imageSizes: [
      32, 48, 64, 96, 128, 168,
      192, 256, 320, 336, 384, 480, 512, 576,
    ],
  },
}

export default nextConfig
