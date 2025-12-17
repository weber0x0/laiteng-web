'use server';

import { generateAIContent } from './ai';
import type { AIGenerationRequest, AIGenerationResponse, SEOAnalysis } from '@/types/seo';

/**
 * AI 生成 Meta 标题
 */
export async function generateMetaTitle(data: AIGenerationRequest): Promise<AIGenerationResponse> {
    try {
        const prompt = `你是一位专业的 SEO 专家。请为以下产品生成一个优化的 Meta 标题。

要求:
1. 长度: 50-60 字符
2. 包含主要关键词
3. 突出核心卖点
4. 包含品牌名 "涞腾医疗"
5. 吸引点击

产品信息:
- 名称: ${data.productName}
- 分类: ${data.category || '未填写'}
- 描述: ${data.description || '未填写'}
- 特点: ${data.features?.join(', ') || '未填写'}
- 认证: ${data.certifications?.join(', ') || '无'}

请生成 3 个候选标题，格式如下:
1. [标题1]
2. [标题2]
3. [标题3]

只返回标题列表，不要其他说明。`;

        const result = await generateAIContent(prompt, {
            maxTokens: 200,
            temperature: 0.7,
        });

        if (!result.success || !result.content) {
            return {
                success: false,
                error: '生成失败',
            };
        }

        // 解析生成的标题
        const lines = result.content.split('\n').filter(line => line.trim());
        const suggestions = lines
            .map(line => line.replace(/^\d+\.\s*/, '').trim())
            .filter(line => line.length > 10 && line.length <= 60);

        return {
            success: true,
            suggestions: suggestions.slice(0, 3),
        };
    } catch (error) {
        return {
            success: false,
            error: '生成标题时出错',
        };
    }
}

/**
 * AI 生成 Meta 描述
 */
export async function generateMetaDescription(data: AIGenerationRequest): Promise<AIGenerationResponse> {
    try {
        const prompt = `你是一位专业的 SEO 专家。请为以下产品生成 SEO 优化的 Meta 描述。

要求:
1. 长度: 150-160 字符
2. 包含主要关键词
3. 包含行动号召 (CTA)
4. 突出独特卖点
5. 语言简洁有力

产品信息:
- 名称: ${data.productName}
- 分类: ${data.category || '未填写'}
- 描述: ${data.description || '未填写'}
- 特点: ${data.features?.join(', ') || '未填写'}
- 认证: ${data.certifications?.join(', ') || '无'}

请生成 2 个候选描述，格式如下:
1. [描述1]
2. [描述2]

只返回描述列表，不要其他说明。`;

        const result = await generateAIContent(prompt, {
            maxTokens: 300,
            temperature: 0.7,
        });

        if (!result.success || !result.content) {
            return {
                success: false,
                error: '生成失败',
            };
        }

        // 解析生成的描述
        const lines = result.content.split('\n').filter(line => line.trim());
        const suggestions = lines
            .map(line => line.replace(/^\d+\.\s*/, '').trim())
            .filter(line => line.length >= 100 && line.length <= 160);

        return {
            success: true,
            suggestions: suggestions.slice(0, 2),
        };
    } catch (error) {
        return {
            success: false,
            error: '生成描述时出错',
        };
    }
}

/**
 * AI 推荐关键词
 */
export async function suggestKeywords(data: AIGenerationRequest): Promise<AIGenerationResponse> {
    try {
        const prompt = `你是一位专业的 SEO 专家。基于以下产品信息，请推荐相关关键词。

产品名称: ${data.productName}
分类: ${data.category || '未填写'}
描述: ${data.description || '未填写'}

要求:
1. 推荐 5-8 个关键词
2. 包含 1-2 个主关键词（高搜索量）
3. 包含 3-5 个长尾关键词（精准流量）
4. 考虑用户搜索意图
5. 权衡搜索量和竞争度

输出格式（每行一个关键词）:
主关键词1
主关键词2
长尾关键词1
长尾关键词2
...

只返回关键词列表，每行一个，不要编号和其他说明。`;

        const result = await generateAIContent(prompt, {
            maxTokens: 200,
            temperature: 0.6,
        });

        if (!result.success || !result.content) {
            return {
                success: false,
                error: '生成失败',
            };
        }

        // 解析关键词
        const keywords = result.content
            .split('\n')
            .map(k => k.trim())
            .filter(k => k.length > 1 && k.length < 30)
            .slice(0, 8);

        return {
            success: true,
            suggestions: keywords,
        };
    } catch (error) {
        return {
            success: false,
            error: '生成关键词时出错',
        };
    }
}

/**
 * SEO 内容分析
 */
export async function analyzeSEO(data: {
    title?: string;
    description?: string;
    content?: string;
    keywords?: string[];
}): Promise<SEOAnalysis> {
    const issues: SEOAnalysis['issues'] = [];
    const suggestions: string[] = [];
    let score = 100;

    // 标题分析
    if (!data.title) {
        issues.push({ type: 'error', message: '缺少 Meta 标题', field: 'title' });
        score -= 20;
    } else if (data.title.length < 30) {
        issues.push({ type: 'warning', message: '标题过短，建议 50-60 字符', field: 'title' });
        score -= 10;
    } else if (data.title.length > 60) {
        issues.push({ type: 'warning', message: '标题过长，可能被截断', field: 'title' });
        score -= 10;
    } else {
        issues.push({ type: 'success', message: '标题长度适中', field: 'title' });
    }

    // 描述分析
    if (!data.description) {
        issues.push({ type: 'error', message: '缺少 Meta 描述', field: 'description' });
        score -= 20;
    } else if (data.description.length < 100) {
        issues.push({ type: 'warning', message: '描述过短，建议 150-160 字符', field: 'description' });
        score -= 10;
    } else if (data.description.length > 160) {
        issues.push({ type: 'warning', message: '描述过长，可能被截断', field: 'description' });
        score -= 5;
    } else {
        issues.push({ type: 'success', message: '描述长度适中', field: 'description' });
    }

    // 关键词分析
    if (!data.keywords || data.keywords.length === 0) {
        issues.push({ type: 'warning', message: '缺少关键词', field: 'keywords' });
        score -= 10;
    } else if (data.keywords.length > 8) {
        issues.push({ type: 'warning', message: '关键词过多，建议 3-5 个', field: 'keywords' });
        score -= 5;
    } else {
        issues.push({ type: 'success', message: '关键词数量合适', field: 'keywords' });
    }

    // 内容分析
    if (data.content) {
        const contentLength = data.content.length;
        if (contentLength < 300) {
            issues.push({ type: 'warning', message: '内容较短，建议至少 300 字', field: 'content' });
            score -= 10;
            suggestions.push('增加产品详细描述');
        }
    }

    // 生成建议
    if (score < 70) {
        suggestions.push('完善 SEO 基础信息（标题、描述、关键词）');
    }
    if (!data.content || data.content.length < 500) {
        suggestions.push('增加内容深度，提供更多产品细节');
    }

    return {
        score: Math.max(0, score),
        issues,
        suggestions,
    };
}

/**
 * 优化 URL Slug
 */
export async function optimizeURLSlug(title: string): Promise<string> {
    // 移除特殊字符，转小写，用连字符分词
    return title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 50);
}
