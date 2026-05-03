/**
 * SEO Metadata Generation Utilities
 */

import { Metadata } from 'next';
import type { Product } from '@/types/product';
import { urlFor } from '@/sanity/lib/image';

const SITE_NAME = 'Laiteng Medical';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';

/**
 * Generate Product Page Metadata
 */
export function generateProductMetadata(product: Product): Metadata {
    const seo = product.seo || {};
    const url = `${SITE_URL}/products/${product.slug}`;

    // Meta title - don't add site name, let layout template handle
    // Note: Schema uses 'seoTitle', Type interface uses 'metaTitle'. Checking both.
    const title = seo.seoTitle || seo.metaTitle || product.title;

    // Meta 描述
    const description = seo.seoDescription || seo.metaDescription || product.shortDescription || `专业${product.title}，由${SITE_NAME}提供`;

    // Keywords
    const keywords = seo.keywords?.join(', ');

    // OG 图片
    let ogImage = seo.ogImage;
    if (!ogImage && product.mainImage) {
        try {
            ogImage = urlFor(product.mainImage).width(1200).height(630).url();
        } catch (e) {
            console.error('Error generating OG image URL:', e);
        }
    }

    return {
        title,
        description,
        keywords,

        openGraph: {
            title: seo.ogTitle || title,
            description: seo.ogDescription || description,
            url,
            siteName: SITE_NAME,
            images: ogImage ? [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: product.title,
                }
            ] : [],
            type: 'website',
            locale: 'en_US',
        },

        twitter: {
            card: 'summary_large_image',
            title: seo.ogTitle || title,
            description: seo.ogDescription || description,
            images: ogImage ? [ogImage] : [],
        },

        alternates: {
            canonical: seo.canonicalUrl || url,
        },

        robots: {
            index: !seo.robotsMeta?.includes('noindex'),
            follow: !seo.robotsMeta?.includes('nofollow'),
        },
    };
}

/**
 * Generate Category Page Metadata
 */
export function generateCategoryMetadata(category: {
    title: string;
    slug: string;
    description?: string;
    seo?: {
        metaTitle?: string;
        metaDescription?: string;
        keywords?: string[];
    };
}): Metadata {
    const seo = category.seo || {};
    const url = `${SITE_URL}/products?category=${category.slug}`;
    // Title - don't add site name, let layout template handle
    const title = seo.metaTitle || category.title;
    const description = seo.metaDescription || category.description || `Browse professional medical products in ${category.title} category`;

    return {
        title,
        description,
        keywords: seo.keywords?.join(', '),

        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            type: 'website',
            locale: 'en_US',
        },

        alternates: {
            canonical: url,
        },
    };
}

/**
 * Generate Homepage Metadata
 */
export function generateHomeMetadata(settings?: {
    siteName?: string;
    siteDescription?: string;
}): Metadata {
    const title = settings?.siteName || `${SITE_NAME} - Professional Tactical Medical Equipment Supplier`;
    const description = settings?.siteDescription || 'Professional tactical medical equipment, emergency products, and TCCC-certified medical devices';

    return {
        title,
        description,

        openGraph: {
            title,
            description,
            url: SITE_URL,
            siteName: SITE_NAME,
            type: 'website',
            locale: 'en_US',
        },

        alternates: {
            canonical: SITE_URL,
        },
    };
}
