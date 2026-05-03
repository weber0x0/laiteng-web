import { PRODUCTS_PER_PAGE } from "@/lib/constants";

export interface BuildProductQueryParams {
    category: string;
    cert: string;
    page: number;
    sort: string;
}

export function buildProductQuery({ category, cert, page, sort }: BuildProductQueryParams) {
    const offset = (page - 1) * PRODUCTS_PER_PAGE;

    // Determine sort order
    let sortOrder = '_createdAt desc'; // newest (default)
    if (sort === 'name-asc') {
        sortOrder = 'title asc';
    } else if (sort === 'name-desc') {
        sortOrder = 'title desc';
    }

    // Base filter
    let filter = `* [_type == "product"`;
    const params: Record<string, string | number> = {};

    // Dynamic Filters
    if (category !== 'all') {
        filter += ` && $category in categories[] -> slug.current`;
        params.category = category;
    }

    if (cert !== 'all') {
        filter += ` && $cert in certifications[]`;
        params.cert = cert;
    }

    // Close Base Filter
    filter += `]`;

    // 1. Query for Total Count
    const countQuery = `count(${filter})`;

    // 2. Query for Product List
    const listQuery = `${filter} | order(${sortOrder})[${offset}...${offset + PRODUCTS_PER_PAGE}] {
        _id,
        title,
        "slug": slug.current,
        sku,
        mainImage {
            asset -> { url },
            hotspot,
            crop
        },
        "category": categories[0]->title,
        "certCount": count(certifications)
    }`;

    return {
        countQuery,
        listQuery,
        params
    };
}
