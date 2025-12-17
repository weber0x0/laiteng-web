import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');

    if (!query || query.length < 2) {
        return NextResponse.json({ results: [] });
    }

    try {
        // Search products by title, description, or SKU
        const results = await client.fetch(
            `*[_type == "product" && (
                title match $searchQuery ||
                description match $searchQuery ||
                sku match $searchQuery
            )][0...10] {
                _id,
                title,
                "slug": slug.current,
                sku,
                mainImage { asset-> { url } },
                "category": categories[0]->title,
                description
            }`,
            { searchQuery: `*${query}*` },
            { next: { revalidate: 60 } } // Cache search results for 1 minute
        );

        interface SearchResult {
            _id: string;
            title: string;
            slug: string;
            sku?: string;
            mainImage?: { asset?: { url?: string } };
            category?: string;
            description?: string;
        }

        // Format results for the frontend
        const formattedResults = results.map((product: SearchResult) => ({
            id: product._id,
            title: product.title,
            slug: product.slug,
            sku: product.sku,
            category: product.category || 'Product',
            image: product.mainImage?.asset?.url || null,
            description: product.description?.slice(0, 100) + '...'
        }));

        return NextResponse.json({ results: formattedResults });
    } catch (error) {
        console.error('Search error:', error);
        return NextResponse.json({ results: [], error: 'Search failed' }, { status: 500 });
    }
}
