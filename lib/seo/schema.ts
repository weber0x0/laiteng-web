/**
 * Schema.org 结构化数据生成
 */

import type { Product } from '@/types/product';
import { urlFor } from '@/sanity/lib/image';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
const SITE_NAME = '涞腾医疗';

/**
 * 生成产品 Schema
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
 * 生成组织 Schema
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
 * 生成面包屑 Schema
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
 * 生成医疗组织 Schema (Enhanced for Medical Industry)
 */
export function generateMedicalOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'MedicalOrganization',
        'name': SITE_NAME,
        'alternateName': 'Laiteng Medical',
        'url': SITE_URL,
        'logo': `${SITE_URL}/logo.png`,
        'description': '专业的战术医疗与急救解决方案提供商，提供符合TCCC标准的止血产品和急救器材。',
        'medicalSpecialty': [
            'Emergency Medicine',
            'Tactical Combat Casualty Care (TCCC)',
            'Hemorrhage Control',
            'Trauma Care'
        ],
        'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': '战术医疗产品目录',
            'itemListElement': [
                {
                    '@type': 'OfferCatalog',
                    'name': '止血产品',
                    'itemListElement': []
                },
                {
                    '@type': 'OfferCatalog',
                    'name': '急救器材',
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
 * 生成网页 Schema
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

