import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Us - Laiteng Medical',
    description: 'Get in touch with Laiteng Medical for quotes, free samples, partnership opportunities, or support. We respond within 48 hours.',
    keywords: ['contact tactical medical', 'request quote', 'free samples', 'medical equipment partnership'],
    openGraph: {
        title: 'Contact Laiteng Medical - Let\'s Talk',
        description: 'Request quotes, free samples, or discuss partnership opportunities with our tactical medical experts.',
        type: 'website',
    },
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
