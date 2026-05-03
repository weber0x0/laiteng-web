import Link from 'next/link';
import Image from 'next/image';
import { Package, ArrowRight } from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';
import styles from './FeaturedProducts.module.css';
import { getFeaturedProducts } from '@/app/actions/product';
import { getProductImageUrl, SanityImageAsset } from '@/lib/utils/imageHelper';

// Product 类型定义
interface FeaturedProduct {
    _id: string;
    title: string;
    slug?: string | { current: string };
    badges?: string[];
    mainImage?: SanityImageAsset;
    images?: SanityImageAsset[];
    categoryName?: string;
    shortDescription?: string;
}

// Badge style mapping
const badgeLabels: Record<string, string> = {
    new: 'NEW',
    bestseller: 'BESTSELLER',
    recommended: '推荐',
};

export default async function FeaturedProducts() {
    const result = await getFeaturedProducts(4);
    const products: FeaturedProduct[] = result.success && result.data ? result.data : [];

    // If no featured products in CMS, show placeholder message
    if (products.length === 0) {
        return (
            <section className={styles.section}>
                <div className={styles.container}>
                    <ScrollReveal>
                        <div className={styles.header}>
                            <h2 className={styles.headerTitle}>Featured Products</h2>
                            <p className={styles.headerDesc}>
                                配置产品的&quot;首页推荐&quot;开关和徽章，将在这里展示。
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <ScrollReveal>
                    <div className={styles.header}>
                        <h2 className={styles.headerTitle}>Featured Products</h2>
                        <p className={styles.headerDesc}>
                            Explore our most requested hemostatic systems, trusted by defense and medical professionals worldwide.
                        </p>
                    </div>
                </ScrollReveal>

                <div className={styles.grid}>
                    {products.map((product, i) => {
                        const delay = ((i + 1) * 100) as 100 | 200 | 300 | 400;
                        const badge = product.badges?.[0];

                        // Use unified imageHelper for consistent image URL generation
                        const imageUrl = getProductImageUrl(product.mainImage, product.images);

                        return (
                            <ScrollReveal key={product._id} delay={delay} width="auto">
                                <Link href={`/products/${typeof product.slug === 'object' ? product.slug.current : product.slug}`} className={styles.card}>
                                    <div className={styles.imageWrapper}>
                                        {imageUrl ? (
                                            <Image
                                                src={imageUrl}
                                                alt={product.title}
                                                fill
                                                style={{ objectFit: 'cover' }}
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />
                                        ) : (
                                            <Package size={48} className={styles.placeholderIcon} />
                                        )}
                                        {badge && (
                                            <span className={styles.badge}>{badgeLabels[badge] || badge}</span>
                                        )}
                                    </div>
                                    <div className={styles.content}>
                                        <div className={styles.category}>{product.categoryName || 'Product'}</div>
                                        <h3 className={styles.title}>{product.title}</h3>
                                        {product.shortDescription && (
                                            <p className={styles.specs}>{product.shortDescription}</p>
                                        )}
                                    </div>
                                </Link>
                            </ScrollReveal>
                        );
                    })}
                </div>

                <ScrollReveal delay={500}>
                    <div className={styles.viewAll}>
                        <Link href="/products" className={styles.viewAllBtn}>
                            View All Products <ArrowRight size={20} />
                        </Link>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}

