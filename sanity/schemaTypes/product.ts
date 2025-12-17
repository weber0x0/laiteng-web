import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'product',
    title: 'Product',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
                slugify: (input: string) => {
                    // Convert Chinese/Unicode to pinyin or remove, keep only a-z, 0-9, hyphen
                    return input
                        .toLowerCase()
                        .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric except space and hyphen
                        .replace(/\s+/g, '-') // Convert spaces to hyphens
                        .replace(/-+/g, '-') // Replace multiple hyphens with single
                        .replace(/^-+|-+$/g, ''); // Trim hyphens from start/end
                },
            },
            validation: (Rule) => Rule.required().custom((slug: any) => {
                if (!slug?.current) return true;
                const validSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
                return validSlugPattern.test(slug.current)
                    ? true
                    : 'Slug must contain only lowercase letters, numbers, and hyphens (no Chinese characters)';
            }),
        }),
        defineField({
            name: 'sku',
            title: 'SKU',
            type: 'string',
        }),
        defineField({
            name: 'mainImage',
            title: 'Main image',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                {
                    name: 'alt',
                    type: 'string',
                    title: 'Alternative Text',
                    description: 'Important for SEO and accessibility.',
                }
            ]
        }),
        defineField({
            name: 'images',
            title: 'Product Gallery',
            type: 'array',
            of: [
                {
                    type: 'image',
                    options: {
                        hotspot: true,
                    },
                    fields: [
                        {
                            name: 'alt',
                            type: 'string',
                            title: 'Alternative Text',
                        }
                    ]
                }
            ],
            options: {
                layout: 'grid',
            }
        }),
        defineField({
            name: 'categories',
            title: 'Categories',
            type: 'array',
            of: [{ type: 'reference', to: { type: 'category' } }],
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
        }),
        defineField({
            name: 'features',
            title: 'Features',
            type: 'array',
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'specifications',
            title: 'Specifications',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'label', type: 'string', title: 'Label' },
                        { name: 'value', type: 'string', title: 'Value' },
                    ]
                }
            ]
        }),
        defineField({
            name: 'certifications',
            title: '认证标准',
            type: 'array',
            of: [{ type: 'string' }],
            description: '例如: CE, FDA, TCCC等',
        }),
        // 首页展示设置
        defineField({
            name: 'badges',
            title: '首页徽章',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                list: [
                    { title: '新品 NEW', value: 'new' },
                    { title: '热销 BESTSELLER', value: 'bestseller' },
                    { title: '推荐', value: 'recommended' },
                ],
            },
            description: '选择要在首页产品卡片上显示的徽章',
        }),
        defineField({
            name: 'sortOrder',
            title: '排序权重',
            type: 'number',
            initialValue: 0,
            description: '数值越大越靠前显示 (用于首页和列表页)',
            validation: (Rule) => Rule.integer().min(0),
        }),
        defineField({
            name: 'isFeatured',
            title: '首页推荐',
            type: 'boolean',
            initialValue: false,
            description: '开启后将在首页"精选产品"展示',
        }),
        // SEO 优化字段组
        defineField({
            name: 'seo',
            title: 'SEO 优化',
            type: 'object',
            options: {
                collapsible: true,
                collapsed: true,
            },
            fields: [
                {
                    name: 'englishSlug',
                    title: '英文 URL (SEO)',
                    type: 'string',
                    description: '自动从中文标题翻译，可手动修改。示例：Kaolin_Hemostatic_Gauze_3.7m.html',
                    validation: Rule => Rule.custom((value: any) => {
                        if (!value) return true;
                        const validPattern = /^[A-Za-z0-9_]+\.html$/;
                        return validPattern.test(value)
                            ? true
                            : '英文 URL 必须只包含字母、数字、下划线，并以 .html 结尾';
                    }),
                },
                {
                    name: 'seoTitle',
                    title: 'SEO 标题',
                    type: 'string',
                    description: '自动生成，可手动修改。推荐长度 50-60 字符',
                    validation: Rule => Rule.max(60),
                },
                {
                    name: 'seoDescription',
                    title: 'SEO 描述',
                    type: 'text',
                    rows: 3,
                    description: '自动生成，可手动修改。推荐长度 150-160 字符',
                    validation: Rule => Rule.max(160),
                },
                {
                    name: 'seoKeywords',
                    title: 'SEO 关键词',
                    type: 'array',
                    of: [{ type: 'string' }],
                    description: '自动生成，可手动修改',
                    options: {
                        layout: 'tags',
                    },
                },
            ],
        }),
    ],
})
