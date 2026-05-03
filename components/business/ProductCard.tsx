import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import styles from './ProductCard.module.css';
import Button from '@/components/ui/Button';

export interface ProductCardData {
    id: string;
    slug?: string;
    title?: string;  // Preferred field name
    name?: string;   // Legacy support
    image?: string;
    sku?: string;
    nsn?: string;
    certifications?: string[];
    category?: string;
    description?: string;
    isFeatured?: boolean;
}

interface ProductCardProps {
    product: ProductCardData;
}

export default function ProductCard({ product }: ProductCardProps) {
    const productLink = product.slug ? `/products/${product.slug}` : `/products/${product.id}`;
    const productName = product.title || product.name || 'Unnamed Product';

    // Strip HTML tags from description for clean display
    const cleanDescription = product.description
        ? product.description.replace(/<[^>]*>/g, '').trim()
        : '';

    return (
        <div className={styles.card}>
            <Link href={productLink} className={styles.imageWrapper}>
                <div className={styles.imageContainer}>
                    <SafeImage
                        src={product.image}
                        alt={productName}
                        fallbackText={productName}
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8+fPvfwAJvf+yC8AAAABJRU5ErkJggg==" // Generic gray for SafeImage (wrapper handles shimmer if needed, or we explicitly pass one)
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        style={{ objectFit: 'contain', padding: '10px' }}
                    />
                </div>
            </Link>

            <div className={styles.content}>
                <div className={styles.certs}>
                    {product.certifications?.map((cert, index) => (
                        <span key={`${cert}-${index}`} className={styles.certBadge}>{cert}</span>
                    ))}
                </div>

                <Link href={productLink} style={{ textDecoration: 'none' }}>
                    <h3 className={styles.title}>{productName}</h3>
                </Link>

                {product.sku && <span className={styles.sku}>SKU: {product.sku}</span>}

                {cleanDescription && (
                    <p className={styles.description}>{cleanDescription}</p>
                )}

                <div className={styles.actions}>
                    <Button href={productLink} variant="outline" size="sm" className={styles.viewBtn}>
                        View Details
                    </Button>
                    <Button variant="primary" size="sm" className={styles.quoteBtn}>
                        Add to Quote
                    </Button>
                </div>
            </div>
        </div>
    );
}
