import { logger } from '@/lib/logger';
import type { AIModelConfig, AIProductContent } from './types';
import { parseAIResponse } from './parser';

/**
 * OpenAI 兼容格式（支持 DeepSeek、豆包、Groq 等）
 */
export async function callOpenAICompatible(model: AIModelConfig, prompt: string): Promise<AIProductContent> {
    const requestBody = {
        model: model.modelName,
        messages: [
            {
                role: 'user',
                content: prompt
            }
        ],
        temperature: 0.7,
        max_tokens: 2000,
    };

    logger.ai.debug('Request URL:', model.apiEndpoint);
    logger.ai.debug('Request Body:', JSON.stringify(requestBody, null, 2));

    try {
        const response = await fetch(model.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${model.apiKey}`,
            },
            body: JSON.stringify(requestBody),
        });

        logger.ai.debug('Response Status:', response.status, response.statusText);

        const responseText = await response.text();
        logger.ai.debug('Raw Response Body:', responseText);

        if (!response.ok) {
            throw new Error(`${model.name} API 错误 (${response.status}): ${responseText}`);
        }

        let data;
        try {
            data = JSON.parse(responseText);
        } catch (e) {
            throw new Error(`${model.name} 返回的不是有效的 JSON: ${responseText.substring(0, 100)}...`);
        }

        if (!data.choices || !data.choices[0]) {
            logger.ai.error('Invalid Response Structure:', data);
            throw new Error(`${model.name} 返回数据格式错误: 缺少 choices 字段`);
        }

        const contentText = data.choices[0].message?.content || '{}';
        logger.ai.debug('Extracted Content:', contentText);

        return parseAIResponse(contentText);
    } catch (error: unknown) {
        logger.ai.error('Network/API Error:', error);
        throw error;
    }
}

/**
 * Anthropic 格式（Claude）
 */
export async function callAnthropic(model: AIModelConfig, prompt: string): Promise<AIProductContent> {
    logger.ai.debug('Calling Anthropic:', model.apiEndpoint);
    const response = await fetch(model.apiEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': model.apiKey,
            'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
            model: model.modelName,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_tokens: 2000,
        }),
    });

    const responseText = await response.text();
    logger.ai.debug('Anthropic Response:', responseText);

    if (!response.ok) {
        throw new Error(`Claude API 错误 (${response.status}): ${responseText}`);
    }

    const data = JSON.parse(responseText);

    if (!data.content || !data.content[0]) {
        throw new Error('Claude 返回数据格式错误');
    }

    const contentText = data.content[0].text || '{}';
    return parseAIResponse(contentText);
}

/**
 * Google 格式（Gemini）
 */
export async function callGoogle(model: AIModelConfig, prompt: string): Promise<AIProductContent> {
    // Gemini 使用查询参数传递 API Key
    const url = model.apiEndpoint.includes('?')
        ? `${model.apiEndpoint}&key=${model.apiKey}`
        : `${model.apiEndpoint}?key=${model.apiKey}`;

    logger.ai.debug('Calling Google:', url);

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        {
                            text: prompt
                        }
                    ]
                }
            ],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 2000,
            },
        }),
    });

    const responseText = await response.text();
    logger.ai.debug('Google Response:', responseText);

    if (!response.ok) {
        throw new Error(`Gemini API 错误 (${response.status}): ${responseText}`);
    }

    const data = JSON.parse(responseText);

    if (!data.candidates || !data.candidates[0]) {
        throw new Error('Gemini 返回数据格式错误');
    }

    const contentText = data.candidates[0].content?.parts[0]?.text || '{}';
    return parseAIResponse(contentText);
}

/**
 * 测试 AI 模型连接
 */
export async function testAIConnection(model: AIModelConfig): Promise<{
    success: boolean;
    error?: string;
    latency?: number;
}> {
    try {
        const startTime = Date.now();
        const testPrompt = "请回复：测试成功";

        let response;
        switch (model.provider) {
            case 'openai':
            case 'custom':
                response = await fetch(model.apiEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${model.apiKey}`,
                    },
                    body: JSON.stringify({
                        model: model.modelName,
                        messages: [{ role: 'user', content: testPrompt }],
                        max_tokens: 10,
                    }),
                    signal: AbortSignal.timeout(10000),
                });
                break;

            case 'anthropic':
                response = await fetch(model.apiEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-api-key': model.apiKey,
                        'anthropic-version': '2023-06-01',
                    },
                    body: JSON.stringify({
                        model: model.modelName,
                        messages: [{ role: 'user', content: testPrompt }],
                        max_tokens: 10,
                    }),
                    signal: AbortSignal.timeout(10000),
                });
                break;

            case 'google':
                const url = model.apiEndpoint.includes('?')
                    ? `${model.apiEndpoint}&key=${model.apiKey}`
                    : `${model.apiEndpoint}?key=${model.apiKey}`;

                response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: testPrompt }] }],
                        generationConfig: { maxOutputTokens: 10 },
                    }),
                    signal: AbortSignal.timeout(10000),
                });
                break;

            default:
                return { success: false, error: `不支持的 provider: ${model.provider}` };
        }

        const latency = Date.now() - startTime;

        if (!response.ok) {
            const errorText = await response.text();
            return {
                success: false,
                error: `HTTP ${response.status}: ${errorText.substring(0, 100)}`,
            };
        }

        return {
            success: true,
            latency,
        };
    } catch (error: unknown) {
        if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) {
            return { success: false, error: '连接超时（10秒）' };
        }
        return {
            success: false,
            error: error instanceof Error ? error.message : '连接测试失败',
        };
    }
}
