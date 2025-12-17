import type { NextConfig } from "next";

// 基础配置
const nextConfig: NextConfig = {
  transpilePackages: [
    'antd',
    '@ant-design/icons',
    '@ant-design/cssinjs',
    'rc-util',
    'rc-pagination',
    'rc-picker',
    'rc-notification',
    'rc-tooltip',
    'rc-tree',
    'rc-table'
  ],
  // 代码分割优化
  experimental: {
    optimizePackageImports: ['lucide-react', 'antd', '@ant-design/icons'],
    // 客户端路由缓存优化
    staleTimes: {
      dynamic: 300,  // 5 minutes for dynamic routes
      static: 3600,  // 1 hour for static routes
    },
  },
  // 启用 React 严格模式
  reactStrictMode: true,
  // 生产环境压缩
  compress: true,
  images: {
    // 开发环境禁用图片优化以绕过VPN/代理DNS解析问题
    // 在生产环境部署时可以移除此选项
    unoptimized: process.env.NODE_ENV === 'development',
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  // 禁用 source maps 在生产环境以减小 bundle 大小
  productionBrowserSourceMaps: false,
};

// 条件启用 bundle analyzer
// 条件启用 bundle analyzer
let exportedConfig: NextConfig = nextConfig;

if (process.env.ANALYZE === 'true') {
  // Use dynamic import or require is unavoidable here unless we change valid config structure
  // But we can silence the lint error or use a better pattern if possible.
  // Standard pattern for next.config.ts with plugins:
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: true,
  });
  exportedConfig = withBundleAnalyzer(nextConfig);
}

export default exportedConfig;
