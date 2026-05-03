import Link from 'next/link';
import ProductCard from '@/components/business/ProductCard';
import { client } from '@/sanity/lib/client';
import { getProductImageUrl } from '@/lib/utils/imageHelper';
import styles from '../../page.module.css';
import { Metadata } from 'next';
import { generateCategoryMetadata } from '@/lib/seo/metadata';
import Pagination from '@/components/ui/Pagination';
import SortSelector from '@/components/ui/SortSelector';
import { categoriesQuery } from '@/lib/sanity/queries';
import { REVALIDATE_TIME, PRODUCTS_PER_PAGE } from '@/lib/constants';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/schema';
import { notFound } from 'next/navigation';

interface Category {
    name: string;
    value: string;
}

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
    category?: string;
    certCount?: number;
}

interface PageProps {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ cert?: string; page?: string; sort?: string }>;
}

// Generate static params for all categories
export async function generateStaticParams() {
    const categories = await client.fetch<Array<{ slug: string }>>(
        `*[_type == "category"]{ "slug": slug.current }`
    );
    return categories.map((cat) => ({
        slug: cat.slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;

    const categoryData = await client.fetch(
        `*[_type == "category" && slug.current == $slug][0]{
            title,
            "slug": slug.current,
            description,
            seo
        }`,
        { slug }
    );

    if (!categoryData) {
        return { title: 'Category Not Found' };
    }

    return generateCategoryMetadata(categoryData);
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
    const { slug } = await params;
    const { cert, page, sort } = await searchParams;

    const currentCertification = cert || 'all';
    const currentPage = Math.max(1, parseInt(page || '1', 10));
    const currentSort = sort || 'newest';

    // Fetch current category info
    const categoryData = await client.fetch<{ title: string; slug: string; description?: string }>(
        `*[_type == "category" && slug.current == $slug][0]{
            title,
            "slug": slug.current,
            description
        }`,
        { slug }
    );

    if (!categoryData) {
        notFound();
    }

    // Fetch all categories for sidebar
    let categories: Category[] = [{ name: 'All Products', value: 'all' }];
    try {
        const fetchedCategories = await client.fetch<Array<{ title: string; slug: string }>>(
            categoriesQuery,
            {},
            { next: { revalidate: REVALIDATE_TIME } }
        );
        categories = [
            ...categories,
            ...fetchedCategories.map((c) => ({ name: c.title, value: c.slug }))
        ];
    } catch (error) {
        console.error("Error fetching categories:", error);
    }

    // Construct GROQ filter
    let filter = `*[_type == "product" && $slug in categories[]->slug.current`;

    if (currentCertification !== 'all') {
        filter += ` && $cert in certifications[]`;
    }
    filter += `]`;

    const params_query: Record<string, string | number> = { slug };
    if (currentCertification !== 'all') params_query.cert = currentCertification;

    // Get total count
    let totalCount = 0;
    try {
        totalCount = await client.fetch<number>(
            `count(${filter})`,
            params_query,
            { next: { revalidate: 300 } }
        );
    } catch (error) {
        console.error("Error fetching product count:", error);
    }

    const totalPages = Math.ceil(totalCount / PRODUCTS_PER_PAGE);
    const offset = (currentPage - 1) * PRODUCTS_PER_PAGE;

    // Determine sort order
    let sortOrder = '_createdAt desc';
    if (currentSort === 'name-asc') {
        sortOrder = 'title asc';
    } else if (currentSort === 'name-desc') {
        sortOrder = 'title desc';
    }

    // Fetch products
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
    }`;

    let products: SanityProduct[] = [];
    try {
        products = await client.fetch<SanityProduct[]>(query, params_query, { next: { revalidate: 300 } });
    } catch (error) {
        console.error("Error fetching products from Sanity:", error);
    }

    // Map to ProductCard props
    const mappedProducts = products.map(p => {
        const imageUrl = getProductImageUrl(p.mainImage, undefined, 400);
        return {
            id: p._id,
            slug: p.slug,
            title: p.title,
            category: p.category || 'Uncategorized',
            image: imageUrl,
            description: '',
            sku: p.sku,
            certifications: p.certCount ? Array.from({ length: p.certCount }, (_, i) => `Cert-${i + 1}`) : undefined,
            isFeatured: false
        };
    });

    // Generate Schema
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteUrl },
        { name: 'Products', url: `${siteUrl}/products` },
        { name: categoryData.title, url: `${siteUrl}/products/category/${slug}` }
    ]);
    const webPageSchema = generateWebPageSchema({
        title: `${categoryData.title} | Laiteng Medical`,
        description: categoryData.description || `Browse ${categoryData.title} products.`,
        url: `${siteUrl}/products/category/${slug}`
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
                                    className={`${styles.filterItem} ${slug === cat.value ? styles.active : ''}`}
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
                                href={`/products/category/${slug}`}
                                className={`${styles.filterItem} ${currentCertification === 'all' ? styles.active : ''}`}
                            >
                                All Certifications
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={`/products/category/${slug}?cert=CE`}
                                className={`${styles.filterItem} ${currentCertification === 'CE' ? styles.active : ''}`}
                            >
                                CE Marked
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={`/products/category/${slug}?cert=FDA`}
                                className={`${styles.filterItem} ${currentCertification === 'FDA' ? styles.active : ''}`}
                            >
                                FDA Approved
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={`/products/category/${slug}?cert=TCCC`}
                                className={`${styles.filterItem} ${currentCertification === 'TCCC' ? styles.active : ''}`}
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
                        <h1 className={styles.title}>{categoryData.title}</h1>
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
                            baseUrl={`/products/category/${slug}`}
                            searchParams={{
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
