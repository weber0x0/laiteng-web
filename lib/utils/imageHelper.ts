/**
 * Image Helper Utilities for Sanity
 * 
 * Provides consistent image URL generation with proper fallback handling
 * following Sanity's official image-url library patterns.
 */

import { urlFor } from '@/sanity/lib/image';

export interface SanityImageAsset {
    _type?: string;
    asset?: {
        _ref?: string;
        _type?: string;
        _id?: string;
        url?: string;
    };
    hotspot?: {
        x: number;
        y: number;
        height: number;
        width: number;
    };
    crop?: {
        top: number;
        bottom: number;
        left: number;
        right: number;
    };
}

/**
 * Check if an image source is valid and has the necessary asset reference
 */
export function isValidImageSource(source: unknown): source is SanityImageAsset {
    if (!source) return false;

    // Check if source itself is a reference string
    if (typeof source === 'string' && source.startsWith('image-')) {
        return true;
    }

    // Type guard for object with asset property
    if (typeof source !== 'object') return false;

    const obj = source as Record<string, unknown>;
    const asset = obj.asset as Record<string, unknown> | undefined;

    // Check for asset reference (_ref) or expanded asset (_id)
    if (asset?._ref || asset?._id) {
        return true;
    }

    // Check for direct asset URL
    if (asset?.url) {
        return true;
    }

    return false;
}

/**
 * Generate a product image URL with WebP format for optimal performance
 * 
 * @param mainImage - The product's main image
 * @param images - Array of additional product images
 * @param width - Optional width for optimization
 * @returns Image URL string or undefined if no valid image
 */
export function getProductImageUrl(
    mainImage?: SanityImageAsset | null,
    images?: SanityImageAsset[] | null,
    width?: number
): string | undefined {
    try {
        // Try mainImage first - use WebP format and optimize size
        if (isValidImageSource(mainImage)) {
            let builder = urlFor(mainImage);
            if (width) {
                builder = builder.width(width);
            }
            return builder.format('webp').quality(85).url();
        }

        // Fall back to first image in gallery
        if (images && images.length > 0 && isValidImageSource(images[0])) {
            let builder = urlFor(images[0]);
            if (width) {
                builder = builder.width(width);
            }
            return builder.format('webp').quality(85).url();
        }

        return undefined;
    } catch (error) {
        console.error('[ImageHelper] Error generating image URL:', error);
        return undefined;
    }
}

/**
 * Generate responsive image URLs for different screen sizes
 * 
 * @param source - Sanity image source
 * @returns Object with URLs for mobile, tablet, and desktop
 */
export function getResponsiveImageUrls(
    source?: SanityImageAsset | null
): { mobile: string; tablet: string; desktop: string } | undefined {
    try {
        if (!isValidImageSource(source)) {
            return undefined;
        }

        return {
            mobile: urlFor(source).width(640).format('webp').quality(80).url(),
            tablet: urlFor(source).width(1024).format('webp').quality(85).url(),
            desktop: urlFor(source).width(1920).format('webp').quality(90).url(),
        };
    } catch (error) {
        console.error('[ImageHelper] Error generating responsive URLs:', error);
        return undefined;
    }
}

/**
 * Generate a blog featured image URL with WebP format
 * 
 * @param featuredImage - The blog post's featured image
 * @param width - Optional width for optimization
 * @returns Image URL string or undefined
 */
export function getBlogImageUrl(
    featuredImage?: SanityImageAsset | null,
    width?: number
): string | undefined {
    try {
        if (isValidImageSource(featuredImage)) {
            let builder = urlFor(featuredImage);
            if (width) {
                builder = builder.width(width);
            }
            return builder.format('webp').quality(85).url();
        }
        return undefined;
    } catch (error) {
        console.error('[ImageHelper] Error generating blog image URL:', error);
        return undefined;
    }
}

/**
 * Generate an image URL - returns raw URL for Next.js Image compatibility
 * Only applies Sanity transformations when explicitly needed (e.g., for og:image)
 * 
 * @param source - Sanity image source
 * @param options - Optional configuration for non-Next.js usage
 * @returns Image URL string or undefined
 */
export function getImageUrl(
    source: SanityImageAsset | null | undefined,
    options: {
        applyTransforms?: boolean;  // Set to true to apply width/height/etc
        width?: number;
        height?: number;
        quality?: number;
        fit?: 'clip' | 'crop' | 'fill' | 'fillmax' | 'max' | 'scale' | 'min';
        format?: 'jpg' | 'png' | 'webp';
    } = {}
): string | undefined {
    try {
        if (!isValidImageSource(source)) {
            return undefined;
        }

        // By default, return raw URL for Next.js Image component
        if (!options.applyTransforms) {
            return urlFor(source).url();
        }

        // Apply transformations only when explicitly requested (e.g., for og:image)
        const { width, height, quality, fit, format } = options;
        let builder = urlFor(source);

        if (width) builder = builder.width(width);
        if (height) builder = builder.height(height);
        if (quality) builder = builder.quality(quality);
        if (fit) builder = builder.fit(fit);
        if (format) builder = builder.format(format);

        return builder.url();
    } catch (error) {
        console.error('[ImageHelper] Error generating image URL:', error);
        return undefined;
    }
}

/**
 * Generate a placeholder image URL
 * 
 * @param text - Text to display in placeholder
 * @param width - Width (default: 600)
 * @param height - Height (default: 450)
 * @returns Placeholder image URL
 */
export function getPlaceholderUrl(
    text: string = 'No Image',
    width: number = 600,
    height: number = 450
): string {
    const encodedText = encodeURIComponent(text);
    return `https://placehold.co/${width}x${height}/eef2f6/1b365d?text=${encodedText}`;
}
