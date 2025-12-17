/**
 * SEO 元数据生成工具
 */

import { Metadata } from 'next';
import type { Product } from '@/types/product';
import { urlFor } from '@/sanity/lib/image';

const SITE_NAME = '涞腾医疗';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';

/**
 * 生成产品页面 Metadata
 */
export function generateProductMetadata(product: Product): Metadata {
    const seo = product.seo || {};
    const url = `${SITE_URL}/products/${product.slug}`;

    // Meta 标题 - 不添加网站名，让 layout template 处理
    const title = seo.metaTitle || product.title;

    // Meta 描述
    const description = seo.metaDescription || product.shortDescription || `专业${product.title}，由${SITE_NAME}提供`;

    // 关键词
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
 * 生成分类页面 Metadata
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
    // 标题 - 不添加网站名，让 layout template 处理
    const title = seo.metaTitle || category.title;
    const description = seo.metaDescription || category.description || `浏览${category.title}分类的专业医疗产品`;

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
 * 生成首页 Metadata
 */
export function generateHomeMetadata(settings?: {
    siteName?: string;
    siteDescription?: string;
}): Metadata {
    const title = settings?.siteName || `${SITE_NAME} - 专业战术医疗装备供应商`;
    const description = settings?.siteDescription || '提供专业的战术医疗装备、急救产品和TCCC认证医疗器械';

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
