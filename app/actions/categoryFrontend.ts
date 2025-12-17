'use server';

import { client } from '@/sanity/lib/client';
import { ProductImage } from '@/types/product';

export interface CategoryWithImage {
    _id: string;
    title: string;
    enName?: string;
    slug: { current: string };
    description?: string;
    image?: ProductImage;
    order?: number;
}

export async function getCategoriesForFrontend() {
    try {
        const categories = await client.fetch<CategoryWithImage[]>(
            `*[_type == "category"] | order(order asc, title asc) {
                _id,
                title,
                enName,
                slug,
                description,
                image,
                order
            }`,
            {},
            { next: { revalidate: 300 } } // Cache for 5 minutes
        );
        return { success: true, data: categories };
    } catch (error) {
        console.error('Failed to fetch categories:', error);
        return { success: false, error: 'Failed to fetch categories' };
    }
}
