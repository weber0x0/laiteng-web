import { MetadataRoute } from 'next';
import { client } from '@/sanity/lib/client';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';

interface SitemapItem {
    slug: string;
    _updatedAt: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // 1. Static Routes
    const routes = [
        '',
        '/products',
        '/about',
        '/contact',
        '/clinical-data',
        '/oem',
        '/resources',
        '/solutions/military',
        '/solutions/ems',
        '/solutions/hospital',
        '/blog',
    ].map((route) => ({
        url: `${siteUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' as const : 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // 2. Dynamic Product Routes (Fetch from Sanity)
    const products = await client.fetch(`*[_type == "product"]{ "slug": slug.current, _updatedAt }`);

    const productRoutes = products.map((product: SitemapItem) => ({
        url: `${siteUrl}/products/${product.slug}`,
        lastModified: new Date(product._updatedAt),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    // 3. Dynamic Category Routes (Static URLs for SEO)
    const categories = await client.fetch(`*[_type == "category"]{ "slug": slug.current, _updatedAt }`);

    const categoryRoutes = categories.map((cat: SitemapItem) => ({
        url: `${siteUrl}/products/category/${cat.slug}`,
        lastModified: new Date(cat._updatedAt),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    // 4. Dynamic Blog Routes
    let blogRoutes: MetadataRoute.Sitemap = [];
    try {
        const blogPosts = await client.fetch(`*[_type == "blogPost"]{ "slug": slug.current, _updatedAt }`);
        blogRoutes = blogPosts.map((post: SitemapItem) => ({
            url: `${siteUrl}/blog/${post.slug}`,
            lastModified: new Date(post._updatedAt),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        }));
    } catch (e) {
        console.warn('No blog posts found for sitemap');
    }

    // 5. Dynamic Custom Pages (from Page schema)
    let pageRoutes: MetadataRoute.Sitemap = [];
    try {
        // Exclude reserved slugs that match static routes to avoid duplicates
        const reservedSlugs = ['about', 'contact', 'products', 'clinical-data', 'oem', 'resources', 'blog', 'privacy', 'terms'];
        const pages = await client.fetch(`*[_type == "page" && isPublished == true && !(slug.current in $reservedSlugs)]{ "slug": slug.current, _updatedAt }`, { reservedSlugs });

        pageRoutes = pages.map((page: SitemapItem & { slug?: string }) => ({
            url: `${siteUrl}/${page.slug}`,
            lastModified: new Date(page._updatedAt || new Date()),
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        }));
    } catch (e) {
        console.warn('No custom pages found for sitemap');
    }

    return [...routes, ...productRoutes, ...categoryRoutes, ...blogRoutes, ...pageRoutes];
}
