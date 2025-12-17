/**
 * SEO 相关类型定义
 */

export interface SEOMetadata {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    twitterTitle?: string;
    twitterDescription?: string;
    twitterImage?: string;
    canonicalUrl?: string;
    robotsMeta?: 'index, follow' | 'noindex, follow' | 'index, nofollow' | 'noindex, nofollow';
    schemaType?: 'Product' | 'MedicalDevice' | 'CollectionPage' | 'WebPage';
    seoScore?: number;
}

export interface SEOAnalysis {
    score: number;
    issues: SEOIssue[];
    suggestions: string[];
}

export interface SEOIssue {
    type: 'error' | 'warning' | 'success';
    message: string;
    field?: string;
}

export interface AIGenerationRequest {
    productName?: string;
    category?: string;
    description?: string;
    features?: string[];
    certifications?: string[];
}

export interface AIGenerationResponse {
    success: boolean;
    suggestions?: string[];
    error?: string;
}
