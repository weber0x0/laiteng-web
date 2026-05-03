import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ShieldCheck, Download, ShoppingCart } from 'lucide-react';
import { client } from '@/sanity/lib/client';
import type { ProductCardData } from '@/components/business/ProductCard';
import ProductTabs from '@/components/business/ProductTabs';
import ProductGallery from '@/components/business/ProductGallery';
import RelatedProducts from '@/components/business/RelatedProducts';
import Button from '@/components/ui/Button';
import { generateProductMetadata } from '@/lib/seo/metadata';
import { generateProductSchema } from '@/lib/seo/schema';
import { stripAndTruncate } from '@/lib/utils/text';
import { getProductImageUrl } from '@/lib/utils/imageHelper';
import { productSlugQuery, productPathsQuery } from '@/lib/sanity/queries';
import { REVALIDATE_TIME } from '@/lib/constants';
import type { Product } from '@/types/product';
import styles from '@/components/business/ProductDetail.module.css';

interface ProductDetail extends Omit<Product, 'categories'> {
    categories: { title: string; slug: string }[];
}

// Enable ISR (Incremental Static Regeneration)
export const revalidate = 3600; // Revalidate every 1 hour
export const dynamicParams = true; // Allow dynamic product pages

// 1. Generate Static Params for SSG/ISR (Performance)
export async function generateStaticParams() {
    const products = await client.fetch<{ slug: string }[]>(productPathsQuery);
    return products.map((product) => ({
        slug: product.slug,
    }));
}

// Generate SEO metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;

    const product = await client.fetch<ProductDetail>(
        productSlugQuery,
        { slug: decodeURIComponent(slug) }
    );

    if (!product) {
        return { title: 'Product Not Found' };
    }

    return generateProductMetadata(product as unknown as Product);
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    // Fetch product from Sanity
    const product = await client.fetch<ProductDetail>(
        productSlugQuery,
        { slug: decodeURIComponent(slug) },
        { next: { revalidate: REVALIDATE_TIME } }
    );

    // Return 404 if product not found
    if (!product) {
        notFound();
    }

    // Use productData below
    const activeProduct = product;

    const categoryTitle = activeProduct.categories?.[0]?.title || 'Uncategorized';
    const categorySlug = activeProduct.categories?.[0]?.slug || '';

    // Image logic passed to Gallery
    const mainImage = activeProduct.mainImage;
    const images = activeProduct.images;

    const jsonLd = generateProductSchema(activeProduct as unknown as Product);

    // Fetch related products from same category
    // Related products are now fetched within the main productSlugQuery
    const relatedProducts = product.relatedProducts || [];

    // Map to ProductCardData format
    let relatedProductCards: ProductCardData[] = [];
    if (relatedProducts.length > 0) {
        relatedProductCards = relatedProducts.map((p) => ({
            id: p._id,
            slug: typeof p.slug === 'string' ? p.slug : p.slug?.current,
            title: p.title,
            category: p.categories?.[0]?.title || 'Uncategorized',
            image: getProductImageUrl(p.mainImage, p.images),
            description: p.description,
            sku: p.sku,
            certifications: p.certifications,
        }));
    }

    return (
        <div className={styles.container}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Breadcrumb */}
            <div className={styles.breadcrumb}>
                <Link href="/products">Products</Link>
                <span style={{ margin: '0 8px' }}>/</span>
                {categorySlug ? (
                    <Link href={`/products/category/${categorySlug}`}>{categoryTitle}</Link>
                ) : (
                    <span>{categoryTitle}</span>
                )}
                <span style={{ margin: '0 8px' }}>/</span>
                <span style={{ color: '#333' }}>{activeProduct.title}</span>
            </div>

            <div className={styles.topSection}>
                {/* Left: Gallery */}
                <div className={styles.gallery}>
                    <ProductGallery
                        title={activeProduct.title}
                        mainImage={mainImage}
                        images={images}
                    />
                </div>

                {/* Right: Info */}
                <div className={styles.info}>
                    <h1 className={styles.title}>{activeProduct.title}</h1>

                    <div className={styles.meta}>
                        <span>SKU: {activeProduct.sku || 'N/A'}</span>
                        {activeProduct.categories?.[0] && <span>Category: {activeProduct.categories[0].title}</span>}
                    </div>

                    <div className={styles.badges}>
                        {activeProduct.certifications?.map((cert, idx) => (
                            <span key={idx} className={styles.badge}>
                                <ShieldCheck size={14} /> {cert}
                            </span>
                        ))}
                    </div>

                    {/* Short Description or Intro */}
                    <div className={styles.description}>
                        {activeProduct.shortDescription || stripAndTruncate(activeProduct.description || '', 200)}
                    </div>

                    {activeProduct.features && (
                        <ul style={{ marginBottom: '30px', paddingLeft: '20px', color: '#555' }}>
                            {activeProduct.features.slice(0, 3).map((f, i) => (
                                <li key={i} style={{ marginBottom: '5px' }}>{f}</li>
                            ))}
                        </ul>
                    )}

                    <div className={styles.actions}>
                        <Button
                            href={`/contact?inquiry=quote&product=${activeProduct.slug}`}
                            variant="primary"
                            size="lg"
                        >
                            <ShoppingCart size={18} style={{ marginRight: 8 }} />
                            Add to Quote
                        </Button>
                        <Button
                            href="/assets/docs/Laiteng_Spec_Sheet_General.pdf"
                            target="_blank"
                            variant="outline"
                            size="lg"
                        >
                            <Download size={18} style={{ marginRight: 8 }} />
                            Download Spec Sheet
                        </Button>
                    </div>
                </div>
            </div>

            {/* Tabs Section */}
            <ProductTabs
                description={activeProduct.description || activeProduct.shortDescription || ''}
                specifications={activeProduct.specifications}
            />

            {/* Related Products */}
            {relatedProductCards.length > 0 && (
                <RelatedProducts
                    products={relatedProductCards}
                    currentProductId={activeProduct._id}
                />
            )}
        </div>
    );
}
