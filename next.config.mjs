/** @type {import('next').NextConfig} */

const nextConfig = {
    images: {
        domains: ['sbx-strapi-media.s3.us-east-2.amazonaws.com'],
        remotePatterns: [
            {
                protocol: 'http',
                hostname: 'localhost',
                port: '1337',
                pathname: '/uploads/**',
            },
            {
                protocol: 'https',
                hostname: 'images.pexels.com',
            }
        ],
    },
};
export default nextConfig;
