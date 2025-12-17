'use server';

import { adminClient } from '@/sanity/lib/adminClient';

interface RecentProduct {
    _id: string;
    title: string;
    slug: { current: string };
    sku?: string;
    categories?: string[];
    _createdAt: string;
}

export async function getDashboardStats() {
    try {
        const [productsCount, categoriesCount, recentProducts] = await Promise.all([
            adminClient.fetch<number>(`count(*[_type == "product"])`),
            adminClient.fetch<number>(`count(*[_type == "category"])`),
            adminClient.fetch<RecentProduct[]>(`
        *[_type == "product"] | order(_createdAt desc)[0...5] {
          _id,
          title,
          slug,
          sku,
          "categories": categories[]->title,
          _createdAt
        }
      `),
        ]);

        return {
            success: true,
            data: {
                totalProducts: productsCount,
                totalCategories: categoriesCount,
                recentProducts,
            },
        };
    } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
        return { success: false, error: 'Failed to fetch dashboard stats' };
    }
}
