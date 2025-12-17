import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Site Title',
            type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'Site Description',
            type: 'text',
        }),
        defineField({
            name: 'keywords',
            title: 'Global Keywords',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                layout: 'tags'
            }
        }),
        defineField({
            name: 'ogImage',
            title: 'Default Social Share Image',
            type: 'image',
            options: {
                hotspot: true
            }
        }),
        defineField({
            name: 'contactEmail',
            title: 'Contact Email',
            type: 'string',
        }),
        defineField({
            name: 'contactPhone',
            title: 'Contact Phone',
            type: 'string',
        }),
        defineField({
            name: 'address',
            title: 'Physical Address',
            type: 'text',
        }),
        defineField({
            name: 'socialLinks',
            title: 'Social Media Links',
            type: 'object',
            fields: [
                defineField({ name: 'twitter', title: 'Twitter / X', type: 'url' }),
                defineField({ name: 'facebook', title: 'Facebook', type: 'url' }),
                defineField({ name: 'linkedin', title: 'LinkedIn', type: 'url' }),
                defineField({ name: 'instagram', title: 'Instagram', type: 'url' }),
                defineField({ name: 'youtube', title: 'YouTube', type: 'url' }),
            ]
        }),
        defineField({
            name: 'googleAnalyticsId',
            title: 'Google Analytics ID (G-XXXXXXXXXX)',
            type: 'string',
        }),
        defineField({
            name: 'googleTagManagerId',
            title: 'Google Tag Manager ID (GTM-XXXXXXX)',
            type: 'string',
        }),
        defineField({
            name: 'googleSiteVerification',
            title: 'Google Search Console Verification Code',
            description: 'The content value from the HTML meta tag',
            type: 'string',
        }),
        defineField({
            name: 'robotsTxtMode',
            title: 'Robots.txt Mode',
            type: 'string',
            options: {
                list: [
                    { title: 'Default (Allow All)', value: 'default' },
                    { title: 'Custom', value: 'custom' }
                ],
                layout: 'radio'
            },
            initialValue: 'default'
        }),
        defineField({
            name: 'customRobotsTxt',
            title: 'Custom Robots.txt Content',
            type: 'text',
            hidden: ({ document }) => document?.robotsTxtMode !== 'custom'
        }),
        defineField({
            name: 'enableNoIndex',
            title: 'Discourage search engines from indexing this site (noindex)',
            type: 'boolean',
            initialValue: false
        })
    ],
})
