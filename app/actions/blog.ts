'use server';

import { adminClient } from '@/sanity/lib/adminClient';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

// Schema for blog post validation
const BlogPostSeoSchema = z.object({
    metaTitle: z.string().max(60).optional(),
    metaDescription: z.string().max(160).optional(),
    keywords: z.array(z.string()).optional(),
    canonicalUrl: z.string().url().optional().or(z.literal('')),
    noIndex: z.boolean().optional(),
}).optional();

const BlogPostSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    slug: z.object({
        _type: z.literal('slug'),
        current: z.string().regex(/^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/, 'Slug must contain only letters, numbers, and hyphens'),
    }),
    excerpt: z.string().max(200).optional(),
    content: z.string().optional(),
    category: z.enum(['news', 'industry', 'technical', 'product']).optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),
    seo: BlogPostSeoSchema,
    isPublished: z.boolean().optional(),
});

const BlogPostUpdateSchema = BlogPostSchema.partial();

type BlogPostData = z.infer<typeof BlogPostSchema>;
type BlogPostUpdates = z.infer<typeof BlogPostUpdateSchema>;

/**
 * Get all blog posts for admin listing
 */
export async function getBlogPosts() {
    try {
        const posts = await adminClient.fetch(`
            *[_type == "blogPost"] | order(publishedAt desc) {
                _id,
                title,
                slug,
                excerpt,
                category,
                author,
                isPublished,
                publishedAt,
                featuredImage {
                    asset->
                },
                seo {
                    metaTitle
                },
                _updatedAt
            }
        `, {}, { next: { revalidate: 300 } }); // Cache admin list for 5 min
        return { success: true, data: posts };
    } catch (error) {
        console.error('Failed to fetch blog posts:', error);
        return { success: false, error: 'Failed to fetch blog posts' };
    }
}

/**
 * Get a single blog post by slug (for frontend)
 */
export async function getBlogPostBySlug(slug: string) {
    try {
        const post = await adminClient.fetch(`
            *[_type == "blogPost" && slug.current == $slug && isPublished == true][0] {
                _id,
                title,
                slug,
                excerpt,
                content,
                category,
                tags,
                author,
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

        if (!post) {
            return { success: false, error: 'Blog post not found' };
        }

        return { success: true, data: post };
    } catch (error) {
        console.error('Failed to fetch blog post by slug:', error);
        return { success: false, error: 'Failed to fetch blog post' };
    }
}

/**
 * Get published blog posts for listing (frontend)
 */
export async function getPublishedBlogPosts(limit?: number) {
    try {
        const limitClause = limit ? `[0...${limit}]` : '';
        const posts = await adminClient.fetch(`
            *[_type == "blogPost" && isPublished == true] | order(publishedAt desc) ${limitClause} {
                _id,
                title,
                slug,
                excerpt,
                category,
                author,
                publishedAt,
                featuredImage {
                    asset->
                }
            }
        `);
        return { success: true, data: posts };
    } catch (error) {
        console.error('Failed to fetch published blog posts:', error);
        return { success: false, error: 'Failed to fetch blog posts' };
    }
}

/**
 * Create a new blog post
 */
export async function createBlogPost(data: BlogPostData) {
    try {
        const validatedData = BlogPostSchema.parse(data);

        const result = await adminClient.create({
            _type: 'blogPost',
            ...validatedData,
            publishedAt: validatedData.isPublished ? new Date().toISOString() : undefined,
        });

        revalidatePath('/admin/blog');
        revalidatePath('/blog');

        return { success: true, data: result };
    } catch (error: unknown) {
        console.error('Failed to create blog post:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message };
        }
        return { success: false, error: 'Failed to create blog post' };
    }
}

/**
 * Update an existing blog post
 */
export async function updateBlogPost(id: string, updates: BlogPostUpdates) {
    try {
        const validatedUpdates = BlogPostUpdateSchema.parse(updates);

        // Add publishedAt if post is being published for the first time
        const updateData: Record<string, unknown> = { ...validatedUpdates };
        if (validatedUpdates.isPublished) {
            const existingPost = await adminClient.fetch(
                `*[_type == "blogPost" && _id == $id][0]{publishedAt}`,
                { id }
            );
            if (!existingPost?.publishedAt) {
                updateData.publishedAt = new Date().toISOString();
            }
        }

        const result = await adminClient.patch(id).set(updateData).commit();

        revalidatePath('/admin/blog');
        revalidatePath('/blog');
        if (validatedUpdates.slug?.current) {
            revalidatePath(`/blog/${validatedUpdates.slug.current}`);
        }

        return { success: true, data: result };
    } catch (error: unknown) {
        console.error('Failed to update blog post:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message };
        }
        return { success: false, error: 'Failed to update blog post' };
    }
}

/**
 * Delete a blog post
 */
export async function deleteBlogPost(id: string) {
    try {
        // Get slug before deletion for revalidation
        const post = await adminClient.fetch(
            `*[_type == "blogPost" && _id == $id][0]{slug}`,
            { id }
        );

        await adminClient.delete(id);

        revalidatePath('/admin/blog');
        revalidatePath('/blog');
        if (post?.slug?.current) {
            revalidatePath(`/blog/${post.slug.current}`);
        }

        return { success: true };
    } catch (error) {
        console.error('Failed to delete blog post:', error);
        return { success: false, error: 'Failed to delete blog post' };
    }
}

/**
 * Toggle blog post publish status
 */
export async function toggleBlogPostPublish(id: string, isPublished: boolean) {
    try {
        const updateData: Record<string, unknown> = { isPublished };
        if (isPublished) {
            updateData.publishedAt = new Date().toISOString();
        }

        const result = await adminClient.patch(id).set(updateData).commit();

        revalidatePath('/admin/blog');
        revalidatePath('/blog');

        return { success: true, data: result };
    } catch (error) {
        console.error('Failed to toggle blog post publish status:', error);
        return { success: false, error: 'Failed to update blog post status' };
    }
}
