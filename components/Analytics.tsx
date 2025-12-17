import Script from 'next/script';

export default function Analytics() {
    // 只在生产环境加载
    if (process.env.NODE_ENV !== 'production') {
        return null;
    }

    const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

    if (!GA_MEASUREMENT_ID) {
        return null;
    }

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_MEASUREMENT_ID}');
                `}
            </Script>
        </>
    );
}
