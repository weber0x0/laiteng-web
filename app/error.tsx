'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';
import styles from './not-found.module.css'; // Reuse consistency

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error
        console.error(error);
    }, [error]);

    return (
        <div className={styles.container} style={{ minHeight: '60vh' }}>
            <div className={styles.content}>
                <AlertCircle className={styles.icon} style={{ color: 'var(--md-sys-color-tertiary)' }} />
                <h2 className={styles.title}>Something went wrong!</h2>
                <p className={styles.description}>
                    We encountered an unexpected error while loading this content.
                </p>

                <div className={styles.actions}>
                    <button
                        onClick={() => reset()}
                        className={styles.buttonPrimary}
                        style={{
                            backgroundColor: 'var(--md-sys-color-tertiary)',
                            color: 'white'
                        }}
                    >
                        <RefreshCcw className="w-5 h-5 mr-2" />
                        Try Again
                    </button>
                </div>
            </div>
        </div>
    );
}
