'use server';

import { adminClient } from '@/sanity/lib/adminClient';
import { SettingsUpdateData } from '@/types/settings';
import { revalidatePath } from 'next/cache';
import { requireAuth } from './auth';

const SETTINGS_ID = 'siteSettings'; // This is the _id, not the _type

export async function getSettings() {
    try {
        const settings = await adminClient.fetch(
            `*[_type == "settings" && _id == "${SETTINGS_ID}"][0]`
        );
        return { success: true, data: settings };
    } catch (error) {
        console.error('Failed to fetch settings:', error);
        return { success: false, error: '获取设置失败' };
    }
}

export async function updateSettings(data: SettingsUpdateData) {
    try {
        // Verify authentication
        await requireAuth();

        // Use createOrReplace to ensure the document exists with the specific ID
        const result = await adminClient.createOrReplace({
            _id: SETTINGS_ID,
            _type: 'settings', // Changed back to 'settings' for AI models
            ...data,
        });
        revalidatePath('/admin/settings');
        return { success: true, data: result };
    } catch (error) {
        console.error('Failed to update settings:', error);
        return { success: false, error: 'Failed to update settings' };
    }
}
