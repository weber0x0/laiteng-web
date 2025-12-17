import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'page',
    title: 'Page',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: '页面标题',
            type: 'string',
            description: '页面的主标题，将显示为 H1',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'URL 路径',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
                slugify: (input: string) => {
                    return input
                        .toLowerCase()
                        .replace(/[^a-z0-9\s-]/g, '')
                        .replace(/\s+/g, '-')
                        .replace(/-+/g, '-')
                        .replace(/^-+|-+$/g, '');
                },
            },
            validation: (Rule) => Rule.required().custom((slug: any) => {
                if (!slug?.current) return true;
                const validSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
                return validSlugPattern.test(slug.current)
                    ? true
                    : 'URL 路径只能包含小写字母、数字和连字符';
            }),
        }),
        defineField({
            name: 'pageType',
            title: '页面类型',
            type: 'string',
            options: {
                list: [
                    { title: '关于我们', value: 'about' },
                    { title: '联系我们', value: 'contact' },
                    { title: '隐私政策', value: 'privacy' },
                    { title: '服务条款', value: 'terms' },
                    { title: '自定义页面', value: 'custom' },
                ],
                layout: 'radio',
            },
            initialValue: 'custom',
        }),
        defineField({
            name: 'content',
            title: '页面内容 (HTML)',
            type: 'text',
            description: '使用富文本编辑器生成的内容',
        }),
        defineField({
            name: 'featuredImage',
            title: '特色图片',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                {
                    name: 'alt',
                    type: 'string',
                    title: 'Alt Text',
                    description: 'SEO 和无障碍访问所需',
                },
            ],
        }),
        // SEO 设置
        defineField({
            name: 'seo',
            title: 'SEO 设置',
            type: 'object',
            description: '搜索引擎优化设置',
            options: {
                collapsible: true,
                collapsed: false,
            },
            fields: [
                {
                    name: 'metaTitle',
                    title: 'Meta 标题',
                    type: 'string',
                    description: '推荐长度: 50-60 字符。留空则使用页面标题',
                    validation: (Rule) => Rule.max(60).warning('标题过长'),
                },
                {
                    name: 'metaDescription',
                    title: 'Meta 描述',
                    type: 'text',
                    rows: 3,
                    description: '推荐长度: 150-160 字符',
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
                {
                    name: 'noIndex',
                    title: '禁止索引',
                    type: 'boolean',
                    description: '启用后搜索引擎不会索引此页面',
                    initialValue: false,
                },
            ],
        }),
        defineField({
            name: 'isPublished',
            title: '发布状态',
            type: 'boolean',
            initialValue: true,
        }),
        defineField({
            name: 'publishedAt',
            title: '发布时间',
            type: 'datetime',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            slug: 'slug.current',
            media: 'featuredImage',
            isPublished: 'isPublished',
        },
        prepare({ title, slug, media, isPublished }) {
            return {
                title: title,
                subtitle: `/${slug || '...'} ${isPublished ? '✓' : '(草稿)'}`,
                media: media,
            }
        },
    },
})
