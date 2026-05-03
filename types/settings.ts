/**
 * 设置相关类型定义
 */

export interface AIModelConfig {
    _key: string;
    name: string;
    provider: 'openai' | 'anthropic' | 'google' | 'custom';
    modelName: string;
    apiEndpoint: string;
    apiKey: string;
    enabled: boolean;
    isDefault?: boolean;
}

export interface SettingsData {
    title?: string;
    description?: string;
    keywords?: string[];
    siteUrl?: string; // Kept as optional, though not in schema
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
    socialLinks?: {
        twitter?: string;
        facebook?: string;
        linkedin?: string;
        instagram?: string;
        youtube?: string;
    };

    // SEO & Analytics
    googleAnalyticsId?: string;
    googleTagManagerId?: string;
    googleSiteVerification?: string;
    robotsTxtMode?: 'default' | 'custom';
    customRobotsTxt?: string;
    enableNoIndex?: boolean;
    ogImage?: any;

    aiModels?: AIModelConfig[];
    defaultPrompt?: string;
}

export interface SettingsUpdateData extends Partial<SettingsData> {
    // 允许所有字段都是可选的
}
