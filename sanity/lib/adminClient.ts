import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId, useCdn } from '../env';

// Check for token in development
if (process.env.NODE_ENV === 'development' && !process.env.SANITY_API_TOKEN) {
    console.warn('⚠️  SANITY_API_TOKEN environment variable is not set. Admin write operations may fail.');
}

export const adminClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn, // Usually false for admin to get latest data
    token: process.env.SANITY_API_TOKEN,
});
