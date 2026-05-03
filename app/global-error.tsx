'use client';

import { useEffect } from 'react';
import { AlertOctagon, RefreshCcw } from 'lucide-react';
import Link from 'next/link'; // Still usable if Next.js context is somewhat alive, but safe to use standard a tag if needed. next/link is fine.
import './globals.css'; // Import global styles to get variables
import styles from './not-found.module.css'; // Reuse styles for consistency

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <html lang="en">
            <body>
                <div className={styles.container}>
                    <span className={styles.errorCode} style={{ color: 'var(--md-sys-color-tertiary)' }}>500</span>

                    <div className={styles.content}>
                        <AlertOctagon className={styles.icon} style={{ color: 'var(--md-sys-color-tertiary)' }} />
                        <h1 className={styles.title}>Something went wrong!</h1>
                        <p className={styles.description}>
                            A critical error occurred. We apologize for the inconvenience.
                            Please try refreshing the page or contact support if the problem persists.
                        </p>
                        {error.digest && (
                            <p className="text-sm text-gray-500 mb-4">Error ID: {error.digest}</p>
                        )}

                        <div className={styles.actions}>
                            <button
                                onClick={() => reset()}
                                className={styles.buttonPrimary}
                                style={{ backgroundColor: 'var(--md-sys-color-tertiary)' }}
                            >
                                <RefreshCcw className="w-5 h-5 mr-2" />
                                Try Again
                            </button>
                            <Link href="/" className={styles.buttonSecondary}>
                                Go Home
                            </Link>
                        </div>
                    </div>
                </div>
            </body>
        </html>
    );
}
