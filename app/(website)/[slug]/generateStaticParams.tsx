import { GetStaticPaths } from 'next';
import { client } from '@/sanity/lib/client';

export async function generateStaticParams() {
    // Fetch all published pages
    const pages = await client.fetch(`*[_type == "page" && isPublished == true]{ "slug": slug.current }`);

    // Define reserved slugs that are handled by other routes to exclude them
    const reservedSlugs = ['about', 'contact', 'products', 'clinical-data', 'oem', 'resources', 'blog', 'privacy', 'terms'];

    // Filter out reserved slugs and return params
    return pages
        .filter((page: any) => page.slug && !reservedSlugs.includes(page.slug))
        .map((page: any) => ({
            slug: page.slug,
        }));
}
