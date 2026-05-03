import { defineArrayMember, defineField, defineType } from 'sanity'
import { Activity } from 'lucide-react'

export const clinicalPage = defineType({
    name: 'clinicalPage',
    title: 'Clinical Data Page',
    type: 'document',
    icon: Activity,
    fields: [
        defineField({
            name: 'title',
            title: 'Page Title',
            type: 'string',
            initialValue: 'Clinical Data & Evidence',
        }),

        // 1. Hero Section
        defineField({
            name: 'hero',
            title: 'Hero Section',
            type: 'object',
            fields: [
                defineField({ name: 'badge', title: 'Badge Text', type: 'string', initialValue: 'Evidence-Based Solutions' }),
                defineField({ name: 'title', title: 'Main Title', type: 'string', initialValue: 'Clinical Data You Can Trust' }),
                defineField({ name: 'subtitle', title: 'Subtitle', type: 'text', rows: 3 }),
            ]
        }),

        // 2. Key Metrics
        defineField({
            name: 'keyMetrics',
            title: 'Key Metrics',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'metric',
                    fields: [
                        defineField({ name: 'value', title: 'Value', type: 'string', description: 'e.g. <60s' }),
                        defineField({ name: 'label', title: 'Label', type: 'string', description: 'e.g. Average Hemostasis Time' }),
                        defineField({ name: 'description', title: 'Description', type: 'string' }),
                        defineField({ name: 'color', title: 'Color Hex/Var', type: 'string', initialValue: 'var(--color-primary)' }),
                        defineField({
                            name: 'icon',
                            title: 'Icon Name',
                            type: 'string',
                            options: {
                                list: [
                                    { title: 'Clock', value: 'Clock' },
                                    { title: 'TrendingUp', value: 'TrendingUp' },
                                    { title: 'Globe', value: 'Globe' },
                                    { title: 'Activity', value: 'Activity' },
                                ]
                            }
                        }),
                    ]
                })
            ]
        }),

        // 3. Publications
        defineField({
            name: 'publications',
            title: 'Research Publications',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'publication',
                    fields: [
                        defineField({ name: 'title', title: 'Study Title', type: 'string' }),
                        defineField({ name: 'journal', title: 'Journal Name', type: 'string' }),
                        defineField({ name: 'year', title: 'Year', type: 'string' }),
                        defineField({ name: 'finding', title: 'Key Finding', type: 'text', rows: 2 }),
                        defineField({ name: 'link', title: 'Link (Optional)', type: 'url' }),
                    ]
                })
            ]
        }),

        // 4. Certifications
        defineField({
            name: 'certifications',
            title: 'Certifications',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'certification',
                    fields: [
                        defineField({ name: 'name', title: 'Name', type: 'string' }),
                        defineField({ name: 'description', title: 'Description', type: 'string' }),
                    ]
                })
            ]
        }),
    ],
    preview: {
        select: {
            title: 'title',
        },
        prepare({ title }) {
            return {
                title: title || 'Clinical Page',
                subtitle: 'Singleton Page Configuration'
            }
        }
    }
})
