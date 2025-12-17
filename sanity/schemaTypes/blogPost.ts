import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'blogPost',
    title: 'Blog Post',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: '文章标题',
            type: 'string',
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
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'excerpt',
            title: '摘要',
            type: 'text',
            rows: 3,
            description: '文章摘要，显示在列表页',
            validation: (Rule) => Rule.max(200),
        }),
        defineField({
            name: 'featuredImage',
            title: '封面图片',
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
        defineField({
            name: 'content',
            title: '文章内容 (HTML)',
            type: 'text',
            description: '使用富文本编辑器生成的内容',
        }),
        defineField({
            name: 'category',
            title: '分类',
            type: 'string',
            options: {
                list: [
                    { title: '公司动态', value: 'news' },
                    { title: '行业资讯', value: 'industry' },
                    { title: '技术文章', value: 'technical' },
                    { title: '产品更新', value: 'product' },
                ],
            },
        }),
        defineField({
            name: 'tags',
            title: '标签',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                layout: 'tags',
            },
        }),
        defineField({
            name: 'author',
            title: '作者',
            type: 'string',
        }),
        // SEO 设置
        defineField({
            name: 'seo',
            title: 'SEO 设置',
            type: 'object',
            options: {
                collapsible: true,
                collapsed: false,
            },
            fields: [
                {
                    name: 'metaTitle',
                    title: 'Meta 标题',
                    type: 'string',
                    description: '推荐长度: 50-60 字符。留空则使用文章标题',
                    validation: (Rule) => Rule.max(60).warning('标题过长'),
                },
                {
                    name: 'metaDescription',
                    title: 'Meta 描述',
                    type: 'text',
                    rows: 3,
                    description: '推荐长度: 150-160 字符。留空则使用摘要',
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
                    description: '启用后搜索引擎不会索引此文章',
                    initialValue: false,
                },
            ],
        }),
        defineField({
            name: 'isPublished',
            title: '发布状态',
            type: 'boolean',
            initialValue: false,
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
            publishedAt: 'publishedAt',
        },
        prepare({ title, slug, media, isPublished, publishedAt }) {
            const date = publishedAt ? new Date(publishedAt).toLocaleDateString('zh-CN') : '';
            return {
                title: title,
                subtitle: `${isPublished ? '✓' : '草稿'} ${date} /${slug || '...'}`,
                media: media,
            }
        },
    },
    orderings: [
        {
            title: 'Published Date, New',
            name: 'publishedAtDesc',
            by: [{ field: 'publishedAt', direction: 'desc' }],
        },
        {
            title: 'Published Date, Old',
            name: 'publishedAtAsc',
            by: [{ field: 'publishedAt', direction: 'asc' }],
        },
    ],
})
