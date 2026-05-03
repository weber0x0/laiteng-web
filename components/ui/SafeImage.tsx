'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface SafeImageProps {
    src?: string | null;
    alt: string;
    fallbackText?: string;
    fill?: boolean;
    width?: number;
    height?: number;
    sizes?: string;
    priority?: boolean;
    className?: string;
    style?: React.CSSProperties;
    placeholder?: 'blur' | 'empty';
    blurDataURL?: string;
}

/**
 * SafeImage - A robust image component with comprehensive error handling
 * 
 * Features:
 * - Automatic fallback to placeholder on load error
 * - Handles undefined/null/empty src gracefully
 * - Supports both fill and fixed dimensions
 * - Logs errors for debugging
 */
export default function SafeImage({
    src,
    alt,
    fallbackText,
    fill = true,
    width,
    height,
    sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
    priority = false,
    className,
    style = { objectFit: 'contain', padding: '10px' },
    placeholder,
    blurDataURL,
}: SafeImageProps) {
    const displayText = fallbackText || alt || 'Product Image';
    const fallbackUrl = `https://placehold.co/600x450/eef2f6/1b365d?text=${encodeURIComponent(displayText)}`;

    const [imgSrc, setImgSrc] = useState<string>(src || fallbackUrl);
    const [hasError, setHasError] = useState(false);

    // Update source when prop changes
    useEffect(() => {
        if (src && src.trim() !== '') {
            setImgSrc(src);
            setHasError(false);
        } else {
            setImgSrc(fallbackUrl);
        }
    }, [src, fallbackUrl]);

    const handleError = () => {
        if (!hasError) {
            console.warn(`[SafeImage] Failed to load image: ${src}`);
            setHasError(true);
            setImgSrc(fallbackUrl);
        }
    };

    const handleLoad = () => {
        // Image loaded successfully
        if (hasError) {
            setHasError(false);
        }
    };

    // Common props
    const imageProps = {
        src: imgSrc,
        alt,
        onError: handleError,
        onLoad: handleLoad,
        priority,
        className,
        style,
        sizes,
        placeholder,
        blurDataURL,
    };

    if (fill) {
        return <Image {...imageProps} fill />;
    }

    return (
        <Image
            {...imageProps}
            width={width || 600}
            height={height || 450}
        />
    );
}
