'use client';
import { useEffect } from 'react';
import ErrorFallback from '@/components/ui/ErrorFallback';

export default function Error({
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
        <ErrorFallback
            title="Something went wrong!"
            message="We apologize for the inconvenience. An unexpected error has occurred. Our team has been notified."
            onRetry={reset}
        />
    );
}
