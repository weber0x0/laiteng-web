import { logger } from '@/lib/logger';
import type { AIProductContent, ProductSpecification } from './types';

// 辅助函数：验证并标准化数据
function validateAndNormalize(parsed: Record<string, unknown>): AIProductContent {
    // 1. 处理键名变体 (Case insensitive lookup helper)
    const getVal = (keys: string[]) => {
        for (const key of keys) {
            if (parsed[key] !== undefined) return parsed[key];
            // 尝试小写
            const lowerKey = key.toLowerCase();
            const parsedKeys = Object.keys(parsed);
            const match = parsedKeys.find(k => k.toLowerCase() === lowerKey);
            if (match) return parsed[match];
        }
        return undefined;
    };

    // 2. 提取基础字段
    const name = getVal(['name', 'productName', 'title', 'product_name']) || '未命名产品';
    const shortDescription = getVal(['shortDescription', 'short_description', 'summary', 'brief']) || '';
    const description = getVal(['description', 'detailedDescription', 'long_description', 'details']) || '';

    // 3. 处理 Features (支持数组或字符串)
    let features: string[] = [];
    const rawFeatures = getVal(['features', 'productFeatures', 'key_features', 'highlights']);
    if (typeof rawFeatures === 'string') {
        features = rawFeatures.split(/[\n;]/).map((f: string) => f.trim()).filter((f: string) => f.length > 0);
    } else if (Array.isArray(rawFeatures)) {
        features = rawFeatures.map((f: unknown) => String(f)).filter((f: string) => f.length > 0);
    }

    // 4. 处理 Specifications (支持数组或对象)
    let specifications: ProductSpecification[] = [];
    const rawSpecs = getVal(['specifications', 'specs', 'parameters', 'props']) || [];
    if (!Array.isArray(rawSpecs) && typeof rawSpecs === 'object' && rawSpecs !== null) {
        specifications = Object.entries(rawSpecs).map(([key, value]) => ({
            label: key,
            value: String(value)
        }));
    } else if (Array.isArray(rawSpecs)) {
        specifications = rawSpecs.map((item: Record<string, unknown>) => {
            const label = String(item.label || item.name || item.key || '规格');
            const value = String(item.value || item.content || item.val || '');
            return { label, value };
        });
    }

    // 5. 处理 Certifications (支持数组或字符串)
    let certifications: string[] = [];
    const rawCerts = getVal(['certifications', 'certs', 'standards']);
    if (typeof rawCerts === 'string') {
        certifications = rawCerts.split(/[\n,;]/).map((c: string) => c.trim()).filter((c: string) => c.length > 0);
    } else if (Array.isArray(rawCerts)) {
        certifications = rawCerts.map((c: unknown) => String(c)).filter((c: string) => c.length > 0);
    }

    return {
        name: String(name),
        shortDescription: String(shortDescription),
        description: String(description),
        features,
        specifications,
        certifications,
    };
}

/**
 * 解析 AI 返回的 JSON 内容
 */
export function parseAIResponse(contentText: string): AIProductContent {
    try {
        const cleanText = contentText.trim();
        logger.ai.debug('Parsing content length:', cleanText.length);

        // 1. 尝试直接解析
        try {
            const directParse = JSON.parse(cleanText);
            return validateAndNormalize(directParse);
        } catch (e) {
            // 忽略直接解析错误，继续尝试提取
        }

        // 2. 提取 Markdown 代码块 (支持 json, text, 或无语言标记)
        const codeBlockMatch = cleanText.match(/```(?:json|text)?\s*([\s\S]*?)\s*```/i);
        if (codeBlockMatch) {
            logger.ai.debug('Found code block');
            try {
                const blockParse = JSON.parse(codeBlockMatch[1]);
                return validateAndNormalize(blockParse);
            } catch (e) {
                logger.warn('Code block parse failed:', e);
            }
        }

        // 3. 暴力提取最外层 JSON 对象
        const firstBrace = cleanText.indexOf('{');
        const lastBrace = cleanText.lastIndexOf('}');

        if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
            logger.ai.debug('Attempting substring extraction');
            const jsonString = cleanText.substring(firstBrace, lastBrace + 1);
            try {
                const regexParse = JSON.parse(jsonString);
                return validateAndNormalize(regexParse);
            } catch (e) {
                logger.warn('Substring extraction parse failed:', e);
                // 尝试修复常见的 JSON 错误 (如尾部逗号)
                try {
                    const fixedJson = jsonString.replace(/,\s*}/g, '}').replace(/,\s*]/g, ']');
                    const fixedParse = JSON.parse(fixedJson);
                    return validateAndNormalize(fixedParse);
                } catch (e2) {
                    logger.warn('Fixed JSON parse failed:', e2);
                }
            }
        }

        throw new Error('无法从 AI 响应中提取有效的 JSON');
    } catch (error) {
        logger.ai.error('Final Parse Error:', error);
        logger.ai.error('Problematic Content:', contentText);

        return {
            name: '解析失败',
            shortDescription: 'AI 返回了内容，但无法解析为标准格式。请查看控制台日志。',
            description: contentText,
            features: [],
            specifications: [],
            certifications: [],
        };
    }
}
