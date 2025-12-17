'use server';

import { adminClient } from '@/sanity/lib/adminClient';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

// Schema for page validation
const PageSchema = z.object({
    title: z.string().min(1, 'Page title is required'),
    slug: z.object({
        _type: z.literal('slug'),
        current: z.string().regex(/^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/, 'Slug must contain only letters, numbers, and hyphens'),
    }),
    pageType: z.enum(['about', 'contact', 'privacy', 'terms', 'custom']).optional(),
    content: z.string().optional(), // HTML content from RichTextEditor
    seo: z.object({
        metaTitle: z.string().max(60).optional(),
        metaDescription: z.string().max(160).optional(),
        keywords: z.array(z.string()).optional(),
        canonicalUrl: z.string().url().optional().or(z.literal('')),
        noIndex: z.boolean().optional(),
    }).optional(),
    isPublished: z.boolean().optional(),
});

const PageUpdateSchema = PageSchema.partial();

type PageData = z.infer<typeof PageSchema>;
type PageUpdates = z.infer<typeof PageUpdateSchema>;

/**
 * Get all pages for admin listing
 */
export async function getPages() {
    try {
        const pages = await adminClient.fetch(`
            *[_type == "page"] | order(title asc) {
                _id,
                title,
                slug,
                pageType,
                isPublished,
                publishedAt,
                seo {
                    metaTitle,
                    metaDescription
                },
                _updatedAt
            }
        `, {}, { next: { revalidate: 300 } }); // Cache admin list for 5 min
        return { success: true, data: pages };
    } catch (error) {
        console.error('Failed to fetch pages:', error);
        return { success: false, error: 'Failed to fetch pages' };
    }
}

/**
 * Get a single page by ID
 */
export async function getPageById(id: string) {
    try {
        const page = await adminClient.fetch(`
            *[_type == "page" && _id == $id][0] {
                _id,
                title,
                slug,
                pageType,
                content,
                featuredImage {
                    asset->,
                    alt
                },
                seo {
                    metaTitle,
                    metaDescription,
                    keywords,
                    ogImage { asset-> },
                    canonicalUrl,
                    noIndex
                },
                isPublished,
                publishedAt,
                _updatedAt
            }
        `, { id }, { next: { revalidate: 300 } }); // Cache page detail for 5 min

        if (!page) {
            return { success: false, error: 'Page not found' };
        }

        return { success: true, data: page };
    } catch (error) {
        console.error('Failed to fetch page:', error);
        return { success: false, error: 'Failed to fetch page' };
    }
}

/**
 * Get a page by slug (for frontend)
 */
export async function getPageBySlug(slug: string) {
    try {
        const page = await adminClient.fetch(`
            *[_type == "page" && slug.current == $slug && isPublished == true][0] {
                _id,
                title,
                slug,
                pageType,
                content,
                featuredImage {
                    asset->,
                    alt
                },
                seo {
                    metaTitle,
                    metaDescription,
                    keywords,
                    ogImage { asset-> },
                    canonicalUrl,
                    noIndex
                },
                publishedAt
            }
        `, { slug });

        if (!page) {
            return { success: false, error: 'Page not found' };
        }

        return { success: true, data: page };
    } catch (error) {
        console.error('Failed to fetch page by slug:', error);
        return { success: false, error: 'Failed to fetch page' };
    }
}

/**
 * Create a new page
 */
export async function createPage(data: PageData) {
    try {
        const validatedData = PageSchema.parse(data);

        const result = await adminClient.create({
            _type: 'page',
            ...validatedData,
            publishedAt: validatedData.isPublished ? new Date().toISOString() : undefined,
        });

        revalidatePath('/admin/pages');
        revalidatePath(`/${validatedData.slug.current}`);

        return { success: true, data: result };
    } catch (error: unknown) {
        console.error('Failed to create page:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message };
        }
        return { success: false, error: 'Failed to create page' };
    }
}

/**
 * Update an existing page
 */
export async function updatePage(id: string, updates: PageUpdates) {
    try {
        const validatedUpdates = PageUpdateSchema.parse(updates);

        // Add publishedAt if page is being published for the first time
        const updateData: PageUpdates & { publishedAt?: string } = { ...validatedUpdates };
        if (validatedUpdates.isPublished) {
            const existingPage = await adminClient.fetch(
                `*[_type == "page" && _id == $id][0]{publishedAt}`,
                { id }
            );
            if (!existingPage?.publishedAt) {
                updateData.publishedAt = new Date().toISOString();
            }
        }

        const result = await adminClient.patch(id).set(updateData).commit();

        revalidatePath('/admin/pages');
        if (validatedUpdates.slug?.current) {
            revalidatePath(`/${validatedUpdates.slug.current}`);
        }

        return { success: true, data: result };
    } catch (error: unknown) {
        console.error('Failed to update page:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message };
        }
        return { success: false, error: 'Failed to update page' };
    }
}

/**
 * Delete a page
 */
export async function deletePage(id: string) {
    try {
        // Get slug before deletion for revalidation
        const page = await adminClient.fetch(
            `*[_type == "page" && _id == $id][0]{slug}`,
            { id }
        );

        await adminClient.delete(id);

        revalidatePath('/admin/pages');
        if (page?.slug?.current) {
            revalidatePath(`/${page.slug.current}`);
        }

        return { success: true };
    } catch (error) {
        console.error('Failed to delete page:', error);
        return { success: false, error: 'Failed to delete page' };
    }
}

/**
 * Toggle page publish status
 */
export async function togglePagePublish(id: string, isPublished: boolean) {
    try {
        const updateData: { isPublished: boolean; publishedAt?: string } = { isPublished };
        if (isPublished) {
            updateData.publishedAt = new Date().toISOString();
        }

        const result = await adminClient.patch(id).set(updateData).commit();

        revalidatePath('/admin/pages');

        return { success: true, data: result };
    } catch (error) {
        console.error('Failed to toggle page publish status:', error);
        return { success: false, error: 'Failed to update page status' };
    }
}
