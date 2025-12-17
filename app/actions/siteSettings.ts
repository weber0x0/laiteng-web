'use server';

import { adminClient } from '@/sanity/lib/adminClient';
import { revalidatePath } from 'next/cache';

export async function getSiteSettings() {
    try {
        const settings = await adminClient.fetch(
            `*[_type == "siteSettings"][0]`,
            {},
            { next: { revalidate: 3600 } }
        );
        return { success: true, data: settings };
    } catch (error) {
        console.error('Failed to fetch site settings:', error);
        return { success: false, error: 'Failed to fetch site settings' };
    }
}

import { SettingsData } from '@/types/settings';

export async function updateSiteSettings(data: SettingsData) {
    try {
        // Check if settings document exists
        const existing = await adminClient.fetch(`*[_type == "siteSettings"][0]._id`);

        let result;
        if (existing) {
            result = await adminClient.patch(existing).set(data).commit();
        } else {
            result = await adminClient.create({
                _type: 'siteSettings',
                ...data
            });
        }

        revalidatePath('/');
        revalidatePath('/admin/settings/seo');
        return { success: true, data: result };
    } catch (error) {
        console.error('Failed to update site settings:', error);
        return { success: false, error: 'Failed to update site settings' };
    }
}
