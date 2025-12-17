'use server';

import { adminClient } from '@/sanity/lib/adminClient';
import { revalidatePath } from 'next/cache';

import { z } from 'zod';

const CategorySeoSchema = z.object({
    metaTitle: z.string().max(60).optional(),
    metaDescription: z.string().max(160).optional(),
    keywords: z.array(z.string()).optional(),
    canonicalUrl: z.string().url().optional().or(z.literal('')),
}).optional();

const CategorySchema = z.object({
    title: z.string().min(1, 'Category title is required'),
    slug: z.object({
        _type: z.literal('slug'),
        current: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
    }),
    description: z.string().optional(),
    seo: CategorySeoSchema,
});

const CategoryUpdateSchema = CategorySchema.partial();

// 从 Zod schema 推断类型
type CategoryData = z.infer<typeof CategorySchema>;
type CategoryUpdates = z.infer<typeof CategoryUpdateSchema>;

export async function getCategories() {
    try {
        const categories = await adminClient.fetch(`
            *[_type == "category"] | order(order asc, title asc) {
                _id,
                title,
                slug,
                description,
                order,
                seo {
                    metaTitle,
                    metaDescription,
                    keywords
                },
                "productCount": count(*[_type == "product" && references(^._id)])
            }
        `, {}, { next: { revalidate: 300 } }); // Cache admin list for 5 min
        return { success: true, data: categories };
    } catch (error) {
        console.error('Failed to fetch categories:', error);
        return { success: false, error: 'Failed to fetch categories' };
    }
}

/**
 * Get category by slug with full SEO data (for frontend)
 */
export async function getCategoryBySlug(slug: string) {
    try {
        const category = await adminClient.fetch(`
            *[_type == "category" && slug.current == $slug][0] {
                _id,
                title,
                enName,
                slug,
                description,
                image { asset-> },
                seo {
                    metaTitle,
                    metaDescription,
                    keywords,
                    ogImage { asset-> },
                    canonicalUrl
                }
            }
        `, { slug });

        if (!category) {
            return { success: false, error: 'Category not found' };
        }

        return { success: true, data: category };
    } catch (error) {
        console.error('Failed to fetch category by slug:', error);
        return { success: false, error: 'Failed to fetch category' };
    }
}

export async function createCategory(data: CategoryData) {
    try {
        const validatedData = CategorySchema.parse(data);

        const result = await adminClient.create({
            _type: 'category',
            ...validatedData,
        });
        revalidatePath('/admin/categories');
        revalidatePath('/solutions');
        return { success: true, data: result };
    } catch (error: unknown) {
        console.error('Failed to create category:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message };
        }
        return { success: false, error: 'Failed to create category' };
    }
}

export async function updateCategory(id: string, updates: CategoryUpdates) {
    try {
        const validatedUpdates = CategoryUpdateSchema.parse(updates);

        const result = await adminClient.patch(id).set(validatedUpdates).commit();
        revalidatePath('/admin/categories');
        revalidatePath('/solutions');
        return { success: true, data: result };
    } catch (error: unknown) {
        console.error('Failed to update category:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message };
        }
        return { success: false, error: 'Failed to update category' };
    }
}

export async function deleteCategory(id: string) {
    try {
        // Check if any products use this category
        const productCount = await adminClient.fetch(
            `count(*[_type == "product" && references($id)])`,
            { id }
        );

        if (productCount > 0) {
            return {
                success: false,
                error: `Cannot delete category: It is used by ${productCount} product(s). Please reassign or delete these products first.`
            };
        }

        await adminClient.delete(id);
        revalidatePath('/admin/categories');
        revalidatePath('/solutions');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete category:', error);
        return { success: false, error: 'Failed to delete category' };
    }
}
