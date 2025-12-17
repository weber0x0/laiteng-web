import { useState } from 'react';
import { App } from 'antd';
import { generateProductContent } from '@/app/actions/ai';
import { logger } from '@/lib/logger';

interface AIResultData {
    formData: {
        shortDescription?: string;
        features?: string[];
        certifications?: string[];
        specifications?: unknown[];
    };
    description?: string;
}

interface UseAIGeneratorProps {
    onSuccess: (data: AIResultData) => void;
}

export function useAIGenerator({ onSuccess }: UseAIGeneratorProps) {
    const { message } = App.useApp();
    const [loading, setLoading] = useState(false);

    const generateContent = async (productName: string, modelId?: string) => {
        if (!productName) {
            message.error('请先输入产品名称');
            return;
        }

        try {
            setLoading(true);
            logger.ai.debug('Starting generation for:', productName);
            message.loading({ content: 'AI 正在生成内容...', key: 'ai', duration: 0 });

            const result = await generateProductContent(productName, modelId);

            if (result.success && result.data) {
                logger.ai.success('Success! Data:', result.data);

                // Format data for form
                const formData = {
                    shortDescription: result.data.shortDescription,
                    features: result.data.features,
                    certifications: result.data.certifications,
                    specifications: result.data.specifications || [],
                };

                onSuccess({
                    formData,
                    description: result.data.description
                });

                message.success({ content: 'AI 生成成功！', key: 'ai' });
            } else {
                logger.ai.error('Failed:', result.error);
                message.error({ content: result.error || 'AI 生成失败', key: 'ai' });
            }
        } catch (error: unknown) {
            logger.ai.error('Exception:', error);
            const errorMessage = error instanceof Error ? error.message : 'AI 生成失败';
            message.error({ content: errorMessage, key: 'ai' });
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        generateContent
    };
}
