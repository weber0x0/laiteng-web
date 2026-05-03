import { defineField, defineType } from 'sanity'
import { Mail } from 'lucide-react'

export const contactSubmission = defineType({
    name: 'contactSubmission',
    title: 'Contact Submission',
    type: 'document',
    icon: Mail,
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'email',
            title: 'Email',
            type: 'string',
            validation: (rule) => rule.required().email(),
        }),
        defineField({
            name: 'company',
            title: 'Company / Organization',
            type: 'string',
        }),
        defineField({
            name: 'phone',
            title: 'Phone',
            type: 'string',
        }),
        defineField({
            name: 'subject',
            title: 'Subject (Type)',
            type: 'string',
        }),
        defineField({
            name: 'message',
            title: 'Message',
            type: 'text',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'status',
            title: 'Status',
            type: 'string',
            options: {
                list: [
                    { title: 'New', value: 'new' },
                    { title: 'Read', value: 'read' },
                    { title: 'Replied', value: 'replied' },
                    { title: 'Archived', value: 'archived' },
                ],
            },
            initialValue: 'new',
        }),
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'subject',
            status: 'status',
        },
        prepare({ title, subtitle, status }) {
            return {
                title: title,
                subtitle: `${status.toUpperCase()} - ${subtitle || 'No Subject'}`,
            }
        },
    },
})
