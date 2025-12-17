'use server';

import { getSettings } from '../settings';
import { logger } from '@/lib/logger';
import type { AIModelConfig, AIProductContent } from './types';
import { callOpenAICompatible, callAnthropic, callGoogle, testAIConnection as testConnection } from './providers';

// Re-export types
// Re-export types
export type { AIModelConfig, AIProductContent } from './types';

/**
 * 测试 AI 模型连接
 * Wrapper for the provider test function to ensure it's treated as a server action
 */
export async function testAIConnection(model: AIModelConfig) {
    return testConnection(model);
}

/**
 * 内置默认提示词（备用）
 */
function getBuiltInPrompt(): string {
    return `你是一位专业的战术医疗产品内容生成专家。请根据产品名称生成完整的产品信息。

产品名称：{productName}

【重要】请严格按照以下JSON格式返回，不要添加任何解释文字：

{
  "name": "产品全称",
  "shortDescription": "50-100字的简短描述，用于SEO和列表展示",
  "description": "<p>200-300字的HTML格式详细描述</p>",
  "features": ["特点1", "特点2", "特点3", "特点4", "特点5"],
  "specifications": [
    {"label": "规格名称1", "value": "规格值1"},
    {"label": "规格名称2", "value": "规格值2"}
  ],
  "certifications": ["CE", "FDA", "TCCC"]
}

请生成该产品的真实、专业的内容。只返回JSON对象，不要任何其他文字。`;
}

/**
 * 获取 AI 模型配置
 */
async function getAIModel(modelId?: string): Promise<{
    success: boolean;
    model?: AIModelConfig;
    prompt?: string;
    error?: string;
}> {
    try {
        const settingsResult = await getSettings();
        if (!settingsResult.success || !settingsResult.data) {
            return { success: false, error: '无法获取系统设置，请先配置 AI 模型' };
        }

        const { aiModels, defaultPrompt } = settingsResult.data;

        if (!aiModels || aiModels.length === 0) {
            return { success: false, error: '未配置任何 AI 模型，请先在设置中添加模型' };
        }

        let selectedModel: AIModelConfig | undefined;

        if (modelId) {
            selectedModel = aiModels.find((m: AIModelConfig) => m._key === modelId && m.enabled);
            if (!selectedModel) {
                return { success: false, error: '指定的模型不存在或已禁用' };
            }
        } else {
            selectedModel = aiModels.find((m: AIModelConfig) => m.isDefault && m.enabled);
            if (!selectedModel) {
                selectedModel = aiModels.find((m: AIModelConfig) => m.enabled);
            }
            if (!selectedModel) {
                return { success: false, error: '没有可用的 AI 模型，请启用至少一个模型' };
            }
        }

        return {
            success: true,
            model: selectedModel,
            prompt: defaultPrompt || getBuiltInPrompt()
        };
    } catch (error) {
        return { success: false, error: '获取模型配置失败' };
    }
}

/**
 * 通用 AI 内容生成函数
 */
export async function generateAIContent(
    prompt: string,
    options?: {
        maxTokens?: number;
        temperature?: number;
        modelId?: string;
    }
): Promise<{ success: boolean; content?: string; error?: string }> {
    try {
        const modelResult = await getAIModel(options?.modelId);
        if (!modelResult.success || !modelResult.model) {
            return { success: false, error: modelResult.error || '无法获取 AI 模型配置' };
        }

        const model = modelResult.model;
        let content: string;
        const maxTokens = options?.maxTokens || 2000;
        const temperature = options?.temperature || 0.7;

        const createBody = (messages: Array<{ role: string; content: string }>) => {
            if (model.provider === 'anthropic') {
                return {
                    model: model.modelName,
                    messages,
                    max_tokens: maxTokens,
                };
            }
            if (model.provider === 'google') {
                return {
                    contents: [{ parts: [{ text: messages[0].content }] }],
                    generationConfig: { maxOutputTokens: maxTokens, temperature },
                };
            }
            return {
                model: model.modelName,
                messages,
                temperature,
                max_tokens: maxTokens,
            };
        };

        const messages = [{ role: 'user', content: prompt }];
        const requestBody = createBody(messages);

        let response;
        if (model.provider === 'google') {
            const url = model.apiEndpoint.includes('?')
                ? `${model.apiEndpoint}&key=${model.apiKey}`
                : `${model.apiEndpoint}?key=${model.apiKey}`;
            response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody),
            });
        } else {
            const headers: Record<string, string> = {
                'Content-Type': 'application/json',
            };
            if (model.provider === 'openai' || model.provider === 'custom') {
                headers['Authorization'] = `Bearer ${model.apiKey}`;
            } else if (model.provider === 'anthropic') {
                headers['x-api-key'] = model.apiKey;
                headers['anthropic-version'] = '2023-06-01';
            }

            response = await fetch(model.apiEndpoint, {
                method: 'POST',
                headers,
                body: JSON.stringify(requestBody),
            });
        }

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API Error (${response.status}): ${errorText}`);
        }

        const responseText = await response.text();
        const data = JSON.parse(responseText);

        if (model.provider === 'anthropic') {
            content = data.content?.[0]?.text || '';
        } else if (model.provider === 'google') {
            content = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        } else {
            content = data.choices?.[0]?.message?.content || '';
        }

        return { success: true, content };

    } catch (error: unknown) {
        logger.ai.error('generateAIContent error:', error);
        const errorMessage = error instanceof Error ? error.message : '生成失败';
        return { success: false, error: errorMessage };
    }
}

/**
 * 主函数：生成产品内容
 */
export async function generateProductContent(
    productName: string,
    modelId?: string
): Promise<{ success: boolean; data?: AIProductContent; error?: string }> {
    try {
        logger.ai.debug('Starting generateProductContent for:', productName);

        const modelResult = await getAIModel(modelId);
        logger.ai.debug('Model result:', { success: modelResult.success, hasModel: !!modelResult.model });

        if (!modelResult.success || !modelResult.model) {
            logger.ai.error('Failed to get model:', modelResult.error);
            return { success: false, error: modelResult.error || '无法获取 AI 模型配置' };
        }

        const model = modelResult.model;
        const prompt = modelResult.prompt || getBuiltInPrompt();

        logger.ai.debug('Using model:', model.name, 'Provider:', model.provider);

        const fullPrompt = prompt.replace('{productName}', productName);
        logger.ai.debug('Full prompt length:', fullPrompt.length);

        let content: AIProductContent;

        logger.ai.debug('Calling provider:', model.provider);
        switch (model.provider) {
            case 'openai':
                content = await callOpenAICompatible(model, fullPrompt);
                break;
            case 'anthropic':
                content = await callAnthropic(model, fullPrompt);
                break;
            case 'google':
                content = await callGoogle(model, fullPrompt);
                break;
            case 'custom':
                content = await callOpenAICompatible(model, fullPrompt);
                break;
            default:
                return { success: false, error: `不支持的 provider 类型: ${model.provider}` };
        }

        logger.ai.success('Content generated successfully:', {
            hasName: !!content.name,
            hasDescription: !!content.description,
            featuresCount: content.features.length
        });

        return { success: true, data: content };
    } catch (error: unknown) {
        logger.ai.error('Generation error:', error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        const errorStack = error instanceof Error ? error.stack : undefined;
        logger.ai.error('Error stack:', errorStack);
        return {
            success: false,
            error: errorMessage || 'AI 生成失败，请检查 API 配置和网络连接'
        };
    }
}

/**
 * 获取所有可用的 AI 模型列表
 */
export async function getAIModels(): Promise<{
    success: boolean;
    models?: AIModelConfig[];
    error?: string;
}> {
    try {
        const settingsResult = await getSettings();
        if (!settingsResult.success || !settingsResult.data) {
            return { success: false, error: '无法获取系统设置' };
        }

        const { aiModels } = settingsResult.data;
        const enabledModels = (aiModels || []).filter((m: AIModelConfig) => m.enabled);

        return { success: true, models: enabledModels };
    } catch (error) {
        return { success: false, error: '获取模型列表失败' };
    }
}
