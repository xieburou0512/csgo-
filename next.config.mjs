import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  
  // 🚀 性能优化配置
  experimental: {
    // 🔧 修复：禁用 optimizeCss 以避免 critters 依赖问题
    // optimizeCss: true, // 注释掉这行以修复部署错误
  },

  // 🔧 关键：正确设置开发环境的source map
  productionBrowserSourceMaps: false, // 生产环境不生成source map
  
  // 🎯 Webpack优化配置
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // 🔧 关键：在Next.js中正确设置devtool
    if (dev && !isServer) {
      // 🎯 选择一种模式（推荐第一种以节省内存）：
      
      // 选项1：完全禁用source map - 最大内存节省（推荐）
      config.devtool = false;
      
      // 选项2：轻量级调试 - 如果需要调试，取消注释下面这行，注释上面那行
      // config.devtool = 'eval-cheap-source-map';
      
      // 选项3：仅在需要时启用完整调试
      // config.devtool = process.env.DEBUG_MODE ? 'eval-source-map' : false;
    }

    // 🎯 优化分包策略（防止大chunk）
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        chunks: 'all',
        maxSize: 244000, // 244KB，防止单个chunk过大
        cacheGroups: {
          default: false,
          vendors: false,
          // 第三方库单独打包
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: 20,
            chunks: 'all',
            maxSize: 200000, // 200KB
            enforce: true,
          },
          // 公共代码
          common: {
            name: 'common',
            minChunks: 2,
            priority: 10,
            chunks: 'all',
            maxSize: 200000,
            reuseExistingChunk: true,
          },
          // 页面级别的代码
          page: {
            name: 'page',
            priority: 5,
            chunks: 'all',
            maxSize: 150000,
            reuseExistingChunk: true,
          },
        },
      },
    };

    // 🚀 内存优化
    config.cache = {
      type: 'filesystem',
      maxMemoryGenerations: 1, // 限制内存中缓存的代数
      buildDependencies: {
        config: [__filename],
      },
    };

    // 🎯 性能优化插件
    config.plugins.push(
      new webpack.optimize.LimitChunkCountPlugin({
        maxChunks: 50, // 限制chunk数量
      })
    );

    // 路径别名配置
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": path.resolve(__dirname, "src"),
      "~": path.resolve(__dirname, "."),
    };

    // SVG 处理配置
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    // Audio file loader
    config.module.rules.push({
      test: /\.(mp3|wav|ogg)$/,
      use: {
        loader: "file-loader",
        options: {
          name: "[name].[ext]",
          publicPath: "/_next/static/media/",
          outputPath: "static/media/",
        },
      },
    });

    return config;
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jtcsgo.oss-cn-beijing.aliyuncs.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "cs.eskins.xn--fiqs8s",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "cs-stage.eskins.xn--fiqs8s",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.zbt.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "payment.5upay.com",
        port: "",
        pathname: "/**",
      },
    ],
    // 图片优化配置
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60,
    // 对于5M带宽服务器，建议CDN图片跳过优化
    unoptimized: false,
  },

  // 🎯 压缩优化
  compress: true,
  poweredByHeader: false,
  generateEtags: false,

  // 🚀 性能监控 - 这是关键的内存控制
  onDemandEntries: {
    // 页面在内存中保留的时间（减少到15秒）
    maxInactiveAge: 15 * 1000,
    // 同时保留的页面数（减少到1个）
    pagesBufferLength: 1,
  },

  // 🎯 开发环境特殊配置
  ...(process.env.NODE_ENV === 'development' && {
    // 开发环境禁用一些消耗内存的功能
    swcMinify: false,
    eslint: {
      ignoreDuringBuilds: false,
    },
  }),
};

export default nextConfig;
