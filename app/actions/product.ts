'use server';

import { adminClient } from '@/sanity/lib/adminClient';
import { ProductData, ProductUpdateData } from '@/types/product';
import { revalidatePath } from 'next/cache';
import { requireAuth } from './auth';

import { z } from 'zod';

// Product Schema Validation
const ProductSchema = z.object({
    title: z.string().min(1, 'Product title is required'),
    slug: z.object({
        _type: z.literal('slug'),
        // Allow letters (including Unicode like Chinese), numbers, and hyphens
        current: z.string().regex(/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u, 'Slug 格式错误：只能包含字母、数字、中文和连字符'),
    }),
    sku: z.string().optional(),
    description: z.string().optional(),
    shortDescription: z.string().optional(),
    features: z.array(z.string()).optional(),
    specifications: z.array(z.object({
        _key: z.string().optional(),
        label: z.string(),
        value: z.string(),
    })).optional(),
    certifications: z.array(z.string()).optional(),
    categories: z.array(z.object({
        _type: z.literal('reference'),
        _ref: z.string(),
    })).min(1, 'At least one category is required'),
    mainImage: z.object({
        _type: z.literal('image'),
        asset: z.object({
            _type: z.literal('reference'),
            _ref: z.string(),
        }),
        alt: z.string().optional(),
    }).optional(),
    images: z.array(z.object({
        _type: z.literal('image'),
        asset: z.object({
            _type: z.literal('reference'),
            _ref: z.string(),
        }),
        alt: z.string().optional(),
        _key: z.string().optional(),
    })).optional(),
    seo: z.object({
        englishSlug: z.string().regex(/^[A-Za-z0-9_]+\.html$/, 'English URL must end with .html').optional(),
        seoTitle: z.string().max(60).optional(),
        seoDescription: z.string().max(160).optional(),
        seoKeywords: z.array(z.string()).optional(),
    }).optional(),
});

/**
 * 获取所有产品
 */
export async function getProducts() {
    try {
        const products = await adminClient.fetch(
            `*[_type == "product"] | order(sortOrder desc, _createdAt desc) {
                _id,
                title,
                slug,
                sku,
                shortDescription,
                badges,
                sortOrder,
                isFeatured,
                "categories": categories[]->title,
                "imageUrl": coalesce(mainImage.asset->url, images[0].asset->url),
                _createdAt,
                _updatedAt
            }`
        );

        return { success: true, data: products };
    } catch (error) {
        console.error('Failed to fetch products:', error);
        return { success: false, error: '获取产品失败' };
    }
}

export async function getProduct(id: string) {
    try {
        const product = await adminClient.fetch(`
      *[_type == "product" && _id == $id][0]
    `, { id });
        return { success: true, data: product };
    } catch (error) {
        console.error('Failed to fetch product:', error);
        return { success: false, error: 'Failed to fetch product' };
    }
}

/**
 * 创建产品
 */
export async function createProduct(data: ProductData) {
    try {
        // Verify authentication
        await requireAuth();

        // Sanitize slug if present - preserve Unicode letters and numbers
        if (data.slug && typeof data.slug !== 'string' && data.slug.current) {
            data.slug.current = data.slug.current
                .replace(/\s+/g, '-')
                .replace(/[^\p{L}\p{N}-]/gu, '')
                .replace(/-+/g, '-')
                .replace(/^-|-$/g, '');
        }

        // Validate input data
        const validatedData = ProductSchema.parse(data);

        const result = await adminClient.create({
            _type: 'product',
            ...validatedData,
        });

        revalidatePath('/admin/products');
        return { success: true, data: result };
    } catch (error: unknown) {
        console.error('Failed to create product:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message };
        }
        // 返回更具体的错误信息
        const errorMessage = error instanceof Error ? error.message : 'Failed to create product';
        if (errorMessage.includes('Slug must contain only')) {
            return { success: false, error: 'URL 标识 (Slug) 格式错误：只能包含字母、数字和连字符' };
        }
        return { success: false, error: errorMessage };
    }
}

export async function updateProduct(id: string, updates: ProductUpdateData, unsetFields: string[] = []) {
    try {
        // Verify authentication
        await requireAuth();

        // Sanitize slug if present in updates - preserve Unicode letters and numbers
        if (updates.slug && typeof updates.slug === 'object' && 'current' in updates.slug && updates.slug.current) {
            // Remove spaces, convert to lowercase for ASCII, keep Unicode characters
            updates.slug.current = updates.slug.current
                .replace(/\s+/g, '-')  // Replace spaces with hyphens
                .replace(/[^\p{L}\p{N}-]/gu, '')  // Remove anything that's not a letter, number, or hyphen
                .replace(/-+/g, '-')  // Collapse multiple hyphens
                .replace(/^-|-$/g, '');  // Remove leading/trailing hyphens
        }

        // Partial validation for updates
        const validatedUpdates = ProductSchema.partial().parse(updates);

        let patch = adminClient.patch(id).set(validatedUpdates);

        if (unsetFields.length > 0) {
            patch = patch.unset(unsetFields);
        }

        const result = await patch.commit();

        // Revalidate admin pages
        revalidatePath('/admin/products');
        revalidatePath(`/admin/products/${id}/edit`);

        // Revalidate frontend pages
        revalidatePath('/products');
        // Get the product's slug to revalidate specific page
        if (result.slug?.current) {
            revalidatePath(`/products/${result.slug.current}`);
        }

        return { success: true, data: result };
    } catch (error: unknown) {
        console.error('Failed to update product:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message };
        }
        // 返回更具体的错误信息
        const errorMessage = error instanceof Error ? error.message : 'Failed to update product';
        if (errorMessage.includes('Slug must contain only')) {
            return { success: false, error: 'URL 标识 (Slug) 格式错误：只能包含字母、数字和连字符' };
        }
        return { success: false, error: errorMessage };
    }
}

export async function deleteProduct(id: string) {
    try {
        // Verify authentication
        await requireAuth();

        await adminClient.delete(id);
        revalidatePath('/admin/products');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete product:', error);
        return { success: false, error: 'Failed to delete product' };
    }
}

export async function getCategories() {
    try {
        const categories = await adminClient.fetch(`
      *[_type == "category"] {_id, title}
    `);
        return { success: true, data: categories };
    } catch (error) {
        console.error('Failed to fetch categories:', error);
        return { success: false, error: 'Failed to fetch categories' };
    }
}

export async function uploadImage(formData: FormData) {
    try {
        const file = formData.get('file') as File;
        if (!file) {
            return { success: false, error: 'No file provided' };
        }

        // Validate file type
        const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        if (!validTypes.includes(file.type)) {
            return { success: false, error: 'Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.' };
        }

        // Validate file size (5MB limit)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            return { success: false, error: 'File size exceeds 5MB limit.' };
        }

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const asset = await adminClient.assets.upload('image', buffer, {
            filename: file.name,
            contentType: file.type,
        });

        return { success: true, data: asset };
    } catch (error) {
        console.error('Failed to upload image:', error);
        return { success: false, error: 'Failed to upload image' };
    }
}

/**
 * 获取首页精选产品
 */
export async function getFeaturedProducts(limit: number = 4) {
    try {
        const products = await adminClient.fetch(
            `*[_type == "product"] | order(isFeatured desc, sortOrder desc, _createdAt desc) [0...${limit}] {
                _id,
                title,
                slug,
                shortDescription,
                badges,
                "categoryName": categories[0]->title,
                mainImage {
                    asset-> { _id, url },
                    hotspot,
                    crop
                },
                images[] {
                    asset-> { _id, url },
                    hotspot,
                    crop
                }
            }`,
            {},
            { next: { revalidate: 60 } }
        );

        return { success: true, data: products };
    } catch (error) {
        console.error('Failed to fetch featured products:', error);
        return { success: false, error: '获取精选产品失败' };
    }
}

