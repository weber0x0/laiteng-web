const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Next.js 应用程序的根目录
  dir: './',
});

// 自定义 Jest 配置
const customJestConfig = {
  // 测试环境
  testEnvironment: 'jest-environment-jsdom',

  // 测试文件匹配模式
  testMatch: [
    '**/__tests__/**/*.[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)',
  ],

  // 忽略的路径
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/.next/',
    '<rootDir>/sanity/',
  ],

  // 设置测试文件的初始配置
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],

  // 模块名称映射（与 tsconfig.json 保持一致）
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },

  // 收集测试覆盖率
  collectCoverageFrom: [
    'components/**/*.{ts,tsx}',
    'app/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!**/.next/**',
    '!**/sanity/**',
  ],

  // 覆盖率阈值
  coverageThreshold: {
    global: {
      branches: 30,
      functions: 30,
      lines: 30,
      statements: 30,
    },
  },

  // 变换配置
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', {
      tsconfig: './tsconfig.json',
    }],
  },

  // 测试运行前执行的模块
  // 这里可以添加全局的 mock 或 polyfill
};

// createJestConfig 会确保 Next.js 的配置被正确加载
module.exports = createJestConfig(customJestConfig);