import { logger } from '@/lib/logger';

// 辅助函数：验证并标准化数据
function validateAndNormalize(parsed: any) {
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
    let features = getVal(['features', 'productFeatures', 'key_features', 'highlights']) || [];
    if (typeof features === 'string') {
        features = features.split(/[\n;]/).map((f: string) => f.trim()).filter((f: string) => f.length > 0);
    } else if (!Array.isArray(features)) {
        features = [];
    }

    // 4. 处理 Specifications (支持数组或对象)
    let specifications = getVal(['specifications', 'specs', 'parameters', 'props']) || [];
    if (!Array.isArray(specifications) && typeof specifications === 'object' && specifications !== null) {
        specifications = Object.entries(specifications).map(([key, value]) => ({
            label: key,
            value: String(value)
        }));
    } else if (Array.isArray(specifications)) {
        specifications = specifications.map((item: any) => {
            if (item.label && item.value) return item;
            const label = item.name || item.key || item.label || '规格';
            const value = item.content || item.val || item.value || '';
            return { label: String(label), value: String(value) };
        });
    } else {
        specifications = [];
    }

    // 5. 处理 Certifications (支持数组或字符串)
    let certifications = getVal(['certifications', 'certs', 'standards']) || [];
    if (typeof certifications === 'string') {
        certifications = certifications.split(/[\n,;]/).map((c: string) => c.trim()).filter((c: string) => c.length > 0);
    } else if (!Array.isArray(certifications)) {
        certifications = [];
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
export function parseAIResponse(contentText: string) {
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
