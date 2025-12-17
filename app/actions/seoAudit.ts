'use server';

import { adminClient } from '@/sanity/lib/adminClient';

interface SeoAuditItem {
    _id: string;
    title: string;
    slug: string;
    type: 'page' | 'product' | 'blog' | 'category';
    hasH1: boolean;
    hasMetaTitle: boolean;
    hasMetaDescription: boolean;
    hasKeywords: boolean;
    hasOgImage: boolean;
    isPublished: boolean;
    score: number;
    issues: string[];
}

interface SeoAuditSummary {
    totalItems: number;
    avgScore: number;
    publishedCount: number;
    issuesCount: number;
    byType: Record<string, { count: number; avgScore: number }>;
}

interface SanityAuditSource {
    _id: string;
    title?: string;
    slug: string;
    hasH1: boolean;
    hasMetaTitle: boolean;
    hasMetaDescription: boolean;
    hasKeywords: boolean;
    hasOgImage: boolean;
    isPublished: boolean;
}

/**
 * Calculate SEO score based on available fields
 */
function calculateSeoScore(item: Partial<SeoAuditItem>): { score: number; issues: string[] } {
    let score = 0;
    const issues: string[] = [];
    const maxScore = 100;

    // H1/Title check (25 points)
    if (item.hasH1) {
        score += 25;
    } else {
        issues.push('缺少 H1 标题');
    }

    // Meta Title (25 points)
    if (item.hasMetaTitle) {
        score += 25;
    } else {
        issues.push('缺少 Meta 标题');
    }

    // Meta Description (25 points)
    if (item.hasMetaDescription) {
        score += 25;
    } else {
        issues.push('缺少 Meta 描述');
    }

    // Keywords (15 points)
    if (item.hasKeywords) {
        score += 15;
    } else {
        issues.push('缺少关键词');
    }

    // OG Image (10 points)
    if (item.hasOgImage) {
        score += 10;
    } else {
        issues.push('缺少社交分享图片');
    }

    return { score: Math.min(score, maxScore), issues };
}

/**
 * Get SEO audit for all pages
 */
export async function getSeoAuditPages(): Promise<SeoAuditItem[]> {
    try {
        const pages = await adminClient.fetch(`
            *[_type == "page"] {
                _id,
                title,
                "slug": slug.current,
                "hasH1": defined(title) && title != "",
                "hasMetaTitle": defined(seo.metaTitle) && seo.metaTitle != "",
                "hasMetaDescription": defined(seo.metaDescription) && seo.metaDescription != "",
                "hasKeywords": defined(seo.keywords) && count(seo.keywords) > 0,
                "hasOgImage": defined(seo.ogImage.asset),
                "isPublished": isPublished == true
            }
        `);

        return pages.map((page: SanityAuditSource) => {
            const { score, issues } = calculateSeoScore(page);
            return {
                ...page,
                type: 'page' as const,
                score,
                issues,
            };
        });
    } catch (error) {
        console.error('Failed to fetch pages for SEO audit:', error);
        return [];
    }
}

/**
 * Get SEO audit for all products
 */
export async function getSeoAuditProducts(): Promise<SeoAuditItem[]> {
    try {
        const products = await adminClient.fetch(`
        * [_type == "product"] {
        _id,
            title,
            "slug": slug.current,
                "hasH1": defined(title) && title != "",
                    "hasMetaTitle": defined(seo.seoTitle) && seo.seoTitle != "",
                        "hasMetaDescription": defined(seo.seoDescription) && seo.seoDescription != "",
                            "hasKeywords": defined(seo.seoKeywords) && count(seo.seoKeywords) > 0,
                                "hasOgImage": defined(mainImage.asset),
                                    "isPublished": true
    }
        `);

        return products.map((product: SanityAuditSource) => {
            const { score, issues } = calculateSeoScore(product);
            return {
                ...product,
                type: 'product' as const,
                score,
                issues,
            };
        });
    } catch (error) {
        console.error('Failed to fetch products for SEO audit:', error);
        return [];
    }
}

/**
 * Get SEO audit for all blog posts
 */
export async function getSeoAuditBlogs(): Promise<SeoAuditItem[]> {
    try {
        const blogs = await adminClient.fetch(`
            *[_type == "blogPost"] {
                _id,
                title,
                "slug": slug.current,
                "hasH1": defined(title) && title != "",
                "hasMetaTitle": defined(seo.metaTitle) && seo.metaTitle != "",
                "hasMetaDescription": defined(seo.metaDescription) && seo.metaDescription != "",
                "hasKeywords": defined(seo.keywords) && count(seo.keywords) > 0,
                "hasOgImage": defined(seo.ogImage.asset) || defined(featuredImage.asset),
                "isPublished": isPublished == true
            }
        `);

        return blogs.map((blog: SanityAuditSource) => {
            const { score, issues } = calculateSeoScore(blog);
            return {
                ...blog,
                type: 'blog' as const,
                score,
                issues,
            };
        });
    } catch (error) {
        console.error('Failed to fetch blogs for SEO audit:', error);
        return [];
    }
}

/**
 * Get SEO audit for all categories
 */
export async function getSeoAuditCategories(): Promise<SeoAuditItem[]> {
    try {
        const categories = await adminClient.fetch(`
        * [_type == "category"] {
        _id,
            title,
            "slug": slug.current,
                "hasH1": defined(title) && title != "",
                    "hasMetaTitle": defined(seo.metaTitle) && seo.metaTitle != "",
                        "hasMetaDescription": defined(seo.metaDescription) && seo.metaDescription != "",
                            "hasKeywords": defined(seo.keywords) && count(seo.keywords) > 0,
                                "hasOgImage": defined(seo.ogImage.asset) || defined(image.asset),
                                    "isPublished": true
    }
        `);

        return categories.map((category: SanityAuditSource) => {
            const { score, issues } = calculateSeoScore(category);
            return {
                ...category,
                type: 'category' as const,
                score,
                issues,
            };
        });
    } catch (error) {
        console.error('Failed to fetch categories for SEO audit:', error);
        return [];
    }
}

/**
 * Get full SEO audit with summary
 */
export async function getFullSeoAudit() {
    try {
        const [pages, products, blogs, categories] = await Promise.all([
            getSeoAuditPages(),
            getSeoAuditProducts(),
            getSeoAuditBlogs(),
            getSeoAuditCategories(),
        ]);

        const allItems = [...pages, ...products, ...blogs, ...categories];

        const summary: SeoAuditSummary = {
            totalItems: allItems.length,
            avgScore: allItems.length > 0
                ? Math.round(allItems.reduce((sum, item) => sum + item.score, 0) / allItems.length)
                : 0,
            publishedCount: allItems.filter(item => item.isPublished).length,
            issuesCount: allItems.reduce((sum, item) => sum + item.issues.length, 0),
            byType: {
                page: {
                    count: pages.length,
                    avgScore: pages.length > 0
                        ? Math.round(pages.reduce((sum, item) => sum + item.score, 0) / pages.length)
                        : 0,
                },
                product: {
                    count: products.length,
                    avgScore: products.length > 0
                        ? Math.round(products.reduce((sum, item) => sum + item.score, 0) / products.length)
                        : 0,
                },
                blog: {
                    count: blogs.length,
                    avgScore: blogs.length > 0
                        ? Math.round(blogs.reduce((sum, item) => sum + item.score, 0) / blogs.length)
                        : 0,
                },
                category: {
                    count: categories.length,
                    avgScore: categories.length > 0
                        ? Math.round(categories.reduce((sum, item) => sum + item.score, 0) / categories.length)
                        : 0,
                },
            },
        };

        return {
            success: true,
            data: {
                summary,
                items: allItems.sort((a, b) => a.score - b.score), // Sort by score ascending (worst first)
            },
        };
    } catch (error) {
        console.error('Failed to get full SEO audit:', error);
        return { success: false, error: 'Failed to get SEO audit' };
    }
}
