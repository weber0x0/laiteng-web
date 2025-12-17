import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageBySlug } from '@/app/actions/pages';
import Image from 'next/image';

import { urlFor } from '@/sanity/lib/image';
import styles from './page.module.css';

// Export generateStaticParams for SSG
export { generateStaticParams } from './generateStaticParams';

interface PageProps {
    params: Promise<{ slug: string }>;
}

// Reserved slugs that have dedicated pages
const RESERVED_SLUGS = ['about', 'contact', 'privacy', 'terms', 'products', 'solutions'];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;

    // Skip CMS lookup for reserved slugs
    if (RESERVED_SLUGS.includes(slug)) {
        return {};
    }

    const result = await getPageBySlug(slug);

    if (!result.success || !result.data) {
        return {
            title: 'Page Not Found',
        };
    }

    const page = result.data;
    const seo = page.seo || {};

    return {
        title: seo.metaTitle || page.title,
        description: seo.metaDescription,
        keywords: seo.keywords?.join(', '),
        robots: seo.noIndex ? 'noindex, nofollow' : 'index, follow',
        openGraph: {
            title: seo.metaTitle || page.title,
            description: seo.metaDescription,
            images: seo.ogImage?.asset ? [urlFor(seo.ogImage).url()] : undefined,
            type: 'website',
        },
        ...(seo.canonicalUrl && { alternates: { canonical: seo.canonicalUrl } }),
    };
}

// Custom components removed as we now use HTML content

export default async function DynamicPage({ params }: PageProps) {
    const { slug } = await params;

    // Skip CMS lookup for reserved slugs - let Next.js handle with dedicated pages
    if (RESERVED_SLUGS.includes(slug)) {
        notFound();
    }

    const result = await getPageBySlug(slug);

    if (!result.success || !result.data) {
        notFound();
    }

    const page = result.data;

    return (
        <main className={styles.main}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <h1 className={styles.heroTitle}>{page.title}</h1>
                </div>
                {page.featuredImage?.asset && (
                    <div className={styles.heroImage}>
                        <Image
                            src={urlFor(page.featuredImage).width(1200).height(400).url()}
                            alt={page.featuredImage.alt || page.title}
                            width={1200}
                            height={400}
                            style={{ objectFit: 'cover' }}
                            priority
                            className={styles.image}
                        />
                    </div>
                )}
            </section>

            {/* Content Section */}
            <section className={styles.content}>
                <div className={styles.container}>
                    {page.content && (
                        <div
                            className={styles.prose}
                            dangerouslySetInnerHTML={{ __html: page.content }}
                        />
                    )}
                </div>
            </section>
        </main>
    );
}
