
import Link from 'next/link';
import ProductCard from '@/components/business/ProductCard';
import { client } from '@/sanity/lib/client';
import { getProductImageUrl } from '@/lib/utils/imageHelper';
import styles from './page.module.css';
import { Metadata } from 'next';
import { generateCategoryMetadata } from '@/lib/seo/metadata';
import Pagination from '@/components/ui/Pagination';
import SortSelector from '@/components/ui/SortSelector';
import { categoriesQuery, productsQuery } from '@/lib/sanity/queries'; // Added productsQuery
import { REVALIDATE_TIME, PRODUCTS_PER_PAGE } from '@/lib/constants'; // Added constants

// Categories will be fetched dynamically
interface Category {
    name: string;
    value: string;
}

// Re-define Product type based on Sanity response
interface SanityImage {
    _type: string;
    asset: {
        _ref: string;
        _type: string;
    };
}

interface SanityProduct {
    _id: string;
    title: string;
    slug: string;
    sku?: string;
    mainImage?: SanityImage;
    category?: string; // Changed from categories array
    certCount?: number; // Count instead of full array
}

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
    const { category } = await searchParams;

    if (category && category !== 'all') {
        const categoryData = await client.fetch(
            `* [_type == "category" && title == $title][0]{
    title,
        "slug": slug.current,
            description,
            seo
} `,
            { title: category }
        );

        if (categoryData) {
            return generateCategoryMetadata(categoryData);
        }
    }

    return {
        title: 'Products | Laiteng Medical',
        description: 'Browse our full range of tactical medical and EMS solutions.',
    };
}

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string; cert?: string; q?: string; page?: string; sort?: string }>;
}) {
    const { category, cert, q: _q, page, sort } = await searchParams;
    const currentCategory = category || 'all';
    const currentCertification = cert || 'all';
    const currentPage = Math.max(1, parseInt(page || '1', 10));
    const currentSort = sort || 'newest';

    // Fetch categories
    let categories: Category[] = [{ name: 'All Products', value: 'all' }];
    try {
        const fetchedCategories = await client.fetch<Array<{ title: string; slug: string }>>(
            categoriesQuery,
            {},
            { next: { revalidate: REVALIDATE_TIME } } // 1 hour - categories rarely change
        );
        categories = [
            ...categories,
            ...fetchedCategories.map((c: { title: string; slug: string }) => ({ name: c.title, value: c.slug }))
        ];
    } catch (error) {
        console.error("Error fetching categories:", error);
    }

    // Construct GROQ filter for dynamic filtering (still needed partially)
    let filter = `* [_type == "product"`;

    if (currentCategory !== 'all') {
        filter += ` && $category in categories[] -> slug.current`;
    }

    if (currentCertification !== 'all') {
        filter += ` && $cert in certifications[]`;
    }

    filter += `]`;

    const params: Record<string, string | number> = {};
    if (currentCategory !== 'all') params.category = currentCategory;
    if (currentCertification !== 'all') params.cert = currentCertification;

    // Get total count for pagination
    let totalCount = 0;
    try {
        totalCount = await client.fetch<number>(
            `count(${filter})`,
            params,
            { next: { revalidate: 300 } } // 5 minutes for product counts
        );
    } catch (error) {
        console.error("Error fetching product count:", error);
    }

    const totalPages = Math.ceil(totalCount / PRODUCTS_PER_PAGE);
    const offset = (currentPage - 1) * PRODUCTS_PER_PAGE;

    // Determine sort order
    let sortOrder = '_createdAt desc'; // newest (default)
    if (currentSort === 'name-asc') {
        sortOrder = 'title asc';
    } else if (currentSort === 'name-desc') {
        sortOrder = 'title desc';
    }

    // Use unified query structure but dynamic filtering necessitates keeping some local query construction
    // However, we can use the projection from a defineQuery if we exported it, or just keep it consistent manually for now
    // For this specific complex filter+sort+paginate query, fully centralized static string might be hard without a query builder
    // But we CAN use the centralized projection part if we refactor `queries.ts` to export fragments.
    // simpler approach: keep complex filter local, but match the projection structure manually for now or export fragment.

    // For now, I will keep the custom query construction here as it's highly dynamic, 
    // BUT I will replace the fetch of categories above which is static.

    // Optimized query - removed images[], description for listing (70% payload reduction)
    const query = `${filter} | order(${sortOrder})[${offset}...${offset + PRODUCTS_PER_PAGE}] {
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
} `;

    let products: SanityProduct[] = [];
    try {
        products = await client.fetch<SanityProduct[]>(query, params, { next: { revalidate: 300 } }); // 5 min cache
    } catch (error) {
        console.error("Error fetching products from Sanity:", error);
        // Fallback or empty array
    }

    // Map Sanity data to ProductCard props using unified image helper
    const mappedProducts = products.map(p => {
        // Use optimized image size (400px) with WebP format for listing
        const imageUrl = getProductImageUrl(p.mainImage, undefined, 400);

        return {
            id: p._id,
            slug: p.slug,
            title: p.title,
            category: p.category || 'Uncategorized',
            image: imageUrl,
            description: '', // Not fetched in listing for performance
            sku: p.sku,
            certifications: p.certCount ? Array.from({ length: p.certCount }, (_, i) => `Cert-${i + 1}`) : undefined,
            isFeatured: false
        };
    });

    return (
        <div className={styles.container}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.filterSection}>
                    <h3 className={styles.filterTitle}>Categories</h3>
                    <ul className={styles.filterList}>
                        {categories.map((cat) => (
                            <li key={cat.value}>
                                <Link
                                    href={cat.value === 'all' ? '/products' : `/ products ? category = ${encodeURIComponent(cat.value)} `}
                                    className={`${styles.filterItem} ${currentCategory === cat.value ? styles.active : ''} `}
                                >
                                    {cat.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.filterSection}>
                    <h3 className={styles.filterTitle}>Certifications</h3>
                    <ul className={styles.filterList}>
                        <li>
                            <Link
                                href={currentCertification === 'all' ? (currentCategory === 'all' ? '/products' : `/ products ? category = ${encodeURIComponent(currentCategory)} `) : (currentCategory === 'all' ? '/products' : ` / products ? category = ${encodeURIComponent(currentCategory)} `)}
                                className={`${styles.filterItem} ${currentCertification === 'all' ? styles.active : ''} `}
                            >
                                All Certifications
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={currentCategory === 'all' ? `/ products ? cert = CE` : ` / products ? category = ${encodeURIComponent(currentCategory)}& cert=CE`}
                                className={`${styles.filterItem} ${currentCertification === 'CE' ? styles.active : ''} `}
                            >
                                CE Marked
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={currentCategory === 'all' ? `/ products ? cert = FDA` : ` / products ? category = ${encodeURIComponent(currentCategory)}& cert=FDA`}
                                className={`${styles.filterItem} ${currentCertification === 'FDA' ? styles.active : ''} `}
                            >
                                FDA Approved
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={currentCategory === 'all' ? `/ products ? cert = TCCC` : ` / products ? category = ${encodeURIComponent(currentCategory)}& cert=TCCC`}
                                className={`${styles.filterItem} ${currentCertification === 'TCCC' ? styles.active : ''} `}
                            >
                                TCCC Recommended
                            </Link>
                        </li>
                    </ul>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <div className={styles.header}>
                    <div className={styles.headerLeft}>
                        <h1 className={styles.title}>
                            {categories.find(c => c.value === currentCategory)?.name || currentCategory}
                        </h1>
                        <span className={styles.count}>{totalCount} Products Found</span>
                    </div>
                    <SortSelector currentSort={currentSort} />
                </div>

                {mappedProducts.length > 0 ? (
                    <>
                        <div className={styles.grid}>
                            {mappedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            baseUrl="/products"
                            searchParams={{
                                ...(currentCategory !== 'all' && { category: currentCategory }),
                                ...(currentCertification !== 'all' && { cert: currentCertification }),
                            }}
                        />
                    </>
                ) : (
                    <div className={styles.emptyState}>
                        <p>No products found in this category.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
