import AntdProvider from '@/components/providers/AntdProvider';

export default function LoginLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <AntdProvider>{children}</AntdProvider>;
}
