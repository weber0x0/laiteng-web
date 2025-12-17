import { Suspense } from 'react';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/ui/FloatingCTA";

export default function WebsiteLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <a href="#main-content" className="skip-link">Skip to main content</a>
            <Suspense fallback={<div style={{ height: '80px', background: '#fff' }} />}>
                <Header />
            </Suspense>
            <main id="main-content" style={{ minHeight: 'calc(100vh - 80px - 300px)' }} suppressHydrationWarning>
                {children}
            </main>
            <Footer />
            <FloatingCTA />
        </>
    );
}
