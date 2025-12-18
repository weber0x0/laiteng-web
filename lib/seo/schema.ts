/**
 * Schema.org Structured Data Generation
 */

import type { Product } from '@/types/product';
import { urlFor } from '@/sanity/lib/image';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
const SITE_NAME = 'Laiteng Medical';

/**
 * Generate Product Schema
 */
export function generateProductSchema(product: Product) {
    let imageUrl = null;
    if (product.mainImage) {
        try {
            imageUrl = urlFor(product.mainImage).url();
        } catch (e) {
            console.error('Error generating image URL for schema:', e);
        }
    }

    return {
        '@context': 'https://schema.org/',
        '@type': product.seo?.schemaType || 'Product',
        'name': product.title,
        'sku': product.sku,
        'description': product.description || product.shortDescription,
        'image': imageUrl ? [imageUrl] : [],
        'brand': {
            '@type': 'Brand',
            'name': SITE_NAME,
        },
        'offers': {
            '@type': 'Offer',
            'url': `${SITE_URL}/products/${product.slug}`,
            'priceCurrency': 'CNY',
            'availability': 'https://schema.org/InStock',
        },
    };
}

/**
 * Generate Organization Schema
 */
export function generateOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': SITE_NAME,
        'url': SITE_URL,
        'logo': `${SITE_URL}/logo.png`,
        'contactPoint': {
            '@type': 'ContactPoint',
            'contactType': 'customer service',
            'availableLanguage': ['Chinese', 'English'],
        },
    };
}

/**
 * Generate Breadcrumb Schema
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': items.map((item, index) => ({
            '@type': 'ListItem',
            'position': index + 1,
            'name': item.name,
            'item': item.url,
        })),
    };
}

/**
 * Generate Medical Organization Schema (Enhanced for Medical Industry)
 */
export function generateMedicalOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'MedicalOrganization',
        'name': SITE_NAME,
        'alternateName': 'Laiteng Medical',
        'url': SITE_URL,
        'logo': `${SITE_URL}/logo.png`,
        'description': 'Professional tactical medical and emergency solutions provider, offering TCCC-compliant hemostatic products and emergency medical equipment.',
        'medicalSpecialty': [
            'Emergency Medicine',
            'Tactical Combat Casualty Care (TCCC)',
            'Hemorrhage Control',
            'Trauma Care'
        ],
        'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': 'Tactical Medical Products Catalog',
            'itemListElement': [
                {
                    '@type': 'OfferCatalog',
                    'name': 'Hemostatic Products',
                    'itemListElement': []
                },
                {
                    '@type': 'OfferCatalog',
                    'name': 'Emergency Medical Equipment',
                    'itemListElement': []
                }
            ]
        },
        'contactPoint': {
            '@type': 'ContactPoint',
            'contactType': 'sales',
            'availableLanguage': ['Chinese', 'English'],
            'email': 'sales@laitengmed.com'
        },
        'sameAs': [
            // Add social media URLs here when available
        ]
    };
}

/**
 * Generate WebPage Schema
 */
export function generateWebPageSchema(pageData: {
    title: string;
    description: string;
    url: string;
    lastModified?: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': pageData.title,
        'description': pageData.description,
        'url': pageData.url,
        'lastReviewed': pageData.lastModified,
        'reviewedBy': {
            '@type': 'Organization',
            'name': SITE_NAME,
        },
        'isPartOf': {
            '@type': 'WebSite',
            'name': SITE_NAME,
            'url': SITE_URL
        }
    };
}

