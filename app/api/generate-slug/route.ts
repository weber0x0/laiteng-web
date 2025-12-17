import { NextRequest, NextResponse } from 'next/server';
import { generateAIContent } from '@/app/actions/ai';

export async function POST(request: NextRequest) {
    try {
        const { title } = await request.json();

        if (!title || typeof title !== 'string') {
            return NextResponse.json(
                { error: 'Title is required' },
                { status: 400 }
            );
        }

        // 调用已配置的默认 AI 模型
        const prompt = `Translate the following product name to English and convert it to a URL-friendly slug.

Rules:
1. Translate Chinese to English accurately
2. Use lowercase letters only
3. Replace spaces with hyphens
4. Remove special characters except hyphens
5. Keep the slug concise but descriptive (max 5-6 words)
6. If there are measurements (like 6g, 15cm), keep them in the slug
7. Return ONLY the slug, nothing else. No quotes, no explanation.

Product name: "${title}"

Slug:`;

        const result = await generateAIContent(prompt, {
            maxTokens: 100,
            temperature: 0.3, // 低温度以获得更一致的结果
        });

        if (!result.success || !result.content) {
            // Fallback 到简单的本地处理
            const fallbackSlug = title
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .replace(/^-|-$/g, '')
                .trim();
            return NextResponse.json({
                slug: fallbackSlug || 'product',
                fallback: true,
                message: result.error || '使用本地生成'
            });
        }

        // 清理 AI 返回的 slug（去除可能的引号和空格）
        const slug = result.content
            .trim()
            .toLowerCase()
            .replace(/['"]/g, '')
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');

        return NextResponse.json({ slug });
    } catch (error) {
        console.error('Error generating slug:', error);
        return NextResponse.json(
            { error: 'Failed to generate slug' },
            { status: 500 }
        );
    }
}
