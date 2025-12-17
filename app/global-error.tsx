'use client';

import { useEffect } from 'react';
import ErrorFallback from '@/components/ui/ErrorFallback';

// Global Error must define its own html and body tags
export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <html>
            <body>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
                    <ErrorFallback
                        title="Critical System Error"
                        message="A critical system error has occurred. We cannot render the application layout."
                        onRetry={reset}
                    />
                </div>
            </body>
        </html>
    );
}
