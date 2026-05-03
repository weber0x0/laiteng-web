'use server';

import { z } from 'zod';
import { client } from '@/sanity/lib/client';

// Define the token-enabled write client
// We must use a separate client with a write token for server actions
import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from '@/sanity/env';

const writeClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token: process.env.SANITY_API_TOKEN, // Ensure this exists in .env.local
});

const formSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    company: z.string().optional(),
    country: z.string().min(1, 'Country is required'),
    message: z.string().optional(),
    inquiryType: z.string().optional(),
    purchaserType: z.string().optional(),
});

export type ContactState = {
    success?: boolean;
    error?: string;
    fieldErrors?: Record<string, string[]>;
};

export async function submitContactForm(prevState: ContactState, formData: FormData) {
    // 1. Extract and Validate
    const rawData = {
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        company: formData.get('company') as string,
        country: formData.get('country') as string,
        message: formData.get('message') as string,
        inquiryType: formData.get('inquiryType') as string,
        purchaserType: formData.get('purchaserType') as string,
    };

    const validatedFields = formSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            error: 'Validation failed',
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }

    // 2. Submit to Sanity
    try {
        const { name, email, company, country, message, inquiryType, purchaserType } = validatedFields.data;

        // Construct the full message (matching old API logic)
        const fullMessageLines = [
            `Country/Region: ${country}`,
            inquiryType ? `Interests: ${inquiryType}` : '',
            purchaserType ? `Role: ${purchaserType}` : '',
            '',
            message || '(No additional message provided)'
        ].filter(Boolean).join('\n');

        await writeClient.create({
            _type: 'contactSubmission',
            name,
            email,
            company: company || 'Not specified',
            phone: '', // Not in form yet
            subject: `Inquiry from ${name} (${purchaserType || 'Web'})`,
            message: fullMessageLines,
            status: 'new'
        });

        // Optional: Send Email Notification (Re-use existing email logic if needed)
        // For now, we just save to DB for Admin Dashboard

        return { success: true };

    } catch (err) {
        console.error('Contact Submission Error:', error);
        return {
            success: false,
            error: 'Failed to submit inquiry. Please try again later.'
        };
    }
}
