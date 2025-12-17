import Link from 'next/link';
import ProductCard, { ProductCardData } from './ProductCard';
import styles from './RelatedProducts.module.css';

interface RelatedProductsProps {
    products: ProductCardData[];
    currentProductId: string;
}

export default function RelatedProducts({ products, currentProductId }: RelatedProductsProps) {
    // Filter out current product and limit to 4
    const relatedProducts = products
        .filter(p => p.id !== currentProductId)
        .slice(0, 4);

    if (relatedProducts.length === 0) return null;

    return (
        <section className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>相关产品</h2>
                <p className={styles.subtitle}>您可能还感兴趣的产品</p>
            </div>

            <div className={styles.grid}>
                {relatedProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            <div className={styles.viewAll}>
                <Link href="/products" className={styles.viewAllLink}>
                    查看所有产品 →
                </Link>
            </div>
        </section>
    );
}
