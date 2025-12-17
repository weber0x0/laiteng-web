// 测试全局设置文件
import '@testing-library/jest-dom';

// 全局 mock 或 polyfill 可以放在这里

// 模拟 Next.js 的 router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
    };
  },
  usePathname() {
    return '';
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// 模拟 Next.js 的 Image 组件
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ fill, ...props }) => {
    // 移除 boolean 属性 fill 以避免 React 警告
    // eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element
    return <img {...props} />;
  },
}));

// 模拟 Next.js 的 Link 组件
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...rest }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

// 清除所有 mock 在每次测试后
afterEach(() => {
  jest.clearAllMocks();
});