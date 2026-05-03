import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import { client } from '@/sanity/lib/client';
import { getProductImageUrl } from '@/lib/utils/imageHelper';
import { recommendedProductsQuery } from '@/lib/sanity/queries';
import { REVALIDATE_TIME } from '@/lib/constants';
import ProductCard, { ProductCardData } from '@/components/business/ProductCard';
import type { ProductImage } from '@/types/product';

import { solutionsData } from '@/lib/data/solutions';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/schema';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const data = solutionsData[slug];

    if (!data) {
        return {
            title: 'Solution Not Found',
        };
    }

    return {
        title: `${data.title} | Laiteng Medical`,
        description: data.subtitle,
    };
}

export default async function SolutionPage({ params }: PageProps) {
    const { slug } = await params;
    const data = solutionsData[slug];

    if (!data) {
        notFound();
    }

    const Icon = data.icon;

    // Fetch recommended products from Sanity
    interface RecommendedProduct {
        _id: string;
        title: string;
        slug: string;
        sku?: string;
        mainImage?: ProductImage;
        images?: ProductImage[];
        categories: { title: string }[];
        description: string;
        certifications?: string[];
    }



    // ...

    let recommendedProducts: ProductCardData[] = [];
    try {
        const products = await client.fetch<RecommendedProduct[]>(
            recommendedProductsQuery,
            {},
            { next: { revalidate: REVALIDATE_TIME } }
        );
        recommendedProducts = products.map((p) => ({
            id: p._id,
            slug: p.slug,
            title: p.title,
            category: p.categories?.[0]?.title || 'Uncategorized',
            image: getProductImageUrl(p.mainImage, p.images),
            description: p.description,
            sku: p.sku,
            certifications: p.certifications,
            isFeatured: false
        }));
    } catch (error) {
        console.error('Error fetching recommended products:', error);
    }

    // Generate Schema.org data
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteUrl },
        { name: 'Solutions', url: `${siteUrl}/solutions` },
        { name: data.title, url: `${siteUrl}/solutions/${slug}` }
    ]);
    const webPageSchema = generateWebPageSchema({
        title: data.title,
        description: data.subtitle,
        url: `${siteUrl}/solutions/${slug}`
    });

    return (
        <main className={styles.main}>
            <JsonLd data={[breadcrumbSchema, webPageSchema]} />
            {/* Hero */}
            <section className={styles.hero} style={{ background: `linear-gradient(135deg, ${data.color} 0%, #111 100%)` }}>
                <div className={styles.container}>
                    <div className={styles.heroBadge} style={{ color: data.color, background: 'rgba(255,255,255,0.9)' }}>
                        <Icon size={20} />
                        <span>Industry Solution</span>
                    </div>
                    <h1 className={styles.heroTitle}>{data.title}</h1>
                    <p className={styles.heroSubtitle}>{data.subtitle}</p>
                </div>
            </section>

            {/* Stats Bar */}
            <section className={styles.statsSection} style={{ borderTop: `4px solid ${data.color}` }}>
                <div className={styles.container}>
                    <div className={styles.statsGrid}>
                        {data.stats.map((stat: { value: string; label: string }, idx: number) => (
                            <div key={idx} className={styles.statItem}>
                                <div className={styles.statValue} style={{ color: data.color }}>{stat.value}</div>
                                <div className={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {/* Left: Description */}
                        <div className={styles.descriptionCol}>
                            <h2>Overview</h2>
                            <p className={styles.longDesc}>{data.description}</p>
                            <div className={styles.ctaWrapper}>
                                <Button href="/products" variant="primary" size="lg" style={{ background: '#DC2626', borderColor: '#DC2626' }}>
                                    View All Products
                                    <ArrowRight size={18} />
                                </Button>
                                <Button href="/contact" variant="outline" size="lg" style={{ color: '#002D62', borderColor: '#002D62' }}>
                                    Contact Specialist
                                </Button>
                            </div>
                        </div>

                        {/* Right: Features */}
                        <div className={styles.featuresCol}>
                            <h3>Key Advantages</h3>
                            <ul className={styles.featureList}>
                                {data.features.map((feature: string, index: number) => (
                                    <li key={index} className={styles.featureItem}>
                                        <CheckCircle size={20} color={data.color} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recommended Products */}
            {recommendedProducts.length > 0 && (
                <section className={styles.productsSection}>
                    <div className={styles.container}>
                        <div className={styles.sectionHeader}>
                            <h2>Recommended Products</h2>
                            <p>Best-suited products for {data.title.toLowerCase()}</p>
                        </div>
                        <div className={styles.productsGrid}>
                            {recommendedProducts.slice(0, 4).map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                        <div className={styles.viewAllProducts}>
                            <Link href="/products" className={styles.viewAllLink}>
                                View All Products →
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* FAQ Section */}
            <section className={styles.faqSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>Frequently Asked Questions</h2>
                        <p>Common questions about our {data.title.toLowerCase()}</p>
                    </div>
                    <div className={styles.faqGrid}>
                        {data.faqs.map((faq: { question: string; answer: string }, idx: number) => (
                            <div key={idx} className={styles.faqItem}>
                                <h4 className={styles.faqQuestion}>{faq.question}</h4>
                                <p className={styles.faqAnswer}>{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className={styles.ctaSection} style={{ background: data.color }}>
                <div className={styles.container}>
                    <h2 className={styles.ctaTitle}>Ready to get started?</h2>
                    <p className={styles.ctaSubtitle}>Contact our specialists to discuss your specific requirements.</p>
                    <div className={styles.ctaButtons}>
                        <Button href="/contact?inquiry=quote" variant="primary" size="lg" style={{ background: '#DC2626', borderColor: '#DC2626' }}>
                            Get a Quote
                        </Button>
                        <Button href="/contact?inquiry=samples" variant="outline" size="lg" style={{ color: 'white', borderColor: 'white' }}>
                            Request Samples
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    );
}

