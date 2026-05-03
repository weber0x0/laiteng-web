
import Link from 'next/link';
import ProductCard from '@/components/business/ProductCard';
import { client } from '@/sanity/lib/client';
import { getProductImageUrl } from '@/lib/utils/imageHelper';
import styles from './page.module.css';
import { Metadata } from 'next';
import { generateCategoryMetadata } from '@/lib/seo/metadata';
import Pagination from '@/components/ui/Pagination';
import SortSelector from '@/components/ui/SortSelector';
import { categoriesQuery } from '@/lib/sanity/queries';
import { REVALIDATE_TIME, PRODUCTS_PER_PAGE } from '@/lib/constants';
import { buildProductQuery } from '@/lib/sanity/productQueries';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/schema';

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
    const { category, cert, page, sort } = await searchParams;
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

    // Build Query using helper
    const { countQuery, listQuery, params } = buildProductQuery({
        category: currentCategory,
        cert: currentCertification,
        page: currentPage,
        sort: currentSort
    });

    // Get total count for pagination
    let totalCount = 0;
    try {
        totalCount = await client.fetch<number>(
            countQuery,
            params,
            { next: { revalidate: 300 } }
        );
    } catch (error) {
        console.error("Error fetching product count:", error);
    }

    const totalPages = Math.ceil(totalCount / PRODUCTS_PER_PAGE);

    let products: SanityProduct[] = [];
    try {
        products = await client.fetch<SanityProduct[]>(listQuery, params, { next: { revalidate: 300 } });
    } catch (error) {
        console.error("Error fetching products from Sanity:", error);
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

    // Generate Schema
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteUrl },
        { name: 'Products', url: `${siteUrl}/products` }
    ]);
    const webPageSchema = generateWebPageSchema({
        title: 'Products | Laiteng Medical',
        description: 'Browse our full range of tactical medical and EMS solutions.',
        url: `${siteUrl}/products`
    });

    return (
        <div className={styles.container}>
            <JsonLd data={[breadcrumbSchema, webPageSchema]} />
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.filterSection}>
                    <h3 className={styles.filterTitle}>Categories</h3>
                    <ul className={styles.filterList}>
                        {categories.map((cat) => (
                            <li key={cat.value}>
                                <Link
                                    href={cat.value === 'all' ? '/products' : `/products/category/${cat.value}`}
                                    className={`${styles.filterItem} ${currentCategory === cat.value ? styles.active : ''}`}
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
                                href={currentCategory === 'all' ? '/products' : `/products/category/${currentCategory}`}
                                className={`${styles.filterItem} ${currentCertification === 'all' ? styles.active : ''}`}
                            >
                                All Certifications
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={currentCategory === 'all' ? `/products?cert=CE` : `/products/category/${currentCategory}?cert=CE`}
                                className={`${styles.filterItem} ${currentCertification === 'CE' ? styles.active : ''} `}
                            >
                                CE Marked
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={currentCategory === 'all' ? `/products?cert=FDA` : `/products/category/${currentCategory}?cert=FDA`}
                                className={`${styles.filterItem} ${currentCertification === 'FDA' ? styles.active : ''} `}
                            >
                                FDA Approved
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={currentCategory === 'all' ? `/products?cert=TCCC` : `/products/category/${currentCategory}?cert=TCCC`}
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
