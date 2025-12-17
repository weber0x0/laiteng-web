import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'category',
    title: 'Category',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'enName',
            title: 'English Name',
            type: 'string',
            description: 'English name for the category (e.g., "Hemorrhage Control")',
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
        }),
        defineField({
            name: 'image',
            title: 'Category Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'englishSlug',
            title: '英文 URL (SEO)',
            type: 'string',
            description: '自动从中文名称翻译，可手动修改。示例：Hemostatic_Control',
            validation: (Rule) => Rule.custom((value: any) => {
                if (!value) return true;
                const validPattern = /^[A-Za-z0-9_]+$/;
                return validPattern.test(value)
                    ? true
                    : '英文 URL 必须只包含字母、数字、下划线';
            }),
        }),
        defineField({
            name: 'order',
            title: 'Display Order',
            type: 'number',
            description: 'Used to sort categories on the homepage',
            validation: (Rule) => Rule.integer().min(0),
        }),

        // SEO 设置
        defineField({
            name: 'seo',
            title: 'SEO 设置',
            type: 'object',
            description: 'Search Engine Optimization for category page',
            options: {
                collapsible: true,
                collapsed: true,
            },
            fields: [
                {
                    name: 'metaTitle',
                    title: 'Meta 标题',
                    type: 'string',
                    description: '推荐长度: 50-60 字符。留空则使用分类名称',
                    validation: (Rule) => Rule.max(60).warning('标题过长'),
                },
                {
                    name: 'metaDescription',
                    title: 'Meta 描述',
                    type: 'text',
                    rows: 3,
                    description: '推荐长度: 150-160 字符。留空则使用分类描述',
                    validation: (Rule) => Rule.max(160).warning('描述过长'),
                },
                {
                    name: 'keywords',
                    title: '关键词',
                    type: 'array',
                    of: [{ type: 'string' }],
                    description: '建议 3-5 个关键词',
                    options: {
                        layout: 'tags',
                    },
                },
                {
                    name: 'ogImage',
                    title: 'Social Share 图片',
                    type: 'image',
                    description: '社交媒体分享时显示的图片 (推荐 1200x630)',
                },
                {
                    name: 'canonicalUrl',
                    title: 'Canonical URL',
                    type: 'url',
                    description: '规范链接（通常留空）',
                },
            ],
        }),
    ],
    orderings: [
        {
            title: 'Display Order',
            name: 'orderAsc',
            by: [
                { field: 'order', direction: 'asc' },
                { field: 'title', direction: 'asc' },
            ],
        },
    ],
})
