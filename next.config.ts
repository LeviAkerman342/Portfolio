/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pinimg.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'github.com',
        pathname: '/**',
      },
    ],
  },
  // Если хочешь ещё и локальные фотки из public
  // images: { domains: ['i.pinimg.com', 'avatars.githubusercontent.com'] } — старый способ, не работает в новых версиях
};

module.exports = nextConfig;