import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'homepage',
    title: 'Homepage Content',
    type: 'document',
    fields: [
        defineField({
            name: 'hero',
            title: 'Hero Section',
            type: 'object',
            fields: [
                defineField({ name: 'title', title: 'Main Title', type: 'string' }),
                defineField({ name: 'subtitle', title: 'Subtitle', type: 'text' }),
                defineField({ name: 'ctaText', title: 'Button Text', type: 'string', initialValue: 'View Clinical Data' }),
                defineField({ name: 'ctaLink', title: 'Button Link', type: 'string', initialValue: '/clinical-data' }),
                defineField({ 
                    name: 'backgroundImage', 
                    title: 'Background Image', 
                    type: 'image',
                    description: 'Hero section background image (recommended size: 1920x1080)',
                    options: {
                        accept: 'image/*'
                    }
                }),
            ],
        }),
        defineField({
            name: 'missions',
            title: 'Mission Cards',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    defineField({ name: 'title', type: 'string' }),
                    defineField({ name: 'description', type: 'text' }),
                    defineField({ name: 'link', type: 'string' }),
                    defineField({ name: 'iconName', type: 'string', description: 'Name of the Lucide icon (e.g., Shield, Ambulance)' }),
                ]
            }]
        }),
        defineField({
            name: 'clinicalEvidence',
            title: 'Clinical Evidence Section',
            type: 'object',
            fields: [
                defineField({ name: 'title', type: 'string', initialValue: 'Scientifically Proven.' }),
                defineField({
                    name: 'stats',
                    title: 'Key Stats',
                    type: 'array',
                    of: [{
                        type: 'object',
                        fields: [
                            defineField({ name: 'value', type: 'string' }),
                            defineField({ name: 'label', type: 'string' }),
                            defineField({ name: 'description', type: 'text' })
                        ]
                    }]
                })
            ]
        }),
        defineField({
            name: 'infoHub',
            title: 'Info Hub (FAQ & News)',
            type: 'object',
            fields: [
                defineField({
                    name: 'faqs', title: 'FAQs', type: 'array', of: [{
                        type: 'object',
                        fields: [
                            defineField({ name: 'question', type: 'string' }),
                            defineField({ name: 'answer', type: 'text' }),
                        ]
                    }]
                }),
                defineField({
                    name: 'newsHighlights',
                    title: 'News Highlights',
                    type: 'array',
                    of: [{
                        type: 'object',
                        fields: [
                            defineField({ name: 'title', type: 'string' }),
                            defineField({ name: 'date', type: 'date' }),
                            defineField({ name: 'summary', type: 'text' }),
                        ]
                    }]
                })
            ]
        })
    ],
})
