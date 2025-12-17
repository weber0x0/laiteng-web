'use client';

import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

interface ErrorFallbackProps {
    title?: string;
    message?: string;
    showRetry?: boolean;
    showHome?: boolean;
    onRetry?: () => void;
}

export default function ErrorFallback({
    title = 'Something went wrong',
    message = 'We encountered an unexpected error. Please try again later.',
    showRetry = true,
    showHome = true,
    onRetry
}: ErrorFallbackProps) {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 24px',
            textAlign: 'center',
            minHeight: '300px',
            background: 'var(--color-bg-light, #f4f6f8)',
            borderRadius: '12px',
            margin: '24px'
        }}>
            <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'var(--color-accent-light, #fef2f2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
            }}>
                <AlertCircle size={32} style={{ color: 'var(--color-accent, #b91c1c)' }} />
            </div>

            <h2 style={{
                fontSize: '24px',
                fontWeight: 700,
                color: 'var(--color-text-primary, #1e293b)',
                marginBottom: '12px'
            }}>
                {title}
            </h2>

            <p style={{
                fontSize: '16px',
                color: 'var(--color-text-secondary, #64748b)',
                maxWidth: '400px',
                lineHeight: 1.6,
                marginBottom: '32px'
            }}>
                {message}
            </p>

            <div style={{ display: 'flex', gap: '16px' }}>
                {showRetry && (
                    <button
                        onClick={onRetry || (() => window.location.reload())}
                        aria-label="Retry loading"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '12px 24px',
                            background: 'var(--color-primary, #002d62)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'opacity 0.2s'
                        }}
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>
                )}

                {showHome && (
                    <Link
                        href="/"
                        aria-label="Go to homepage"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '12px 24px',
                            background: 'transparent',
                            color: 'var(--color-primary, #002d62)',
                            border: '1px solid var(--color-border, #e2e8f0)',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: 600,
                            textDecoration: 'none',
                            transition: 'background 0.2s'
                        }}
                    >
                        <Home size={16} />
                        Go Home
                    </Link>
                )}
            </div>
        </div>
    );
}
